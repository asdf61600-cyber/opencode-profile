---
name: create-magic-app
description: Create or update an app in Tabbit Magic (妙用), including converting an existing Node.js application. Covers the browser UI, manifest, lifecycle integration, validation, and publication through LocalToolService.
---

# Create an app for Magic

Produce a usable Node.js application and browser UI that LocalToolService can
register, launch, open, and stop. Preserve the requested application behavior.
In user-facing text, call the feature “Magic” in English and “妙用” in Chinese.
Call each item an “app” or “应用” and use its manifest name when referring to it.
Read [the app contract](references/tool-contract.md) before generating files.

## Resolve the target

- Obtain the intended regular profile directory, bundled Node executable, and
  installed lifecycle bootstrap from the host context or supported discovery.
  Publish only under that profile's LocalTools directory; registration, enabled
  state and runtime are profile-local, not shared across profiles.
  Do not guess a profile from the working directory or substitute system Node.
- Inspect an existing app before updating it. Preserve its ID and data; publish
  a new revision with a fresh UUID rather than editing a running revision. Revision
  IDs are publication identifiers, not content hashes. Do not add last-good-version
  fallback; an invalid current publication must fail its next launch.
- If the LocalToolService bootstrap/validator is unavailable, generate a workspace
  draft and identify the missing integration. Do not claim a draft is installed,
  service-compatible, or end-to-end verified. Verify that the target browser ships this contract.
- Ask only for missing information that affects the application or destination.
  Creating an app does not authorize enabling it, launching it persistently,
  modifying app-server configuration, or deleting an existing app's data.

## Assign the app UUID

For a new app or an independent copy, generate the ID once with
`randomUUID()` from `node:crypto`. Write it to `id` in the new app’s
`local-tool.json`, automatically replacing any UUID inherited from a template
or copied manifest. Use that ID for publication and for any self-links of the
form `tools://<id>/`. Keep it when retrying the same draft.

For an update, read the ID from the target app’s manifest and keep it across
renames, version bumps, and icon changes. Ordinary package imports also keep
the packaged ID so the manager can identify an update.

## Convert an existing Node.js application

1. Trace the production start command in `package.json` to the code that opens
   the listener. Identify the request handler, UI build output, writable files,
   and resources that need closing. Pick one existing user workflow to run before
   and after conversion.
2. Reuse the existing application behind a small `.mjs` entrypoint that exports
   `async function start(context)`. For example, if an Express module both
   registers routes and calls `app.listen(3000)`, extract the configured app into
   an importable factory. The standalone launcher and the Tabbit entrypoint can
   both call it. The Tabbit entrypoint listens on `context.host` and
   `context.port`, then returns the URL built from the bound port and
   `context.uiPath`, plus an async `dispose` that closes the resources it opened.
   A CommonJS application can keep its modules behind the ESM entrypoint.
3. Serve the existing production UI from the same listener. Replace development
   proxy URLs and hard-coded localhost ports in the client with same-origin
   requests. Apply the [request authentication rules](references/tool-contract.md#browser-ui-and-application-requests)
   to the existing API routes and add the authenticated readiness endpoint.
   For a CLI-only app, expose the requested operation through a browser form
   backed by its existing command implementation.
4. Resolve packaged assets relative to the module and direct database, uploads,
   and settings writes to `context.dataDir`. Package the production build and
   its locked runtime dependencies, including native modules for the bundled
   Node ABI. Point the manifest at the adapter and the actual UI route, and reuse
   the app’s icon when available.
5. Run the original workflow through the app UI with disposable profile data.
   Stop and reopen it to check persistence and cleanup, then follow **Verify and
   publish** below. If the standalone launch command is still supported, exercise
   it too.

## Build the application

1. For a new app, a typical layout is `local-tool.json`, `server.mjs`, and
   browser assets in `web/`. An existing app can keep its production layout.
   Choose implementation details to fit the user's task; prefer bundled Node
   capabilities when sufficient. Prepare and lock any required dependencies and build assets in staging before
   publication; the service does not install packages on first Open. Preserve npm
   executable links; permit only links resolving inside the published revision.
   Reject escaping/dangling/cyclic links and unsupported reparse points using the
   host validator. Do not invent a custom dependency flattening or hashing format.
2. Implement `start(context)` and async disposal using the installed lifecycle
   contract. No listeners, background work, or child processes at module import.
   The browser runs the bootstrap as Node's main script and passes the validated
   absolute app entrypoint as its argument; the bootstrap imports it after init.
   Resolve bundled assets relative to `import.meta.url`, not the data-directory CWD.
   The browser supplies launch identity, storage paths, and credentials; never
   embed them in the manifest or source. Bind only the supplied loopback host
   and ephemeral port. Do not launch a browser from Node. The browser pushes a readiness notification to
   the requesting management WebUI and performs its validated redirect.
3. Expose runtime readiness and terminal lifecycle failures through the lifecycle
   helper, and application data through authenticated HTTP endpoints.
   Serve the HTML shell and static assets WITHOUT authentication. URL fragments
   are client-side only: the browser never sends `#tabbit-token=<secret>` to the
   server. The shell must load before its JavaScript can capture that token and
   send it in an `Authorization: Bearer ...` header. Require Bearer authentication
   for data/API endpoints and `/__tabbit/ready`; authenticate WebSocket connections
   through their first message before accepting application commands or data.
   Do not place a global auth gate before asset serving: it causes HTTP 401 on
   the initial page load. Public assets must contain no private data or secrets.
   The UI must work with the validated ready URL and provide loading, empty,
   error, and successful states for the requested task.
4. Route logs to stderr. Preserve stdout for the lifecycle protocol. Do not log
   credentials or persist a transient runtime URL as the app's identity. Follow the
   four-message init/ready/error/shutdown protocol; never invent status polling or
   an HTTP endpoint in the browser for receiving lifecycle messages.
5. Keep durable application data in the supplied data directory. Initialize missing
   data/schema idempotently during start, before ready; preserve second-run data
   and allow retry after interrupted initialization. Disable and profile shutdown
   stop the process, including during startup or Reload; closing its UI tab does
   not. Honor shutdown/EOF promptly and do not restart yourself. Dispose listeners,
   WebSockets and app-owned children on shutdown. Do not detach background children.

## Design the app icon

Design a distinctive icon around the app’s purpose or use the artwork supplied by
the user. Prefer one recognizable shape with enough contrast to read at 40 px.
Export a square PNG (512 × 512 works well), save it as `icon.png` beside
`local-tool.json`, and set `"icon": "icon.png"` in the manifest. Preview it at
card size before publishing. On updates, preserve the existing artwork unless
the user requests a redesign. The app card and saved desktop app use this file.

## Verify and publish

Use bundled Node and disposable data to exercise the generated application, not
only syntax checks. Verify usable UI, readiness, bad authentication, origin/Host
checks, persistent data, terminal startup/runtime errors, graceful shutdown, and parent-pipe EOF. If the application
creates children, verify their cleanup. Use deterministic readiness/events rather
than sleep-based coordination. Run the host's contract validator when available;
report its actual result and any unverified parts. Verify that `GET <ui_path>`
and its static assets return 200 without an `Authorization` header: the shell
must load before the client can capture the fragment token. Verify that data/API
endpoints and `/__tabbit/ready` return 401 without authentication.

For a publication request, stage on the same filesystem as the catalog, validate
completely, then atomically publish the revision and pointer per the reference.
Use the bundled publication helper beside Node:

```text
<bundled-node> <runtime-root>/local-tool-publish.mjs <profile> <staging-directory> <tool-id> <expected-revision>
```

Pass `new` as the expected revision for a first publication or independent
copy. For an update, pass the revision read from the target’s `current.json`.
This lets the publisher detect a collision or concurrent update before replacing
the catalog pointer.

The staging directory must be a child of `<profile>/LocalTools/.staging`. The helper
checks metadata, tree containment, startup authentication, the HTML shell, and
shutdown before replacing the pointer; application-specific UI/data/WS tests above
remain necessary. It uses disposable data and never grants enabled state. Validate link containment
and test from the final revision directory before replacing current.json, with
disposable data, so relocation cannot break dependencies unnoticed. If the helper
is absent, do not invent an incompatible installer: keep the validated draft and
report the missing publication capability. Refresh catalog discovery through an
available management interface or tell the user to select Refresh in Magic (`chrome://magic/`).
Publication must not silently enable or start the application.

Return the app name and ID, actual output location, verification results, and
whether it is a draft or published. Report an actual runtime URL only if observed
from an authorized test/run, label test URLs temporary, and omit credentials.
