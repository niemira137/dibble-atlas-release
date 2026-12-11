# Dibble Atlas roadmap

## Compare your own catalogue

**Proposed for a future version.** A researcher should be able to bring a catalogue into Dibble, see where its objects and measurements overlap with published work, and switch that catalogue on or off in the comparison. Each imported catalogue would have a label chosen by the researcher and sit alongside the frozen census as a separate dataset. The census, its source citations, and its published measurements would remain intact.

### First version to test

1. **Choose or drop a CSV.** Provide a small spreadsheet template with `object_id`, `ra_deg`, and `dec_deg` in ICRS decimal degrees. Allow optional columns for redshift, measurement method, uncertainty, and a source reference such as a DOI or bibcode. Preview the rows and report missing or invalid values before import.
2. **Review possible matches.** Show the atlas entries within a stated angular radius, their separations, and the measurements side by side. Keep the original IDs and record the researcher’s choice when more than one match is plausible. Leave unmatched rows available for inspection.
3. **Toggle the dataset.** Use a checkbox labelled with the dataset’s name to add or remove it from the comparison. Process the file locally in the browser so a researcher can try unpublished data offline. Show the dataset label beside its measurements and in any copied comparison notes.

Test the first version with one securely identified object, one ambiguous match, and one unmatched row. Verify that toggling the dataset restores the baseline comparison and that the frozen census is unchanged.

### Later options

Explore [IVOA VOTable import](https://www.ivoa.net/documents/VOTable/) for astronomy archives, direct spreadsheet files, and compatible catalogue links. Choose the next format based on the files researchers actually bring. Local CSV import is the smallest version that tests the workflow without requiring a server or a network connection.
