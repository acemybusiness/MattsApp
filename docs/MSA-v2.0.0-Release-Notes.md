# Matt's Square App v2.0.0

This is the named Version 2 baseline, continuing the existing app and saved-board storage. The footer displays MSA v2.0.0 on both owner and shared-board pages; the backend's independent version no longer appears as a second competing app version.

Numbering: v2.0.1, v2.0.2, etc. for fixes; v2.1.0 for additional features; v3.0.0 for a new major baseline. Each release has its own dated change notes and Git commit.

Included: automatic printed-grid detection independent of header shading, curved-paper grid alignment, photo square review, partial-board completion, automatic number rows at 100 filled squares, shared pick autosave and Undo, distinct player colors, and normalized duplicate board-name protection.

Shared-board storage: picks and board state are stored in the existing Google Apps Script/Google Sheets backend. Save Board stores a local viewer copy and its share link so it reopens the live board. Owner boards are stored in the importing browser's IndexedDB with localStorage mirrors, and linked owner boards sync online. This is not automatic account-wide discovery of every board on a new device. Existing storage keys are retained, preserving compatibility.

Photo tiles remain local to the importing browser; other devices receive occupied placeholders. Take Snapshot uses a mobile image input with capture=environment and the same import pipeline as uploaded photos. A cloud file-input test can verify that route, but physical camera launch and permissions require testing on Matt's phone. Deployment to the website does not prove Matt's device has opened the new build or saved a particular board.
