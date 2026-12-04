# Matt's Square App v2.2.0 — Game matchup and number-axis labels

Owner setup now includes First team vs Second team and a choice of whether the first team's numbers go across the top columns or down the left rows. The other team goes on the remaining axis. Teams are entered manually; no photo-team recognition is claimed. The board displays the top team above the number row and the left team vertically beside its number column. Labels are visible before completion and remain linked to their respective numbers afterward.

Matchup fields and an update timestamp persist with local saves and online metadata. Shared viewers receive the labels but cannot edit the owner controls. Completed boards allow team-label additions/corrections without altering occupied squares, drawn numbers, or lock state. Newer matchup edits win over stale client metadata; older clients without team fields preserve the stored labels. A new board clears the previous matchup. Metadata edits are flushed when switching boards.

PNG export reserves separate margins for top and left team names so labels do not cover squares or number cells. Existing boards without matchup labels keep the prior export dimensions/layout. Manual label assignment also works after importing a handwritten or typed board.

Validation: existing feature, regression, photo-grid, and photo-mode checks remain passing. Six matchup integration tests cover axis swapping, completed-board metadata edits preserving exact picks/numbers, stale/legacy client protection, shared read-only labels, PNG export, and New clearing prior teams. Backend deployment updated in place to Version 10 with unchanged endpoint, identity, audience and spreadsheet.
