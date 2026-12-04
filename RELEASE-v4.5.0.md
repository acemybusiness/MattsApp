# MSA v4.5.0

Rapid shared-board taps are coalesced into atomic batch saves. Pending names and colors display immediately; a green safe-to-close message appears only after every queued change is acknowledged and verified online. Failed actions persist for retry. Individual tap Undo remains available after batch saves.

Backend batches Picks history writes, reuses the spreadsheet handle during each execution, and avoids schema setup on normal public reads/claims/releases. Locks, unique colors, ownership proof, conflict rejection, and idempotent retries remain intact. Spreadsheet writes flush before successful acknowledgement.

Live zero-stakes QA: five-square batch 12.030 seconds before, 10.906 seconds after; undo 10.649 vs 8.231 seconds. Single observations, not a latency guarantee. Google service/network delays remain; instant durable saves are not promised. Backend deployed as Apps Script version 13.
