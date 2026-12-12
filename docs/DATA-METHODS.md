# How the census is read

Dibble points. The original source provides. The researcher verifies.

## What is kept

Each redshift is one row. The row carries the catalogue that printed it, that catalogue’s native identifier, and the bibliographic record of the paper that asserted the number. An object’s single bibcode is not copied onto every redshift.

Perger et al. 2025 is a compilation. A Perger row cites Perger as the asserting paper and retains the general Ref bibcode separately from any conflicting measurement note in the transcription file. For COSMOS-Web 788646 that underlying reference is `2024arXiv240610341A` (Akins et al.), while the number 8.51 is cited to Perger et al. 2025, A&A, 693, L2.

The embedded RC10 snapshot keeps the original identifiers, catalogue columns and historical links. The application builds a separate working set before indexing the data. Five RC10 records carry the recurrence flag. Three remain in the active set, one of which also carries an identity review. These flags cannot establish observational independence.

## RC10.2 verification rules

The coordinates below compare [Wang et al. (2024), Table 1](https://doi.org/10.3847/2041-8213/ad55f7) with the positions used for the [RC10 entries](../sources/upstream/upstream_final.csv). Coordinates are RA and Dec in degrees. The offsets are great-circle distances.

| RUBIES-EGS | Wang position | Former RC10 group | RC10 position | Offset |
|---|---|---|---|---|
| 49140 | 214.892248, +52.877410 | CEERS 13318 | 214.795367, +52.788848 | 382.16 arcsec |
| 55604 | 214.983026, +52.956001 | CEERS 13135 | 214.886801, +52.855376 | 418.18 arcsec |

The published positions conflict with the two groupings. The origin of that discrepancy remains open. Both Kocevski entries retain their own redshift and identifier. For each group, Dibble sets aside the two Perger entries and one Wang transcription. This avoids assuming that either compilation value belongs to the Kocevski source. Find the RUBIES number to inspect the evidence. Neither group contributes to disagreement or recurrence counts. No replacement association has been assigned. Stable record IDs still open the Kocevski records in saved sets.

For the 13 Perger entries in the zspec column citing [Labbé et al. (2023)](https://doi.org/10.1038/s41586-023-05786-2), the cited sample reports photometric estimates. The measurement type remains disputed. The original column, value and reference stay visible. Four additional zspec entries lack sufficient method or source confirmation (121710, 143133, 15798 and nc5-9553). All 17 are excluded from spectroscopy selections. Separate paper spectra for 14924 and 28984 remain eligible. The 39 S-class records are unchanged. The 3D spectroscopy filter now returns 192 entries across 116 records. Neither selection is a count of independently confirmed spectra.

The general 3D view and redshift spans still include disputed values as reported. A filter based on the measurement method excludes them from spectroscopy. The working set has 1,207 records and 1,952 active claims. The remaining two claims can be inspected separately.

No preferred redshift is stored. Nothing is averaged.

## Measurement notes and identity

Thirty entries in the transcription file have a measurement note that points to a different reference from the catalogue row. The original fields remain available. Twelve have table support and two have figure support. Fifteen are unverified. One belongs to the excluded 49140 link. A matching published number does not establish an observation history. For UNCOVER 20466 the compiled 5.17 has support in Labbé Table 2 under ID 13556. The separate 8.5 listing retains its Kokorev reference.

The historical matching and rejection ledger is unavailable. The 350 review flags are preserved. Additional notices cover 62 separate same-ID listings and 184 cross-catalogue pairs within 0.30 arcsec in the supplied primary coordinates (318 records). Neither criterion proves identity. No links were added. Lensed images may correspond to one physical source.

## Reading the River and export

Kokorev z_phot is retained at RC10 precision. A detached interval joins z_phot16 to z_phot84 in each of 13 cases where the point lies outside those endpoints. The vertical separation of coincident markers has no physical meaning. Paper errors are reported as supplied. Missing limits convey no confidence level.

Each CSV row carries a value, reference, method review and summary of all active entries for that record. A working-set range selects records with at least one qualifying entry. All their entries remain visible in the export, before plot-specific filters. Tray and object exports use their own membership. Tray annotations stay local. Coordinates describe the registry record. A blank span_without_P84_matches means fewer than two entries remain. Read the note status alongside the upstream reference. Historical fields retain RC10 flags. The input commit identifies the base snapshot.

## Two different disagreement marks

The **display span** is the highest retained redshift minus the lowest. The Table, Compare and River use 2,435 active catalogue measurements and 124 active paper transcriptions. In the original RC10 snapshot, 378 records reached a catalogue-only span of 0.5 and 380 reached it with paper values. The corresponding active counts are 376 and 378. This descriptive threshold conveys no statistical significance.

**The RC10 census flag** is preserved as recorded and is set for 268 records, of which 266 remain eligible. In the catalogue-only population, 110 objects have a span of at least 0.5 and an unset flag. With transcribed values included, 112 do. COSMOS-Web 788646 has a span of 2.76 and its flag is unset. The original rule for setting the flag could not be recovered from the shipped measurements.

All 420 Akins-linked compilation numbers match the quasar-model 84th percentile to two decimals. Of these, 378 are grouped with Akins, and 42 remain separate. Omitting the 420 from the active span calculation leaves 142 records at or above 0.5. This tests sensitivity to the choice of statistic. It does not determine the compiler’s intent. For the two Akins fits alone, 127 of 434 pairs reach 0.5. Both fits use the same photometry.

## Listing is not copying

A compilation row means the object was listed again. It is marked the same as a primary central estimate when the primary’s stored value, rounded half-up to the number of decimals the compilation token contains, equals the compilation value. Of the 745 active paired records, 363 have a match (164 exact and 199 rounded). The other 382 differ at that precision. Under an exact-token test, 164 match and 581 differ.

The River draws an open diamond when a compilation value matches a primary central estimate on the same object at the compilation’s stored precision (rounding the primary value half-up to the compilation’s stored decimal places), an open square when it differs from those primary central estimates at that precision, and an open triangle when there is no paired primary value. A hover note is added when a compilation value equals an Akins Table 1 percentile bound rather than a median; a percentile match alone does not determine the marker. For 788646, Perger’s 8.51 equals the published quasar-fit 84th percentile (8.51), not the galaxy median 5.75 and not the quasar median 7.86, so the River draws an open square.

## What the check does

On startup the page recounts embedded objects (1,207), claims (1,954), catalogue redshifts (2,439), published-paper values (126), fields (6), evidence classes (S 39, P 996, L 172), recorded flags (268 z-disagreement, 350 identity review, 5 independent recurrence), and preferred redshifts (0) against expected totals written in the HTML. A second check counts the two excluded associations, 17 disputed or unverified entries, active measurements and flags. The badge checks counts and flags only. Passing counts do not show that a redshift is astronomically correct.
