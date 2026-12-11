# How the census is read

Dibble points. The original source provides. The researcher verifies.

## What is kept

Each redshift is one row. The row carries the catalogue that printed it, that catalogue’s native identifier, and the bibliographic record of the paper that asserted the number. An object’s single bibcode is not copied onto every redshift.

Perger et al. 2025 is a compilation. A Perger row cites Perger as the asserting paper and keeps the Ref bibcode Perger recorded as the underlying reference. For COSMOS-Web 788646 that underlying reference is `2024arXiv240610341A` (Akins et al.), while the number 8.51 is cited to Perger et al. 2025, A&A, 693, L2.

Native identifiers are stored verbatim. Uncertain identity links keep the status recorded in the RC10 freeze (`accepted_merge`, `review_unresolved`, or `unlinked`). The five objects marked `independent_recurrence` keep that recorded label. Three of them also have an identity review, and the dossier says so. The label is not a new decision that the redshifts belong to one object.

No preferred redshift is stored. Nothing is averaged.

## Two different disagreement marks

The **display span** is the highest retained redshift minus the lowest. The Table, Compare and River include the 126 transcribed values in addition to the catalogue measurements. In the frozen catalogue-only population, 378 objects have spans of at least 0.5. With transcribed values included, 380 do. This threshold is descriptive and uses a raw difference in redshift.

**The RC10 census flag** is preserved as recorded and is set for 268 objects. In the catalogue-only population, 110 objects have a span of at least 0.5 and an unset flag. With transcribed values included, 112 do. COSMOS-Web 788646 has a span of 2.76 and its flag is unset. The original rule for setting the flag could not be recovered from the shipped measurements.

## Listing is not copying

A compilation row means the object was listed again. It is marked the same as a primary best-fit when the primary’s stored value, rounded half-up to the number of decimals the compilation prints, equals the compilation value. That is true for 363 of the 747 paired objects (164 exact + 199 rounded). The other 384 differ at that precision. An exact-token comparison on the current values gives 164 same and 583 differ.

The River draws an open diamond when a compilation value matches a primary best-fit value on the same object at the compilation’s published precision (rounding the primary value half-up to the compilation’s printed decimal places), an open square when it differs from those primary best-fit values at that precision, and an open triangle when there is no paired primary value. A hover note is added when a compilation value equals an Akins Table 1 percentile bound rather than a median; a percentile match is not a diamond marker. For 788646, Perger’s 8.51 equals the published quasar-fit 84th percentile (8.51), not the galaxy median 5.75 and not the quasar median 7.86, so the River draws an open square.

## What the check does

On startup the page recounts embedded objects (1,207), claims (1,954), catalogue redshifts (2,439), published-paper values (126), fields (6), evidence classes (S 39, P 996, L 172), recorded flags (268 z-disagreement, 350 identity review, 5 independent recurrence), and preferred redshifts (0) against expected totals written in the HTML. The badge checks those counts and recorded flags only; passing counts do not show that a redshift is astronomically correct.
