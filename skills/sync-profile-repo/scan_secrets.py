import os, re, sys

REPO = os.path.expanduser(r"~\opencode-profile")
PATTERNS = [
    ("github_token", re.compile(r"gh[pousr]_[A-Za-z0-9]{20,}")),
    ("github_pat", re.compile(r"github_pat_[A-Za-z0-9_]{20,}")),
    ("openai_key", re.compile(r"sk-[A-Za-z0-9]{16,}")),
    ("private_key", re.compile(r"-----BEGIN (RSA |OPENSSH |EC )?PRIVATE KEY-----")),
    # High-confidence credential literals only: a JSON/ini assignment whose value
    # looks like a secret (long, mixed charset), not human-readable copy.
    ("credential_literal", re.compile(
        r'(?i)"?(password|passwd|secret|api_?key|access_?token|node_secret)"?\s*[:=]\s*'
        r'"([A-Za-z0-9_\-]{16,})"')),
]
# Known-benign: words that make a long value obviously not a credential.
BENIGN_VALUE = re.compile(r"^(never|block|allow|deny|required|optional|disabled|enabled|existing|phc_)", re.I)
FORBIDDEN_FILES = {"service.json", "evomap-node.json", ".env"}
SKIP_DIRS = {".git", "node_modules", "vendor", "__pycache__"}

hits = []
for root, dirs, files in os.walk(REPO):
    dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
    for name in files:
        if name in FORBIDDEN_FILES:
            hits.append((os.path.join(root, name), 0, "forbidden_file", ""))
            continue
        path = os.path.join(root, name)
        try:
            if os.path.getsize(path) > 4 * 1024 * 1024:
                continue
            with open(path, encoding="utf-8", errors="ignore") as fh:
                for lineno, line in enumerate(fh, 1):
                    for label, pat in PATTERNS:
                        m = pat.search(line)
                        if not m:
                            continue
                        value = m.group(2) if m.lastindex and m.lastindex >= 2 else ""
                        if value and BENIGN_VALUE.match(value):
                            continue
                        hits.append((path, lineno, label, line.strip()[:120]))
        except OSError:
            continue

if hits:
    print("FAIL secret scan")
    for path, line, label, txt in hits[:30]:
        print(f"  {label} {path}:{line} :: {txt}")
    sys.exit(1)

cfg = os.path.join(REPO, "opencode.json")
with open(cfg, encoding="utf-8") as fh:
    body = fh.read()
if "${MAGPIE_API_KEY}" not in body and "${REDACTED}" not in body:
    print("FAIL credential placeholder missing in opencode.json")
    sys.exit(1)

print("PASS secret scan clean")
print("PASS apiKey placeholder present")
