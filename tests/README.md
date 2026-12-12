# Browser regression

Use Node.js 22 or later and Chrome or Chromium. No project packages are required.

```sh
node tests/verification.cjs
node tests/rc10-offline.cjs /path/to/google-chrome
```

`rc10-offline.cjs` opens `index.html` from disk at 1280 × 800 with the network switched off. It checks the census of 1,207 objects, 2,439 catalogue redshifts and 126 transcribed values, opens every navigation room, and fails if the page requests HTTP(S) or throws. It covers the River example and percentile annotations, filters and chart scope, field-map zoom and reset, table navigation, citations and saved-set membership, Credits, and the optional AI controls with a mocked request.

`walkthrough.cjs` runs the same check.

The first command checks the two embedded data blocks and four input files against RC10 commit 2616f7d4429e5920b1701c43d6a72730b3ae61b7. It compares the active set and quarantine with all original entries. Run against an extracted archive with original line endings. The second command also tests quarantine search, active counts, disputed methods, the 3D selection, citations and saved-key removal across reload. All provider calls are mocked.

RC10.2 also checks every River interval, overlapping values, measurement-note scope, rounded Kokorev pairs, object and tray exports, tray notes and the narrow UNCOVER 20466 range. Set DIBBLE_CSV to a new output path to capture the full export for csvcheck.py supplied in the review bundle.
