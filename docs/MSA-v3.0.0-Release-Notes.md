# MSA v3.0.0 — Optional Event Name

Game Name is now Event Name (optional), defaulting to Football. Both teams alone identify and save an empty board as Team A vs Team B. Custom event names remain supported. Event names persist separately from board identity across local and online saves, reopening, and PNG export. Normalized duplicate protection remains active, and team corrections update derived board names without a rename prompt. Photo imports accept the same optional event name and retain the selected matchup.

Validation: actual frontend and backend harness suites, plus focused team-only save/reopen, correction, duplicate, custom event, and direct API checks. Physical device testing is not included.
