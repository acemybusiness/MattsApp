# Matt’s Square App v1.10.0

A shared square previously failed with `UNKNOWN_ACTION` because the app submitted `claimSquare` while the deployed backend accepted `claimSquares`. This release uses verified batch claims, saves a tap immediately, and replaces Confirm Picks with Undo Last Pick.

## Resulting behavior

- A tap saves its square automatically. Rapid taps are serialized. Pending actions stay in this tab’s session storage until verified; network failures show Retry Save.
- Undo releases the last saved action, including an entire random batch, while the board is open. It uses a private action key and cannot release someone else’s later claim. Completed/locked boards remain final. Legacy picks made before this release do not have Undo keys.
- Save Board stores a verified viewer copy on the device. Reopening that copy follows its shared link instead of exposing owner editing controls.
- Duplicate names are normalized for Unicode, case and whitespace. Local saves/imports check local names; online saves also check the board registry, and the updated server enforces uniqueness inside its script lock. Sharing waits for successful server validation. Offline work cannot reserve a name globally until it syncs.
- Owner and guest random picks use the same min-cost row/column matching algorithm. It minimizes repeated rows and columns for that player, accounting for existing and queued picks. Equal-cost layouts are randomized. At most ten picks use distinct rows and columns whenever the available squares permit it; larger batches and crowded boards balance unavoidable repetition. This controls placement, not game outcomes.
- The legacy whole-board guest fallback, Confirm Picks implementation, single-claim client path, unused image cache and unused subtract-mode state were removed. Implementations replace the old functions in place; no replacement function is layered over an older definition.
- The backend treats photo references as occupied squares, preserves server-side guest claims against stale owner uploads, and stores number rows and completion metadata in an appended Metadata JSON column.
- Locked boards missing original number metadata are not silently renumbered. Matching original saved boards can restore missing metadata without changing their picks.
- Existing PNG, photo-review, save, rename, lock and board-switching repairs remain in the consolidated app. The service-worker cache is versioned with the release.

## Validation

141 automated assertions passed: 63 frontend/backend integration and algorithm checks plus 78 regressions. The integration suite executes the actual frontend and actual Apps Script functions together using JSDOM, native canvas, fake-indexeddb and an in-memory Spreadsheet/Lock harness. It covers plural claims, retries after lost responses, secure Undo ownership, stale uploads, duplicate-name rejection, random-placement optimization, shared-board saving, exports, full/partial photo import and the previous feature set.

Live deployment was completed on December 4, 2026: the existing Google backend endpoint was updated to deployment Version 7, its health response reports MSA v1.10.0 and the matching capabilities, and the public website loads MSA v1.10.0.

Live browser checks on a clearly named $0 diagnostic board verified automatic single-tap saving, a 10-pick batch occupying 10 different rows and columns, Undo of that batch, synchronization to the owner view, Save Board, saved-board reopening, case/whitespace duplicate-name rejection, and PNG download. Existing game boards were not used for these mutations.

Physical Android, production concurrency, native share-sheet, camera-permission and installed-PWA/offline-startup checks remain unverified. Full photo imports still do not read original number headers, and photo bytes remain device-local with shared camera placeholders. These previously identified limitations are outside this change.

## Deploy in this order

1. Open the **existing** Google Apps Script project used by Matt’s board service. Replace its current backend implementation with the matching `Code.gs`; do not append a second copy of its functions. Retain the current spreadsheet configuration. The privately supplied deployment source keeps the existing fallback spreadsheet ID. The public repository source leaves that ID empty; set the `MASTER_SPREADSHEET_ID` script property when using it.
2. In **Deploy → Manage deployments**, edit the existing web-app deployment, choose **New version**, and deploy. Keep its existing URL, execution identity and audience. Do not create another project, spreadsheet or web-app endpoint. A health request should report `1.10.0` and capabilities including `releaseSquares` and `uniqueNames`.
3. Publish the matching frontend entry pages and service worker together by merging the prepared branch. Keep the existing logo, icon, manifest and CNAME.
4. Test a dedicated board on a phone and second device: tap-save, Undo, random placement, duplicate rejection, shared-board save/reopen, completion, PNG, installed-PWA reopen and offline startup. Do not use a real occupied square for the smoke test.

The existing spreadsheet sheet names and first twelve Boards columns are retained. The metadata column is appended; existing duplicate boards are not deleted or automatically renamed. Rename conflicting records before re-saving or sharing them under the new uniqueness rule.

## Run the automated suite

Use Node.js 24 or later. From the repository root:

```sh
npm --prefix tests install
npm --prefix tests test
```

Tests mutate synthetic data only. They do not send requests to the production board service.
