# MSA v4.4.0 — Read and restore imported game details

The toolbar action is now Import. Image review automatically attempts to read NFL team labels above the grid and rotated labels beside it, plus an explicitly written game date in the image’s header/footer. The reader works locally in the browser. Top, Left and optional date fields show the suggestions before import; unclear writing remains editable. A versus heading without axis evidence does not guess placement. Dates without a full calendar date/year are not invented. Manual corrections are protected from late recognition results.

Confirmed game details are saved with the imported board and restored into Check Game when it is reopened. Linked-board loading now also preserves the remote event name, checked results and game date; previously it retained teams but omitted those fields. Import waits for active team recognition to finish, and changed suggestions invalidate the combined confirmation.

Validation includes printed/rotated source labels on the supplied Rams–Chiefs reference, OCR repeated-letter noise, explicit date formats, ambiguous placement, manual corrections, import persistence with original numbers, reopening, and shared-board loading on independent storage. Handwriting still requires review if the local reader cannot read it confidently.
