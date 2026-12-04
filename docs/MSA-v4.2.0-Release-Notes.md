# MSA v4.2.0 — Automatic number reading and one-step confirmation

The previous reader rejected clear digits in the supplied Rams–Chiefs image and displayed cramped bare input fields on phones. The new reader separates digit components from borders and title fragments, compares normalized glyphs against local font shapes, and cross-checks the two number-row permutations. Ambiguous cases use OCR fallbacks with revised page segmentation; unsupported or ambiguous digits remain reviewable instead of being silently invented.

Reviewing a numbered photo now detects its headers and reads numbers automatically. The supplied reference reads all 20 digits locally without loading an OCR engine. Manual edits remain intact when reading again, while prior generated suggestions may be refreshed. Number fields use full-width phone styling. Numbered completed boards use one combined board-and-number confirmation instead of two separate checkboxes. The original-look option now describes printed names as well as handwriting. No board is imported or saved until the user confirms and presses Import & Save.

Reference validation: exact top 2 7 8 6 3 5 0 1 4 9 and left 0 6 3 9 2 7 8 5 1 4. Tests also cover bright/dark headers, blank headers, unresolved ambiguity, cross-axis recovery of the recorded failures, preserving manual edits, and the combined confirmation.
