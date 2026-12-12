# Dibble Atlas

Dibble Atlas is a visual workbench for exploring and comparing astronomical catalogues. It brings published redshift estimates for possible counterparts together, so you can see where they agree or differ and trace each value back to its source. Two numbers might come from separate observations, two fits to the same observations, or a later catalogue repeating an earlier result. Dibble shows the recorded sources so you can check each comparison.

> **Verification in progress.** Some catalogue associations and measurement attributions are under review. Two RUBIES links are excluded from comparisons, and 17 reported spectroscopic entries are disputed or unverified. [Review the scope and original evidence](docs/DATA-METHODS.md).

[Public version (may differ from this local candidate)](https://niemira137.github.io/dibble-atlas-release/). No download or sign-in required.

The project grew out of a question about GS_3073: which catalogues list it, how do their estimates differ, and where did each value come from?

Dibble is an offline workbench for published James Webb Space Telescope catalogues of Little Red Dots. It preserves IDs and numerical precision as stored in the RC10 snapshot and preserves competing redshift estimates. Nothing is averaged, and no preferred redshift is assigned.

Version v0.7.2 RC10.2 preserves the RC10 snapshot of 1,207 records, 2,439 catalogue redshifts and 126 transcribed published-paper values. The active views use 2,435 catalogue entries and 124 transcriptions. Find 49140 or 55604 to inspect the excluded evidence. The River view shows 16th–84th percentile whiskers and marks whether a compilation value matches a primary central estimate at the precision stored for the compilation.

A record can combine several catalogue entries. Different records can also refer to the same source. Matching rounded numbers alone cannot demonstrate reuse. An RC10 flag records a historical classification. Use the displayed span to inspect the numerical range and check which statistics it mixes.

Use **CSV** for all active entries of the filtered working set, **Object CSV** for one record or **Tray CSV** for saved records. Each row repeats the record summary. Read identifiers and redshift tokens as text to retain their formatting. The [methods](docs/DATA-METHODS.md) explain the selection rules.

## Download for offline use

1. On this GitHub page, choose **Code → Download ZIP**.
2. Extract the ZIP and keep the files together in the extracted folder.
3. Open **`index.html`** in a desktop browser. You can explore the atlas offline. DOI links, NASA ADS links, and the optional **Ask AI** feature use the internet when you use them.

**Ask AI is optional.** Send transmits your API key to xAI for authentication, together with your prompt, the view and, if selected, the object label. Remember stores a local copy on Send. Untick it to remove that copy immediately. Forget key also clears the input.

## Try it with COSMOS-Web 788646

1. From **Home**, choose **Find object** and search for **788646**.
2. Open **COSMOS-Web 788646**, then choose **Redshift evidence** to see the retained measurements on the River. Perger’s value of 8.51 matches the 84th percentile of the Akins quasar fit. It is drawn as an open square because it differs from both Akins medians.
3. Hover over a point to see its source. Use **Cite** to copy the measurement sources and your analysis settings.

The screenshots below show the original RC10 interface.

![Home](docs/images/rc10-home-1280x800.png)

![Object page for 788646](docs/images/rc10-object-788646-1280x800.png)

![River for 788646](docs/images/rc10-river-788646-hover-1280x800.png)

## Data and permission

Kokorev (Zenodo [10.5281/zenodo.10820724](https://doi.org/10.5281/zenodo.10820724)) is licensed CC BY 4.0. For Akins et al. 2025 (ApJ Table 1) and Kocevski et al. 2025 (ApJ Table 3), each article is published under CC BY 4.0 and the machine-readable table is supplied with that article. Perger’s article is CC BY 4.0; the compiled table (VizieR J/A+A/693/L2) is used under the CDS terms of use.

Details and file hashes are in [docs/DATA-SOURCES.md](docs/DATA-SOURCES.md). The [findings note](docs/FINDINGS.md) records where Perger’s compiled values coincide with published percentile bounds.

Catalogue-specific CDS redistribution terms and rights for individual transcriptions still need verification. An article licence alone does not settle permissions for every linked file. Dibble’s own code is released under the MIT licence (see LICENSE). The catalogues and published values keep their own licences (e.g. CC BY 4.0) as listed. The authors have not endorsed this workbench.

## Project notes

- [Release notes](docs/RELEASE-NOTES.md)
- [Data methods](docs/DATA-METHODS.md)
- [Roadmap for comparing your own catalogue](docs/ROADMAP.md)

## Checks

The tests require Node.js 22 or later (plus Chrome or Chromium).

```sh
node tests/verification.cjs
node tests/rc10-offline.cjs /path/to/google-chrome
```

The check opens every view offline at 1280 × 800 and verifies the catalogue counts, the River example, and the research workflows.
