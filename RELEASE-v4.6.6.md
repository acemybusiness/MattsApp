# MSA v4.6.6

Choosing typed names now starts the existing name recognizer automatically. Choosing keep original numbers now starts the number reader rather than displaying previews only. Changing away cancels the prior generation; name-reader cancellation resets controls without allowing stale completion to change the current reader's controls.

Name-reading results report filled and unread counts, explicitly mark unclear handwriting, and preserve manual names and the existing confidence threshold. Number and name confirmations remain required. This release fixes automatic-start workflow gaps; handwritten recognition accuracy on the newly reported board remains unverified until the original source photo is available. No invented or low-confidence names are inserted.

Validation: 3 new recognition workflow checks, existing photo-mode and number-reader checks, and 69 feature checks passed with simulated OCR outputs where applicable. The reported screenshot alone does not contain the full source grid.
