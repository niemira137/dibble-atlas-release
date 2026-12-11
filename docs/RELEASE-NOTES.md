# Release notes

- One workbench, `index.html`, built from four source catalogues — Kokorev et al. 2024 (Zenodo v1.1), Akins et al. 2025 (ApJ Table 1), Kocevski et al. 2025 (ApJ Table 3), and Perger et al. 2025 (VizieR J/A+A/693/L2) — plus 126 transcribed published-paper values.
- Every redshift cites the paper that asserted it. A compilation row cites the compilation and keeps the underlying reference beside it.
- Object views and tables use catalogue identifiers such as COSMOS-Web 788646, with source citations and native IDs available alongside the object.
- In the River, a compilation row draws an open diamond when a primary best-fit value rounded half-up to the compilation’s printed decimal places equals the compilation value, an open square when it differs at that precision, and an open triangle when there is no paired primary value. The display-span rule is computed from the measurements. The RC10 disagreement flag is kept as recorded data and labelled as such.
- On startup the page recounts embedded objects (1,207), claims (1,954), catalogue redshifts (2,439), published-paper values (126), fields (6), evidence classes, recorded flags, and preferred redshifts (0) against expected literals written in the HTML. The startup badge reports that count and flag check.
- Plotly 2.35.2 is vendored. The notice file includes the BSD texts for d3-format, d3-time-format, MapLibre, and ieee754.
- Ask AI is optional. Your API key stays in this browser. Pressing **Send** sends the prompt to the xAI Responses API with `store: false`. The selected object is included only if you tick **Include selected object**.
- Dibble’s own code is released under the MIT licence (see LICENSE). The catalogues and published values keep their own licences (e.g. CC BY 4.0) as listed. Data licences are described in `docs/DATA-SOURCES.md`.
