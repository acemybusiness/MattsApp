# MSA v4.8.0

Remove handwriting-to-typed conversion from photo import, including its selector, name-review form, recognition functions, and unused styling/handlers. Photo imports always preserve the original filled image squares and leave reviewed open squares available for picks. Number-header and team-label readers remain available through the retained generic text-reader loader.

Board player names use a locally bundled Kalam handwriting-style font, including new picks and shared viewers. Original photo pixels and saved player text are unchanged. PNG player-name drawing uses the same font and waits for it to load. The regular and bold Latin subsets are bundled and cached; the SIL Open Font License is included in fonts/OFL.txt. Winning-square stack spacing is recalculated when fonts finish loading.

Validation: full existing automated suite passed after updating the removed conversion tests. The original partial-photo fixture retained all 89 photo squares and 11 openings across independent device storage; adding a new player to an opening saved and appeared in the handwriting font in a separate shared view, with all original photo references intact. PNG tests run with the bundled fonts registered in the native canvas harness. No backend or board-data schema change is needed because typography is presentation-only.
