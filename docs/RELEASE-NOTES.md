# Release notes

## v0.7.2 RC10.2 local candidate

- Separates general catalogue references from conflicting measurement notes. Four more compiled entries are excluded from reported spectroscopy, leaving 192 entries across 116 records.
- Shows detached percentile bounds and identifies coincident entries. Separates historical flags, numerical spans and matches to an upper percentile.
- Flags uncertain associations and dependencies without regrouping. Adds measurement-level exports and corrects citation scope. Re-adding a record with default settings preserves its tray note.
- The [methods](DATA-METHODS.md) describe active counts and remaining uncertainty.

## v0.7.2 RC10.1 historical notes

- [Verification rules](DATA-METHODS.md) keep the original RC10 data intact. Find 49140 and 55604 for the separate evidence. Two associations are excluded from comparisons, leaving 266 disagreement flags and three recurrence flags.
- Thirteen compiled zspec entries citing Labbé (2023) have disputed types. Spectroscopic selections exclude these entries. Other measurements retain their original eligibility.
- Home displays a verification notice. The startup recount checks both the archived and active counts.

- One workbench, `index.html`, built from four source catalogues — Kokorev et al. 2024 (Zenodo v1.1), Akins et al. 2025 (ApJ Table 1), Kocevski et al. 2025 (ApJ Table 3), and Perger et al. 2025 (VizieR J/A+A/693/L2) — plus 126 transcribed published-paper values.
- References are shown as recorded. Some measurement-level attributions remain under review.
- Object views and tables use catalogue identifiers such as COSMOS-Web 788646, with source citations and native IDs available alongside the object.
- In the River, a compilation row draws an open diamond when a primary best-fit value rounded half-up to the compilation’s printed decimal places equals the compilation value, an open square when it differs at that precision, and an open triangle when there is no paired primary value. The display-span rule is computed from the measurements. The RC10 disagreement flag is kept as recorded data and labelled as such.
- On startup the page recounts embedded objects (1,207), claims (1,954), catalogue redshifts (2,439), published-paper values (126), fields (6), evidence classes, recorded flags, and preferred redshifts (0) against expected literals written in the HTML. The startup badge reports that count and flag check.
- Plotly 2.35.2 is vendored. The notice file includes the BSD texts for d3-format, d3-time-format, MapLibre, and ieee754.
- Ask AI is optional. Send transmits the API key to xAI in the Authorization header. The request includes the prompt and view with store set to false. The object label is included only when selected. Remember saves a local copy on Send. Unticking it removes that copy immediately. Forget key also clears the input.
- Dibble’s own code is released under the MIT licence (see LICENSE). The catalogues and published values keep their own licences (e.g. CC BY 4.0) as listed. Data licences are described in `docs/DATA-SOURCES.md`.
