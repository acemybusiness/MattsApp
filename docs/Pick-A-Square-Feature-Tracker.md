# Matt’s Square App 5.0.0 release tracker

The candidate brings selected features from Pick A Square 1.8.6 into Matt’s existing app. The website, installed app identity, saved-board storage keys, legacy share links, and Matt’s Apps Script sheet binding are carried forward. Guest pick alerts appear inside the creator’s app when it syncs.

| Feature | Pick A Square baseline | Matt’s 5.0.0 candidate | Phone or staging check |
| --- | --- | --- | --- |
| 25- and 100-square boards | 1.8.6 | Synthetic save and guest completion verified for both sizes | Create and share a board of each size |
| Reuse Layout | 1.8.6 | Separate ID, copied positions, naming prompt, and fresh digit generation included | Save a copy of a filled board and reopen both links |
| Photo Import | 1.8.6 | Tested partial imports with the source numbers omitted, full imports preserving original numbers, and empty 25-square photo import with all squares open | Import real 5×5 and 10×10 photos. Check the warning on partial boards and the original numbers on completed boards |
| Guest picks | 1.8.6 | Legacy links, final claim with creator absent, claim retries, and Undo while score numbers remain hidden verified in the Apps Script harness | Close the owner app, make the final pick from a second phone, and reload the guest link |
| Guest pick alerts and paid marks | 1.8.6 | In-app guest alerts, duplicate alert suppression, and private local payment storage verified | Mark one square paid, restart the app on the same phone, and check that the mark stays private |
| Find Matchups and PNG | 1.8.6 | Verified date and league filtering, team placement, and PNG export in the sandbox | Choose a live matchup and read both board sizes’ exports on a phone |

## Phone preview feedback

Sam reported that the updated phone preview looked good and worked correctly after the Game Date overlap and idle Check Game copy were fixed. The preview uses separate test storage. It does not exercise Matt’s existing Apps Script deployment, and individual phone test results were not reported.

## Release order

1. Set up a separate Apps Script test deployment backed by a disposable Sheet. Set its `MASTER_SPREADSHEET_ID` to that Sheet. Run the phone checks against this deployment using synthetic records.
2. After staging passes, update Matt’s existing Apps Script deployment in place, retaining its spreadsheet property and deployment URL. The current 100-square client is supported by the candidate backend. Record the previous Apps Script version and the current GitHub Pages commit before switching.
3. Merge and verify the GitHub Pages release. Check an existing owner board and legacy share link in read-only mode, then exercise the new workflow with a disposable test board. Record the device, app version, and result for each check above.

Sandbox verification uses simulated Apps Script storage and schedule responses, a native canvas, and a test browser DOM. From the repository root, run `npm ci --prefix tests` and then `npm test --prefix tests`. Phone, production Apps Script, and installed-app checks are still pending.
