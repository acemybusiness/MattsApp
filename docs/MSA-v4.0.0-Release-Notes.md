# MSA v4.0.0 — Remembered picks and checked NFL winners

Entering a returning player offers their most recent physical square positions from another saved board. Yes fills available spots in one undoable batch; occupied squares stay with their owners. No enables Select. The same flow works for shared players, with verified online claims and Undo. Local history works offline; linked boards can recover the same owner’s previous picks online.

Check Game matches both team names against ESPN NFL scoreboards. Choose a date for older games; no date searches the last 14 days. Multiple matches require a game choice. Only completed quarter boundaries produce winners, using cumulative scores and the board’s actual top/left team assignments. A soft color pulse and Q labels highlight winning squares, including handwritten photo squares; a score and winner list remains readable. Q4 means regulation; an overtime game has a separate Final result. Reduced-motion preferences disable animation.

Checked results retain the source, game identity, score date, and check timestamp, persist locally and online without unlocking picks or changing numbers, and reopen on shared boards. PNG exports include static quarter labels. Missing data, unfinished periods, unmatched teams, and failed refreshes never invent winners. Requests are board-scoped so a late response cannot affect another board. External score availability is required for refresh; saved results remain available offline.

Validation: 164 existing checks and 27 focused v4 checks in the actual frontend/native canvas/IDB and Apps Script sheet harness. Live release checks use zero-stakes QA boards. No physical phone camera test is included.
