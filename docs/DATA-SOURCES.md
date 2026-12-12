# Data sources

Dibble Atlas preserves published catalogue entries and their recorded references. Some measurement-level attributions remain under review. Dibble's own code is released under the MIT licence (see LICENSE). The catalogues and published values keep their own licences (e.g. CC BY 4.0) as listed. That choice does not change the licence of these tables. The authors of the papers have not endorsed this workbench.

Modified: yes. Native IDs follow the stored RC10 fields. Verify formatting against the original table. Competing redshifts are kept. Nothing is averaged, and no preferred redshift is assigned.

Article notices and dataset terms have separate scopes. Verification of the exact CDS dataset conditions, journal supplements and individual transcriptions is incomplete. Record the acquisition query, version, date and applicable terms before redistributing.

## Editions

Open `index.html` for the full build (1,207 objects, including Kocevski and Perger).

## Kokorev et al. 2024 — Zenodo v1.1

Kokorev, V., Caputi, K. I., Greene, J. E., et al. 2024, ApJ, 968, 38. DOI [10.3847/1538-4357/ad4265](https://doi.org/10.3847/1538-4357/ad4265). Data DOI [10.5281/zenodo.10820724](https://doi.org/10.5281/zenodo.10820724), version 1.1, file `lrd_table_v1.1.fits`.

Local file: `data/sources/kokorev-lrd_table_v1.1.fits`. SHA-256 `ceecda3b114be1e51b5e5bd4fca6a7b788a19130114b8d23d3ea4112c39f6841`.

Licence: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (Crossref, 9 Dec 2026). Changes made: a subset of columns (`id`, `field`, `ra`, `dec`, `z_phot`, `z_phot16`, `z_phot84`). arXiv [2401.09981](https://arxiv.org/abs/2401.09981).

Check against the RC10 freeze: all 260 identifiers match. Every RC10 `z_phot` is within 0.000005 of the FITS value (the freeze had rounded it). Percentile bounds in the atlas are the FITS 16th and 84th percentiles and were not in the RC10 measurement list. Modified: yes. Not endorsed by the authors.

## Akins et al. 2025 — Table 1

Akins, H. B., Casey, C. M., Lambrides, E., et al. 2025, ApJ, 991, 37. DOI [10.3847/1538-4357/ade984](https://doi.org/10.3847/1538-4357/ade984). Machine-readable Table 1, DOI [10.3847/1538-4357/ade984/data2](https://doi.org/10.3847/1538-4357/ade984/data2), revision 4, file `apjade984t1_mrt.txt`. The arXiv bibcode recorded in RC10 is 2024arXiv240610341A.

Local file: `data/sources/akins-apj-table1-rev4-mrt.txt`. SHA-256 `221ef69effd119f4c44568fe5ac071084b7e9bc837e57c85b6b2575580a47e09`.

Licence: the article is published under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (Crossref, 9 Dec 2026), and the machine-readable table is supplied with that article. Changes made: a subset of columns. arXiv [2406.10341](https://arxiv.org/abs/2406.10341). The author's GitHub file is not the licensed source and is not in this repository.

Columns used: `ID`, `RAdeg`, `DEdeg`, `zGal`, `b_zGal`, `B_zGal`, `zQSO`, `b_zSQO`, `B_zQSO`. The table's own byte label `b_zSQO` is the quasar-model 16th percentile. Coordinates agree with the RC10 freeze to better than 0.000005 degrees.

All 434 Table 1 identifiers are in the build, and the build has no extra Akins identifier. All 868 Akins redshift values (`z_gal_med` and `z_qso_med` across the 434 objects) and their 16th–84th percentile bounds are taken directly as printed to two decimal places in ApJ Table 1 (`data/sources/akins-apj-table1-rev4-mrt.txt`), including Native ID `131408` (`z_qso_med = 7.09`) and Native ID `89195` (`z_gal_med = 5.86`). Modified: yes. Not endorsed by the authors.

COSMOS-Web 788646 in Table 1: galaxy median 5.75 (16th 5.34, 84th 6.24), quasar median 7.86 (16th 6.92, 84th 8.51). The build stores those printed Table 1 medians directly. The Perger compilation value 8.51 corresponds to the published quasar 84th percentile.

For 420 objects where Perger cites Akins et al. (arXiv:2406.10341, since published as Akins et al. 2025, ApJ, 991, 37), the Perger zphot corresponds to the 84th percentile of Akins's quasar-fit redshift (B_zQSO / z_qso_u68), to two decimals.

## Kocevski et al. 2025 — ApJ Table 3

Kocevski, D. D., Finkelstein, S. L., Barro, G., et al. 2025, ApJ, 986, 126. DOI [10.3847/1538-4357/adbc7d](https://doi.org/10.3847/1538-4357/adbc7d). arXiv [2404.03576](https://arxiv.org/abs/2404.03576).

Data: the ApJ Table 3 machine-readable table, [apjadbc7dt3_mrt.txt](https://content.cld.iop.org/journals/0004-637X/986/2/126/revision1/apjadbc7dt3_mrt.txt), not the GitHub copy. Local file: `data/sources/kocevski-apj-table3-mrt.txt`. SHA-256 `6248d0f6f3a1f14d0b51dfc9d0042c0cf4dd9aad6f1e0a3506e59f387484ff01`, byte-identical to a fresh download on 9 Dec 2026.

Licence: the article is published under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (Crossref, 9 Dec 2026), and the machine-readable table is supplied with that article. Changes made: the census keeps a subset of columns (identifier and redshift). On 9 Dec 2026 the journal file matched GitHub `Kocevski24.Table3.dat` on all 341 rows except `zflag`, which the MRT recodes by +1 (1 = photometric, 2 = spectroscopic; GitHub used 0 and 1). Every Kocevski citation in this atlas points at the MRT. Modified: yes. Not endorsed by the authors.

## Perger et al. 2025 — VizieR J/A+A/693/L2, CDS terms of use

Perger, K., Fogasy, J., Frey, S., & Gabányi, K. É. 2025, A&A, 693, L2. DOI [10.1051/0004-6361/202452422](https://doi.org/10.1051/0004-6361/202452422). arXiv [2411.19518](https://arxiv.org/abs/2411.19518). Data: VizieR [J/A+A/693/L2](https://doi.org/10.26093/cds/vizier.36939002).

Article: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Compiled table: VizieR J/A+A/693/L2, used under the [CDS terms of use](https://cds.unistra.fr/legals/). Changes made: compiled redshifts kept with the Ref bibcode. Not endorsed by the authors.

## Check on 9 Dec 2026

- Akins Table 1 revision 4 from IOP matches `data/sources/akins-apj-table1-rev4-mrt.txt` byte for byte. SHA-256 `221ef69effd119f4c44568fe5ac071084b7e9bc837e57c85b6b2575580a47e09`. That is the ApJ machine-readable table, not the unlicensed GitHub extended file.
- Kokorev Zenodo `lrd_phot-v1.1.zip` md5 `ea820bbd6a378d9997efe2107913259c`. The FITS inside it matches `data/sources/kokorev-lrd_table_v1.1.fits` byte for byte. SHA-256 `ceecda3b114be1e51b5e5bd4fca6a7b788a19130114b8d23d3ea4112c39f6841`.
- Kocevski MRT as above. All 341 RC10 Kocevski redshifts match `zbest` in that file.
- A fresh VizieR copy of J/A+A/693/L2 (9 Dec 2026) has 420 rows citing the Akins preprint `2024arXiv240610341A`, published as Akins et al. 2025, ApJ, 991, 37. All 420 correspond to Akins `B_zQSO` (`z_qso_u68`) to two decimals.

## RC10 input statistics

The counts below document the embedded RC10 input. [RC10.2 verification rules](DATA-METHODS.md) exclude two links from comparisons. The active set has 745 paired records, of which 363 have a match and 382 differ at compilation precision. For 168 Kocevski pairs, 163 match and five differ. The active set contains 395 squares, 363 diamonds and 208 triangles across all catalogues. These count markers separately from records.

The display span is the difference between the highest and lowest retained redshifts. A span of 0.5 or more is a descriptive threshold in raw redshift units.

Using the catalogue-only values, 378 objects reach the 0.5 threshold. Including the published-paper transcriptions brings that count to 380. The separate frozen RC10 flag `z_disagree` is set for 268 objects and is retained unchanged. COSMOS-Web 788646 spans 2.76 and its frozen flag is unset.

In RC10, 363 of 747 paired records have a central-value match at the stored compilation precision, and 384 do not. The original 970 compilation markers comprise 363 diamonds, 399 squares and 208 triangles. RC10.2 retains 745 pairs (363 matching, 382 differing) and 966 compilation markers (363 diamonds, 395 squares, 208 triangles). A record can have two compilation values. All 199 paired Kokorev photometric matches require rounding.

## Published measurement notes

See [Labbé Table 2](https://doi.org/10.3847/1538-4357/ad3551), [Wang Table 1](https://doi.org/10.3847/2041-8213/ad55f7), [Barro Table 1](https://doi.org/10.3847/1538-4357/ad167e) and [Pérez-González Figure 2](https://doi.org/10.3847/1538-4357/ad38bb). The review status is specific to a field. A figure can substantiate a numerical match without resolving version history.

## Published values transcribed beside the freeze

`sources/upstream/upstream_final.csv` has 140 rows and 14 columns: `perger_name`, `ra_deg`, `dec_deg`, `perger_zspec`, `perger_zphot`, `cited_bibcode`, `perger_notes`, `published_value`, `published_value_error`, `value_type_spec_or_phot`, `paper_table_or_page`, `object_id_in_paper`, `original_source_bibcode`, and `published_version_bibcode`. Each row matched one RC10 entry on the Perger name and recorded coordinates. That internal check cannot establish correspondence with the original paper coordinates. The two RUBIES links are quarantined. The 13 rows with a blank `published_value` are Labbé et al. 2023, Nature, 616, 266, bibcode `2023Natur.616..266L`. Those rows add no redshift.

Furtak et al. 2024, Nature, 628, 57 (`Abell2744-QSO1`) is cited in the credits and excluded from the measurement set. The source file `sources/upstream/upstream_final.csv` contains `7.0451 ± 0.0005`, and the Atlas does not incorporate that value as a measurement. The other 126 rows are new redshift entries. They do not replace Perger, Akins, Kokorev, Kocevski, or any other stored value. The source label is `Published: <paper>`. Each entry in the CSV records the Perger identifier, coordinates, Perger redshifts and VizieR notes (`perger_notes`), the printed published value, the printed uncertainty text (with a numeric reading in the app when it is a plain number or `+x/-y`), spec or phot, the cited bibcode, the page or table, the object id in the paper, the original-source bibcode, and the published-version bibcode.

Value transcribed from the published article, cited. Licence is stated only where it is already known.

| Paper | Bibcode | Entered |
| --- | --- | --- |
| Übler et al. 2023, A&A, 677, A145 | 2023A&A...677A.145U | 1 |
| Kokorev et al. 2023, ApJL, 957, L7 | 2023ApJ...957L...7K | 1 |
| Labbé et al. 2025, ApJ, 978, 92. DOI 10.3847/1538-4357/ad3551. ADS https://ui.adsabs.harvard.edu/abs/2025ApJ...978...92L/abstract. Cited in Perger et al. as arXiv:2306.07320. | 2023arXiv230607320L | 32 |
| Harikane et al. 2023, ApJ, 959, 39 | 2023ApJ...959...39H | 7 |
| Nakajima et al. 2023, ApJS, 269, 33. Article CC BY 4.0. | 2023ApJS..269...33N | 7 |
| Wang et al. 2024, ApJL, 969, L13 | 2024ApJ...969L..13W | 4 |
| Barro et al. 2024, ApJ, 963, 128 | 2024ApJ...963..128B | 5 |
| Maiolino et al. 2024, A&A, 691, A145. DOI 10.1051/0004-6361/202347640. ADS https://ui.adsabs.harvard.edu/abs/2024A&A...691A.145M/abstract. Article CC BY 4.0. Cited in Perger et al. as arXiv:2308.01230; published as 2024A&A...691A.145M. | 2023arXiv230801230M | 6 |
| Killi et al. 2024, A&A, 691, A52. DOI 10.1051/0004-6361/202348857. ADS https://ui.adsabs.harvard.edu/abs/2024A&A...691A..52K/abstract. Article CC BY 4.0. Published redshift 4.5319 ± 0.0001. Cited in Perger et al. as arXiv:2312.03065; published as 2024A&A...691A..52K. | 2023arXiv231203065K | 1 |
| Matthee et al. 2024, ApJ, 963, 129 | 2024ApJ...963..129M | 19 |
| Greene et al. 2024, ApJ, 964, 39 | 2024ApJ...964...39G | 12 |
| Perez-Gonzalez et al. 2024, ApJ, 968, 4 | 2024ApJ...968....4P | 21 |
| Williams et al. 2024, ApJ, 968, 34 | 2024ApJ...968...34W | 10 |
| Furtak et al. 2024, Nature, 628, 57 (Abell2744-QSO1). CSV contains 7.0451 ± 0.0005; not incorporated as a measurement. | 2024Natur.628...57F | 0 |
| Labbé et al. 2023, Nature, 616, 266. DOI 10.1038/s41586-023-05786-2. ADS https://ui.adsabs.harvard.edu/abs/2023Natur.616..266L/abstract. Preprint arXiv:2207.12446. No value entered. | 2023Natur.616..266L | 0 |

Perger’s Ref `2024arXiv240403576K` is the preprint of Kocevski et al. 2025, ApJ, 986, 126 (DOI 10.3847/1538-4357/adbc7d, ADS https://ui.adsabs.harvard.edu/abs/2025ApJ...986..126K/abstract). Ananna et al. 2024, ApJL, 969, L18 (DOI 10.3847/2041-8213/ad5669, bibcode 2024ApJ...969L..18A, preprint arXiv:2404.19010) is not carried as its own redshift row in this build.

Where a published value and a Perger value differ, both stay. Neither is marked wrong.

## What was not done

No redshift is preferred or averaged. Five original records retain the historical recurrence flag in the archived data. Three remain in the active recurrence view.
