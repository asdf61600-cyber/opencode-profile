"""Start everos-mcp with keyword (BM25) search as the default method.

everos-mcp 0.2.0 hardcodes ``method="hybrid"`` in ``client.EverOSClient.search``
(its two callers, ``search_memory`` and ``recall_agent_experience``, never pass
``method``). On an EverOS server without an embedding provider (here: the local
magpie gateway exposes no /v1/embeddings), hybrid fails with
``Provider 'embedding' (required by user_hybrid) is not configured``.

This shim only rewrites that keyword-only default before the MCP server starts.
No upstream files are touched. Override with EVEROS_SEARCH_METHOD if needed
(e.g. "vector" or "agentic") once an embedding provider exists.

Roll back: restore the ``command`` in opencode.json and delete this file.
"""

from __future__ import annotations

import os

from everos_mcp import client as _client
from everos_mcp import server as _server

_METHOD = os.environ.get("EVEROS_SEARCH_METHOD", "keyword").strip() or "keyword"

# ``search()`` is keyword-only, so its defaults live in __kwdefaults__, not
# __defaults__. Copy first: mutating a function's dict in place is the same
# effect but a copy keeps this obviously reversible.
_kwdefaults = dict(_client.EverOSClient.search.__kwdefaults__ or {})
_kwdefaults["method"] = _METHOD
_client.EverOSClient.search.__kwdefaults__ = _kwdefaults

if __name__ == "__main__":
    _server.main()