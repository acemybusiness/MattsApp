# MSA v1.10.3 — Automatic standard-board grid detection

Uploading a standard paper board now finds the playing grid using repeated long printed borders, independent of header color. It excludes the top and left header cells. Curved inner-grid correction from v1.10.2 remains active. If the detector is not confident, the existing manual four-corner flow remains available. The alignment panel reserves scrollbar space so the canvas does not jump sideways when review controls appear or disappear.

Validation: the existing 147 automated checks and four synthetic photo checks pass. Sam's private source photograph was tested separately without committing it: automatic detection plus scanning yields the exact 89 filled and 11 open square positions, without corner adjustments. Unshaded, yellow, and pink versions of the supplied header also produce the exact same result. Live completion of the $0 imported test board preserved its 89 photo tiles and filled all 11 open cells; both number rows were generated automatically, each containing 0–9 once. No backend schema or endpoint changes.

Handwriting remains photo imagery rather than editable OCR text, and photo-tile sharing across devices remains a separate limitation. Detection is intended for this printed template with the full board visible and moderate camera angles; users should review the preview before importing.
