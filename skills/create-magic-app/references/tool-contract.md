# Magic app authoring contract v1

This package defines the authoring side of LocalToolService. The browser distribution supplies the service, lifecycle bootstrap and
`local-tool-publish.mjs` helper. Verify those files and the management surface in
the target host; a skill installed into an older browser does not add the runtime.
Without a matching host, generated applications remain drafts.

## Definition and publication

Publish under the host-provided regular profile directory. Each profile has its own
installation, registration, enabled state and runtime:

```text
<Profile>/LocalTools/apps/<id>/
  current.json
  revisions/<revision>/
    local-tool.json
    server.mjs
    web/...
    package.json       # if needed
    package-lock.json  # if dependencies are used
    node_modules/...   # prepared before publication
<Profile>/LocalTools/.staging/<random>/...
```

Profile data and logs are outside revisions, under
`<Profile>/LocalToolData/<id>/{data,logs}`. The host provides the data path at launch.

```json
{
  "manifest_version": 1,
  "id": "2ce2507b-899d-49d8-b88e-ad917c3ce7e1",
  "name": "Notes Preview",
  "description": "Preview local notes in a browser UI.",
  "version": "1.0.0",
  "entrypoint": "server.mjs",
  "icon": "icon.png",
  "window_width": 800,
  "window_height": 600,
  "node_major": 22,
  "lifecycle_version": 1,
  "ui_path": "/"
}
```

Generate a fresh lowercase UUID for a new app; preserve it on updates. The ID
must match the directory. Read the bundled Node version: 22 above is illustrative.
The optional `icon` field is a relative path to a PNG file inside the revision.
Use a square PNG up to 1024 px per side and 512 KiB. Older apps may omit it.
The optional `window_width` and `window_height` fields go together. Use positive
32-bit integers in device-independent pixels. On first launch, the desktop window
uses this size, limited to the available screen area. Omit both fields to use
the browser default. Resizing the window sets the size for future launches of
this app in the same profile.
All other fields shown are required. Unknown fields are rejected. Name is
1–80 Unicode characters, description at most 512, version 1–64. Manifest is at
most 64 KiB. Entrypoint is a relative `.mjs` regular file within the revision.
`ui_path` starts with one slash and contains no authority, scheme, traversal,
backslash, query or fragment. No shell commands, secrets, fixed ports or absolute
runtime URLs belong in the manifest.

A revision is a fresh lowercase UUID naming a completed publication, not a content
hash. `current.json` contains exactly `{"revision":"<lowercase revision UUID>"}`.
There is no whole-tree digest format to implement.

Install locked dependencies and build normally in staging, preserving required npm
executable links such as `node_modules/.bin`. Publication validation permits symlinks
only when their resolved targets remain inside the same revision tree. Reject
escaping/dangling links, cycles, unsupported reparse points, hard-linked or nonregular
files, and case-colliding names. Windows junctions/link types need equivalent resolved
containment validation or an explicit unsupported error. Managed roots and pointers
must not redirect outside their managed location. Use filesystem-aware checks rather
than string prefixes. Bound validation to 100,000 entries and 1 GiB of regular-file
bytes, without repeatedly traversing directory aliases. Never follow symlink targets
when deleting a managed tree.

Prepare on the same filesystem, validate, and move the completed tree to its unused
revision directory. Revalidate link containment and test startup/UI/shutdown from
that final directory with disposable data, then atomically replace current.json
using a sibling temporary file. Relative internal links should survive relocation;
absolute links back into staging fail final validation. A failure leaves the previous
pointer usable. Do not strip executable links blindly or assume npm --bin-links=false
preserves build/runtime behavior. Use the host's canonical publisher/validator.

Never overwrite a published revision or delete one used by a running instance.
Publication does not enable, restart or stop apps. The host scans pointers/manifests
on initialization, management-page readiness and Refresh; it does not hash every
file. Before a new launch it validates the current publication. An invalid update
causes the next launch to fail with an error; there is no old-version fallback.
Already-running apps keep their endpoint and Stop controls even if files disappear.

Magic exports each app as a `.magic` file and also imports legacy `.tabtool` files.
Both use a ZIP containing one published revision, with `local-tool.json`
at the archive root. The manager can also import that directory directly. Keep
build dependencies in the revision and user data, credentials and logs in the
profile data directory. Only the revision travels. The recipient's bundled Node
major and platform must support the app and any native dependencies. On macOS
and Linux, package export and import preserve relative links to bundled files
and directories, including npm executables. For Windows, ship dependencies
with ordinary files and Windows command shims. Its importer rejects ZIP entries
marked as Unix symbolic links.

Opening a package previews a private copy. Confirming installation runs the
ordinary publisher's startup checks and installs under the manifest UUID. For
a replacement, the preview identifies the installed app and version. The
local enabled state belongs to the receiving profile. Save as app creates
that profile's platform shortcut.

Enable permits a later Open; it does not start Node. Stop shuts down the process but
keeps enabled state. Disable persists disabled state, cancels pending Open/reopen and
shuts down the current process, including during Reload. Reload stops first and
rereads current files; it stays stopped unless explicitly requested to reopen and
still enabled. Profile shutdown stops all that profile's apps; closing an app tab
alone does not. These operations never change another profile's installation.

## Application API

The browser launches bundled Node with its lifecycle bootstrap as Node's main
script and the validated absolute application entrypoint as its sole application
argument, without a shell:

```text
<absolute bundled node> <absolute local-tool-lifecycle.mjs> <absolute app entrypoint>
```

The browser resolves the manifest entrypoint within the selected validated revision.
The bootstrap requires exactly one application argument (`process.argv[2]`), checks
that it is absolute, installs control handlers, and waits for valid init/enforcement
setup before loading it with `await import(pathToFileURL(entrypoint).href)` from
`node:url`. It does not statically import or preload app code. Shutdown/EOF before
init exits without importing the app. Credentials arrive only through stdin init.
The current directory is the profile data directory; resolve bundled assets relative
to `import.meta.url`, not `process.cwd()`. Managed launches use a sanitized
environment with a bundled-first PATH and required platform variables. Do not
assume credentials or settings from the authoring shell are inherited; provide
required application configuration explicitly. The app interface is:

```javascript
export async function start(context) {
  // Initialize application state and an HTTP server; listen on context.host/port.
  // Return only after the server and application are ready.
  return { url: actualLocalUiUrl, dispose: async () => { /* close resources */ } };
}
```

The snippet describes the interface, not a runnable template. `context` contains
`host` (`127.0.0.1`), `port` (0), `uiPath`, `dataDir`, `authToken`, `generation`, `revision`,
an `AbortSignal` named `signal`, and `reportFatalError(code)`. Register cleanup as resources are acquired;
failed/aborted initialization must clean partial resources before rejecting.
Shutdown during start aborts the signal. Successful start returns the complete local web UI URL
and disposal function. The bootstrap owns control I/O, validates the result, and
emits readiness; the app does not independently write ready frames. Do not perform
side effects during module evaluation.

## Control messages and URL information

The browser-side LocalToolProcess reads Node stdout asynchronously through an OS
pipe; there is no browser HTTP endpoint for receiving lifecycle messages. Browser
commands are pushed into Node stdin. LocalToolService/controller communication is
ordinary C++ callbacks; app UI requests use a separate HTTP/WebSocket channel.

Stdin/stdout carry UTF-8 JSON Lines, max 8 KiB per frame excluding LF (optional CR
before LF); stderr carries logs. Buffer partial reads and split multiple frames in
one read. Reject duplicate keys, unknown fields/types, invalid UTF-8, protocol or
generation. Bound incomplete buffers and serialize writes with backpressure. There
are exactly four types: init, ready, error, shutdown. No polling, ping or status
request is needed. Browser CheckToolStatus reads cached internal state only.

Browser → bootstrap, once per launch:

```json
{"type":"init","protocol":1,"generation":"opaque-token","revision":"lowercase-revision-uuid","host":"127.0.0.1","port":0,"ui_path":"/","data_dir":"absolute path","auth_token":"random secret"}
```

Bootstrap → browser, after successful start (complete local web UI URL):

```json
{"type":"ready","protocol":1,"generation":"opaque-token","url":"http://127.0.0.1:43127/"}
```

Bootstrap → browser on terminal lifecycle failure after valid init:

```json
{"type":"error","protocol":1,"generation":"opaque-token","code":"startup_failed","message":"Unable to initialize application storage"}
```

Codes: `startup_failed`, `runtime_failed`, `shutdown_failed`. Message is plain text,
at most 1,024 UTF-8 bytes, omitting secrets, environment contents and private paths.
The bootstrap catches startup/disposal failures. Call
`context.reportFatalError('runtime_failed')` for an unrecoverable runtime failure.
The bootstrap emits a fixed public diagnostic; additional arguments are not
forwarded. Send sanitized application details to stderr. The helper emits at most
one terminal error, aborts/disposes and exits nonzero. Do not map normal HTTP/business errors to
lifecycle failure. Detailed sanitized logs go to stderr. Before valid init, report
failure only to stderr and exit. No ready frame follows an error; browser cleanup
and OS exit tracking, not the error message alone, determine termination. A
shutdown failure remains visible. Do not implement a competing protocol writer.

Browser → bootstrap to stop:

```json
{"type":"shutdown","protocol":1,"generation":"opaque-token"}
```

Init occurs once before application import, ready once after successful start,
error at most once after init, and shutdown after init (including during start).
Repeated shutdown is idempotent. Reject invalid/duplicate init, duplicate ready,
mismatched generations and other phase violations. Stdin EOF shuts down even before
init; broken control channels trigger browser cleanup, not a new ready message. Dispose has a five-second deadline; the browser
allows six seconds before OS cleanup. These deadlines cannot make an unresponsive
Node event loop cooperate; the browser controller still monitors OS process exit.

Ready carries the full startup UI URL (for example `http://127.0.0.1:43127/`).
Construct it from the server's actual bound port and context.uiPath and return it
as `url` from start. Browser and bootstrap validate HTTP, exact `127.0.0.1`, explicit
port 1–65535, path equal to manifest ui_path, and no username/password, query or
fragment. Remote hosts/aliases and malformed URLs are rejected. The browser uses
the validated canonical URL and adds its private authentication fragment only for
navigation. Do not include credentials or a fragment in ready. Expose authenticated `GET /__tabbit/ready`, responding HTTP 200 with
`{"generation":"...","revision":"..."}`. The browser probes it with a bearer
credential before navigation; this endpoint must be ready when the ready frame is
emitted. It reports instance identity, not paths, environment variables or secrets.
This is one launch validation probe, not ongoing health polling.

Users launch an enabled app through its stable `tools://<id>/` address,
including from a saved system application icon. The browser waits for readiness
and opens the validated loopback URL in the requesting tab or app window.
The browser adds the bootstrap credential for this navigation. The permanent
launch URL is independent of the port, revision, and credential.

## Browser UI and application requests

- Browser bootstrap navigation carries `#tabbit-token=<secret>`. Capture it in
  per-tab sessionStorage, immediately remove the fragment using replaceState,
  and use `Authorization: Bearer ...` for sensitive HTTP reads/writes.
- No cookies for authentication or secrets: cookies are not isolated by port.
  Reject stale credentials and clear them in the UI on authentication failure.
- Validate Host against the actual bound host/port. Reject foreign and null Origins
  on browser state-changing requests. An Origin-less readiness probe is permitted
  only with valid authentication. Do not enable permissive CORS.
- Serve the HTML shell and static assets without authentication. The browser
  navigates with `#tabbit-token=<secret>` in the fragment, which is client-side
  only and never sent to the server. Requiring Bearer authentication on the shell
  causes HTTP 401 on first load: JavaScript cannot read the token until the page
  has loaded. Serve assets before applying authentication to data/API routes
  (such as `/api/*`) and `/__tabbit/ready`. These endpoints require the Bearer
  token; WebSocket connections use the first-message authentication below.
  Public assets must contain no private data or secrets. Use no-store for
  data/bootstrap, no-referrer, and a strict self-only CSP including
  frame-ancestors 'none'. Do not load remotely hosted scripts or register service
  workers in v1. Bundle required third-party libraries in the revision and serve
  them from the application's own origin. Durable data belongs on the backend.
- WebSockets are optional. If used, validate exact Origin and require a first-frame
  credential within five seconds before any data/subscriptions/commands; bound
  unauthenticated connections. Never put credentials in query strings.
- App pages have ordinary HTTP origins and no privileged chrome:// bindings.
  Node runs with the OS user's access; this protocol is not a Node sandbox.

## Installability of this skill

Install the entire `create-magic-app` folder into the target app server's resolved
`<codexHome>/skills/`, preserving `references/`. The embedded server reports
`codexHome` through initialization; do not confuse it with this desktop chat's home.
Current Tabbit fixtures use a profile `local-agent` home. Request `skills/list` with
that home in `cwds` and `forceReload: true`, then verify name, path and enabled state.
An already authorized extra skill root can also expose the package.

Tabbit's default `[skills.bundled].enabled = false` concerns Codex's bundled skills;
profile-local skills are independently discovered. Do not toggle that setting or
copy credentials/configuration to install this package. Shipping this skill in the
browser distribution requires packaging integration, which is separate from this
definition. Installing the skill does not install LocalToolService itself.

## First-time preparation and initialization

Dependency installation and UI builds belong in staging before publication. Use
bundled Node/npm and a lockfile; record actual platform/runtime compatibility.
For native dependencies, prepare and verify against the target OS, architecture,
and bundled Node ABI.
A failed preparation never replaces current.json or edits a published revision.
Service discovery/Open never installs packages or runs package lifecycle scripts.
If dependency preparation or the host bootstrap is unavailable, leave a draft and
report the missing prerequisite rather than advertising a runnable installation.

On first launch in each profile, start(context) initializes missing files/schema
inside dataDir, using atomic/transactional writes and idempotent schema checks.
Subsequent launches preserve user data. Readiness follows essential initialization
and listening. Interrupted initialization must be retryable; failure reports
startup_failed, disposes partial resources, and never emits ready. Keep upgrades
compatible or make destructive data migrations explicit. Long installation/download
work belongs in preparation, not the startup path. Verify empty-data startup,
second-run data retention, and interruption/retry in disposable directories.
