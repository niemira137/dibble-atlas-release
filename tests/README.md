# Browser regression

Use Node.js 22 or later and Chrome or Chromium. No project packages are required.

```sh
node tests/rc10-offline.cjs /path/to/google-chrome
```

`rc10-offline.cjs` opens `index.html` from disk at 1280 × 800 with the network switched off. It checks the census of 1,207 objects, 2,439 catalogue redshifts and 126 transcribed values, opens every navigation room, and fails if the page requests HTTP(S) or throws. It covers the River example and percentile annotations, filters and chart scope, field-map zoom and reset, table navigation, citations and saved-set membership, Credits, and the optional AI controls with a mocked request.

`walkthrough.cjs` runs the same check.
