# MSA v4.1.0 — Preserve original numbers in photo imports

Photo import now asks whether numbers already exist. Keep Original Numbers imports exact reviewed top and left sequences; it validates each contains 0–9 exactly once and requires confirmation against the photo. Optional local OCR suggests digits without overwriting entered rows. Two source-header previews show the order; numbers are never inferred from the score or randomized in this mode. Unnumbered boards retain the existing draw-on-completion behavior.

Numbered partial boards retain their axes while openings are filled. Local saves, shared backend records, reopening and PNG exports preserve the same numbers. Check Game uses those original axes to highlight quarter winners, including photo squares; PNG includes static winner labels. Color-grid detection also recognizes exported digital boards, with manual corner alignment as fallback. OCR needs review; unread or repeated digits cannot silently import.

The user will import the live Rams–Chiefs board themselves. Tests use the supplied reference image only in local harness checks and create no new live board from it. Score lookup for December 3, 2026 returns the completed Rams–Chiefs event; December 4 has no NFL games in the provider’s daily list.

Validation: 201 automated suite checks passed (191 existing plus 10 number-preservation checks), and 3 additional supplied-image checks passed for colored-grid boundaries, header previews and 100-cell occupancy. Digit suggestions remain subject to review; no live user board was imported.
