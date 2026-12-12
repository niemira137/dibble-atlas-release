# Catalogue comparisons

These notes describe historical RC10 checks. For current counts and exclusions see [methods](DATA-METHODS.md). The older comparison table counts records. One record can produce multiple markers. Token precision reflects the stored copy.

## 1. Perger rows that cite Akins, and the Akins quasar-fit 84th percentile

**Verified, as a pattern between the two catalogues.** Of the Perger `zphot` rows whose recorded underlying bibcode is `2024arXiv240610341A`, every one is identical, to the published two decimals, to Table 1 `B_zQSO` for the same native ID, and none is identical to the quasar-fit median `zQSO`. In the loaded census that is 420 rows: 378 share an RC10 object with the Akins measurement, and 42 are held as separate RC10 objects with the same native ID and a position within 0.001°. 382 of the 420 are the same character string as `B_zQSO`. The other 38 are the same number with one fewer trailing zero (for example Perger `7.4` and Table 1 `7.40`). The River hover says “Matches …” when the two values agree after both are written to the cited column’s published decimals (two for Akins Table 1), so `7.4` matches `7.40`. It names the column. It does not call the difference an error.

How those values were selected is a question for the authors. A version mismatch of the kind that would swap the median and the upper percentile does not fit the public GitHub file. `COSMOS-Web_LRDs.dat` in `hollisakins/akins24_cw` has two commits that change it (`08ef5d73ec`, 14 June 2024, and `2c2f5e4459`, 24 June 2024). Both, and the commit already cited for this census (`9fde3b9`), keep the quasar columns in the order `z_qso_med`, `z_qso_u68`, `z_qso_l68`.

### COSMOS-Web 788646

**Verified.** In AAS machine-readable Table 1, revision 4 (`data/sources/akins-apj-table1-rev4-mrt.txt`), the byte description gives:

- bytes 280–283, `zQSO`: median redshift from QSO models
- bytes 285–288, `B_zQSO`: the 84th percentile boundary in zQSO
- bytes 290–293, `b_zSQO`: the 16th percentile boundary in zQSO (the file’s own spelling)
- bytes 335–338, `zGal`: median redshift from BAGPIPES galaxy models
- bytes 340–343, `B_zGal`: the 84th percentile boundary in zGal
- bytes 345–348, `b_zGal`: the 16th percentile boundary in zGal

The data line whose first six characters are `788646` reads, in those fields:

| Column | Bytes | Value |
| --- | --- | --- |
| zQSO | 280–283 | 7.86 |
| B_zQSO | 285–288 | 8.51 |
| b_zSQO | 290–293 | 6.92 |
| zGal | 335–338 | 5.75 |
| B_zGal | 340–343 | 6.24 |
| b_zGal | 345–348 | 5.34 |

The full-census row for native ID 788646 stores Perger `zphot` = `8.51` (source `perger2025` in `index.html`). That token is equal to `B_zQSO`. It is not equal to `zQSO` (7.86) or to `zGal` (5.75). This build stores the printed Table 1 medians directly as `7.86` and `5.75`.

**Verified on 9 Dec 2026.** A fresh VizieR download of J/A+A/693/L2 (mirror vizier.idia.ac.za, 9 Dec 2026) has 420 photometric rows whose Ref is `2024arXiv240610341A`. All 420 equal Akins Table 1 `B_zQSO` (`z_qso_u68`) to the published two decimals. None equal the quasar-fit median `zQSO`. The Akins side of that comparison is AAS machine-readable Table 1, revision 4, which is byte-identical to `data/sources/akins-apj-table1-rev4-mrt.txt` (SHA-256 `221ef69effd119f4c44568fe5ac071084b7e9bc837e57c85b6b2575580a47e09`). It is not the unlicensed GitHub extended file. The public `COSMOS-Web_LRDs.dat` history on `hollisakins/akins24_cw` has two versions of that file, 14 June 2024 (`08ef5d73ec`) and 24 June 2024 (`2c2f5e4459`). Both keep the quasar columns in the order `z_qso_med`, `z_qso_u68`, `z_qso_l68`. There is no May 2024 commit of that file on the repository. A swapped median and upper percentile does not explain the match.

### Objects where Perger differs from the primary central estimate

The following comparison describes the original RC10 grouping. RC10.2 excludes two Kocevski–Perger links. Of 745 active paired records, 363 match at compilation precision and 382 differ. Five of those 382 are Kocevski pairs. See [verification rules](DATA-METHODS.md).

The River draws an open diamond when a Perger value equals a primary’s stored central estimate after that primary value is rounded half-up to the number of decimal places the stored Perger token contains, and an open square when it differs at that precision. It does not require a higher-precision stored token (such as Kokorev’s `5.38673`) to equal a two-decimal compilation value character for character.

Under an exact-token rule on the RC10 input, 583 paired objects differ and 164 match: 377 Akins, 199 Kokorev, and 7 Kocevski differ; the 164 exact matches are 163 Kocevski and 1 Akins (746708). Under the stored-precision rule applied to the RC10 input, 384 paired objects differ (open square) and 363 match (open diamond: 164 exact + 199 rounded).

| Catalogue | Square before | Diamond before | Square after | Diamond after | Objects that flip |
| --- | --- | --- | --- | --- | --- |
| Akins | 377 | 1 | 377 | 1 | none (746708 already matches exactly at 6.38) |
| Kokorev | 199 | 0 | 0 | 199 | all 199 paired Kokorev objects, square to diamond |
| Kocevski | 7 | 163 | 7 | 163 | none |

746708 is a diamond because Perger `6.38` equals the published Akins Table 1 galaxy median `6.38`. Every Kokorev flip is a photometric row: Perger’s `zphot` equals the stored `z_phot` rounded half-up to the compilation’s stored decimals. Eleven Perger spectroscopic listings on Kokorev records, and the seven Kocevski objects, still differ at that precision.

**Akins, verified against Table 1.** Of the 378 grouped objects, 377 still differ from the primary central estimate at Perger’s precision. Each of those has one Perger `zphot`, and that value matches `B_zQSO` to the published two decimals. None matches the 16th percentile of either fit as a character string. Four of them also match the galaxy-fit 84th percentile, because those two published bounds are the same number: 713167, 462811, 457763, 580262. 746708 is the object that leaves the differ set: Perger `6.38`, Table 1 galaxy median `6.38`, and quasar 84th percentile `6.38`. The other 42 citing rows are separate RC10 objects, so they are not in the paired differ count; they match `B_zQSO` the same way, by native ID.

**Kokorev.** All 199 paired objects now match the primary photometric central estimate at stored precision, so they are diamonds. The Zenodo v1.1 percentiles are a different comparison: none of those 199 `zphot` values equals `z_phot16` or `z_phot84` exactly. If those percentiles are rounded half-up to the number of decimal places in the Perger token, 10 of 199 match (6 to the 16th, 4 to the 84th). That is not the diamond rule.

**Kocevski, not tested.** This build has no 16th/84th redshift columns for Kocevski, and the author’s table was not re-read. The 7 differing objects were not compared with a published bound.

## 2. Two Akins medians that previously did not round to Table 1

**Resolved before RC10.2.** The earlier RC10 freeze stored five-decimal Akins medians from the authors’ extended table. Rounding those earlier values half-up to two decimal places matched ApJ Table 1 for 432 of 434 objects, while two half-way values differed by 0.01:

| Native ID | Column | Table 1 (bytes) | Value in Table 1 | Earlier RC10 freeze value | Half-up of earlier value to two decimals |
| --- | --- | --- | --- | --- | --- |
| 89195 | zGal, bytes 335–338 | `5.86` | `5.86` | `5.865` | 5.87 |
| 131408 | zQSO, bytes 280–283 | `7.09` | `7.09` | `7.095` | 7.10 |

The neighbouring percentile bytes on those same lines are, for 89195, zQSO `5.91`, B_zQSO `6.84`, b_zSQO `5.43`, B_zGal `7.81`, b_zGal `5.25`; for 131408, B_zQSO `7.47`, b_zSQO `5.34`, zGal `5.46`, B_zGal `7.39`, b_zGal `5.21`. Coordinates on both lines agree to better than 0.000005 degrees, so the rows are the same identifiers.

The original release replaced all Akins medians in `index.html` directly with the two-decimal values printed in ApJ Table 1 (`data/sources/akins-apj-table1-rev4-mrt.txt`). Both `89195` (`zGal = 5.86`) and `131408` (`zQSO = 7.09`), along with all other 432 Akins objects, now match ApJ Table 1 identically with no discrepancy remaining.
