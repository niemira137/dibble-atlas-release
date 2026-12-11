# Dependencies

The chart library is Plotly.js 2.35.2, embedded inline in `index.html`. A copy of the same upstream distribution bytes is kept at `assets/plotly-2.35.2.min.js` (SHA-256: `6d21266ce1bd7d9e5ab4e115989c70c20de0382fd973a8f26ab58619eba4d603`) for reference and licence compliance; nothing loads `assets/plotly-2.35.2.min.js` at runtime, and the page does not call a CDN.

The [Plotly licence](../assets/PLOTLY-LICENSE.txt) and the [third-party notices](../assets/plotly.min.js.LICENSE.txt) sit next to the file for licence compliance. The notice includes the 3-clause BSD text for d3-format 1.4.5, d3-time-format 2.2.3, and MapLibre GL JS 4.5.2 (including the Mapbox GL JS and glfx.js portions that licence carries), and the BSD text for ieee754.

Dibble’s own code is released under the MIT licence (see LICENSE). The catalogues and published values keep their own licences (e.g. CC BY 4.0) as listed. That is separate from the Plotly notices and from the catalogue licences in [DATA-SOURCES.md](DATA-SOURCES.md).
