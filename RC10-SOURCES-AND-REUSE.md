# Frozen RC10 input

The application to open is `index.html`. Source files and licences are in [docs/DATA-SOURCES.md](docs/DATA-SOURCES.md).

The worked comparisons below were made against the upstream tables while checking the build. They are not a second catalogue.

- **788646** (Akins and Perger). Table 1 galaxy median 5.75 (16th 5.34, 84th 6.24), quasar median 7.86 (16th 6.92, 84th 8.51). The build stores the printed Table 1 medians 5.75 and 7.86. Perger’s zphot is 8.51, which matches the quasar 84th percentile and neither median, so the River draws an open square. Both native IDs are 788646. Perger’s Ref is `2024arXiv240610341A`.
- **62716** (Kokorev and Perger). Zenodo z_phot is 5.3867349625, with 16th–84th percentiles 5.3428034782–5.4459071159. The build stores 5.38673. Perger’s zphot is 5.39. Because rounding the primary value half-up to the two decimals stored for this compilation value matches 5.39, the River draws an open diamond.
