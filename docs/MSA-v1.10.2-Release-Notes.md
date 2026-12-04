# MSA v1.10.2 — Curved paper photo import

Photo imports now follow the printed inner grid lines after correcting perspective, improving cell alignment when paper is curved. The blank-square detector ignores yellow highlighter while preserving dark names written over it. Existing board storage, share protocol, and pick behavior are unchanged.

Validation: 147 existing feature/regression checks pass, plus two new synthetic photo checks. Sam's supplied Thanksgiving photo was also tested locally without adding the private photograph to this public repository: all 89 filled and 11 open squares were correctly classified, including the empty square crossed by yellow marker. Four corner alignment is still required; unclear handwriting remains cropped imagery, not editable OCR text. Photo tiles remain local to the importing browser; shared guests see occupied placeholders.
