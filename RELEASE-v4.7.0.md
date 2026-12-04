# MSA v4.7.0

Add a local handwritten-digit reader for original number headers. Printed boards retain the previous extraction and font-reading path. If that path is incomplete, a wider crop preserves tall handwriting; adaptive light-background ink thresholds and larger component bounds apply only to the handwriting path. Handwriting previews show full digits.

The bundled 407 KB digit model executes in the browser. Both rows must contain visible glyphs. Per-row 0–9 uniqueness is combined with probability and cross-row stroke/agreement checks; low-confidence assignments need a strong matching example on the other axis. Unresolved cases retain OCR/manual review. Nothing auto-confirms the original numbers, and manual corrections are preserved.

Validation: the supplied Week 4 Browns–Steelers image, with the playing-area corners aligned as shown, reads top 5 1 4 3 8 6 7 0 2 9 and left 8 0 7 2 4 9 6 3 5 1. All 20 printed digits in the earlier Rams–Chiefs reference still read without model or text-OCR downloads. Existing full automated suite and new handwriting constraint checks passed; actual-photo checks are opt-in through MATT_HANDWRITTEN_PHOTO / MATT_NUMBERED_PHOTO. The original user photo is not included in the repository.

Limitation: this digit model does not recognize player names. The existing text recognizer could not confidently read the first ten cursive names in this source photo. Keep handwriting preserves those names; typed conversion still requires manual correction and review. Grid detection did not confidently locate this cropped/annotated photo, so the shown playing-area alignment remains necessary.
