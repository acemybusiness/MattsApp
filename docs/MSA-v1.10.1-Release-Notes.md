# MSA v1.10.1 — Unique player colors

Different players are assigned distinct colors inside the same server lock that saves their picks. If two guest sessions request the same color, the first assignment is retained and the next player receives an unused color. A returning player keeps their assigned color across squares.

Both guest claims and owner uploads enforce the rule. Case and short/long hexadecimal aliases are normalized, so #fff and #ffffff cannot be assigned to different players as separate colors. The guest and owner controls reflect the server-assigned shade. Completed/locked boards remain unchanged.

Board-name uniqueness from v1.10.0 remains enforced locally and atomically on the backend, with case, whitespace and Unicode normalization. Existing completed boards are not retroactively recolored or renamed.

Validation: 147 automated assertions passed (69 integration/algorithm checks and 78 regressions). New tests cover conflicting color requests, returning players, hexadecimal aliases, owner uploads and server-assigned color display. The existing backend deployment was updated to Version 8 on December 4, 2026, retaining its URL, identity, audience and spreadsheet.

Run with Node.js 24 or later:

```sh
npm --prefix tests install
npm --prefix tests test
```
