/* Additions on top of RC10. Does not fetch anything until Ask Grok is sent. */
(function () {
  const CC = "https://creativecommons.org/licenses/by/4.0/";
  const SOURCES = {
    akins2025: {
      name: "Akins et al. 2025",
      cite: "Akins, H. B., Casey, C. M., Lambrides, E., et al. 2025, ApJ, 991, 37",
      doi: "https://doi.org/10.3847/1538-4357/ade984",
      arxiv: "https://arxiv.org/abs/2406.10341",
      data: "https://content.cld.iop.org/journals/0004-637X/991/1/37/revision4/apjade984t1_mrt.txt",
      dataLabel: "ApJ Table 1 MRT (apjade984t1_mrt.txt)",
      changes: "Changes made: a subset of columns.",
      notice: "The article is published under CC BY 4.0, and the machine-readable table is supplied with that article."
    },
    kokorev2024: {
      name: "Kokorev et al. 2024",
      cite: "Kokorev, V., Caputi, K. I., Greene, J. E., et al. 2024, ApJ, 968, 38",
      doi: "https://doi.org/10.3847/1538-4357/ad4265",
      arxiv: "https://arxiv.org/abs/2401.09981",
      data: "https://doi.org/10.5281/zenodo.10820724",
      dataLabel: "Zenodo 10.5281/zenodo.10820724 v1.1 (lrd_phot-v1.1.zip)",
      changes: "Changes made: a subset of columns.",
      licence: "CC BY 4.0"
    },
    kocevski2025: {
      name: "Kocevski et al. 2025",
      cite: "Kocevski, D. D., Finkelstein, S. L., Barro, G., et al. 2025, ApJ, 986, 126",
      doi: "https://doi.org/10.3847/1538-4357/adbc7d",
      arxiv: "https://arxiv.org/abs/2404.03576",
      data: "https://content.cld.iop.org/journals/0004-637X/986/2/126/revision1/apjadbc7dt3_mrt.txt",
      dataLabel: "ApJ Table 3 MRT (apjadbc7dt3_mrt.txt)",
      changes: "Changes made: a subset of columns. This is the journal MRT, not the GitHub file.",
      notice: "The article is published under CC BY 4.0, and the machine-readable table is supplied with that article."
    },
    perger2025: {
      name: "Perger et al. 2025",
      cite: "Perger, K., Fogasy, J., Frey, S., & Gabányi, K. É. 2025, A&A, 693, L2",
      doi: "https://doi.org/10.1051/0004-6361/202452422",
      arxiv: "https://arxiv.org/abs/2411.19518",
      data: "https://doi.org/10.26093/cds/vizier.36939002",
      dataLabel: "VizieR J/A+A/693/L2",
      changes: "Changes made: compiled redshifts kept with the Ref bibcode.",
      notice: "Article: CC BY 4.0. Compiled table: VizieR J/A+A/693/L2, used under the <a href='https://cds.unistra.fr/legals/' target='_blank' rel='noopener noreferrer'>CDS terms of use</a>."
    },
    "published:2023A&A...677A.145U": { name: "Published: Übler et al. 2023", cite: "Übler et al. 2023, A&A, 677, A145", bib: "2023A&A...677A.145U", transcribed: true, n: 1 },
    "published:2023ApJ...957L...7K": { name: "Published: Kokorev et al. 2023", cite: "Kokorev et al. 2023, ApJL, 957, L7", bib: "2023ApJ...957L...7K", transcribed: true, n: 1 },
    "published:2023arXiv230607320L": { name: "Published: Labbé et al. 2025", cite: "Labbé et al. 2025, ApJ, 978, 92. DOI 10.3847/1538-4357/ad3551. Cited in Perger et al. as arXiv:2306.07320 (2023arXiv230607320L); published as 2025ApJ...978...92L.", bib: "2025ApJ...978...92L", ads: "https://ui.adsabs.harvard.edu/abs/2025ApJ...978...92L/abstract", transcribed: true, n: 32 },
    "published:2023ApJ...959...39H": { name: "Published: Harikane et al. 2023", cite: "Harikane et al. 2023, ApJ, 959, 39", bib: "2023ApJ...959...39H", transcribed: true, n: 7 },
    "published:2023ApJS..269...33N": { name: "Published: Nakajima et al. 2023", cite: "Nakajima et al. 2023, ApJS, 269, 33", bib: "2023ApJS..269...33N", transcribed: true, n: 7, cc: true },
    "published:2024ApJ...969L..13W": { name: "Published: Wang et al. 2024", cite: "Wang et al. 2024, ApJL, 969, L13", bib: "2024ApJ...969L..13W", transcribed: true, n: 4 },
    "published:2024ApJ...963..128B": { name: "Published: Barro et al. 2024", cite: "Barro et al. 2024, ApJ, 963, 128", bib: "2024ApJ...963..128B", transcribed: true, n: 5 },
    "published:2023arXiv230801230M": { name: "Published: Maiolino et al. 2024", cite: "Maiolino et al. 2024, A&A, 691, A145. DOI 10.1051/0004-6361/202347640. Cited in Perger et al. as arXiv:2308.01230 (2023arXiv230801230M); published as 2024A&A...691A.145M.", bib: "2024A&A...691A.145M", ads: "https://ui.adsabs.harvard.edu/abs/2024A&A...691A.145M/abstract", transcribed: true, n: 6, cc: true },
    "published:2023arXiv231203065K": { name: "Published: Killi et al. 2024", cite: "Killi et al. 2024, A&A, 691, A52. DOI 10.1051/0004-6361/202348857. Published redshift 4.5319 ± 0.0001. Cited in Perger et al. as arXiv:2312.03065 (2023arXiv231203065K); published as 2024A&A...691A..52K.", bib: "2024A&A...691A..52K", ads: "https://ui.adsabs.harvard.edu/abs/2024A&A...691A..52K/abstract", transcribed: true, n: 1, cc: true },
    "published:2024ApJ...963..129M": { name: "Published: Matthee et al. 2024", cite: "Matthee et al. 2024, ApJ, 963, 129", bib: "2024ApJ...963..129M", transcribed: true, n: 19 },
    "published:2024ApJ...964...39G": { name: "Published: Greene et al. 2024", cite: "Greene et al. 2024, ApJ, 964, 39", bib: "2024ApJ...964...39G", transcribed: true, n: 12 },
    "published:2024ApJ...968....4P": { name: "Published: Perez-Gonzalez et al. 2024", cite: "Perez-Gonzalez et al. 2024, ApJ, 968, 4", bib: "2024ApJ...968....4P", transcribed: true, n: 21 },
    "published:2024ApJ...968...34W": { name: "Published: Williams et al. 2024", cite: "Williams et al. 2024, ApJ, 968, 34", bib: "2024ApJ...968...34W", transcribed: true, n: 10 },
    "published:2024Natur.628...57F": { name: "Furtak et al. 2024, Nature", cite: "Furtak et al. 2024, Nature, 628, 57. Published as 2024Natur.628...57F.", bib: "2024Natur.628...57F", ads: "https://ui.adsabs.harvard.edu/abs/2024Natur.628...57F/abstract", transcribed: true, n: 0, customLicence: "Cited. For Abell2744-QSO1, sources/upstream/upstream_final.csv contains 7.0451 ± 0.0005, and the Atlas does not incorporate that value as a measurement." },
    "published:2023Natur.616..266L": { name: "Labbé et al. 2023, Nature", cite: "Labbé et al. 2023, Nature, 616, 266. DOI 10.1038/s41586-023-05786-2. Preprint arXiv:2207.12446; published as 2023Natur.616..266L. No redshift was entered for these 13 rows.", bib: "2023Natur.616..266L", ads: "https://ui.adsabs.harvard.edu/abs/2023Natur.616..266L/abstract", transcribed: true, n: 0, blank: true }
  };
  window.DIBBLE_SOURCES = SOURCES;

  const PROVIDERS = {
    grok: {
      id: "grok",
      label: "Grok (xAI)",
      endpoint: "https://api.x.ai/v1/responses",
      model: "grok-4.7",
      async ask(key, model, system, userText) {
        const res = await fetch(this.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
          body: JSON.stringify({
            model: model,
            store: false,
            input: [
              { role: "system", content: system },
              { role: "user", content: userText }
            ]
          })
        });
        if (!res.ok) throw new Error("Grok HTTP " + res.status);
        const data = await res.json();
        if (data.output_text) return data.output_text;
        const chunks = [];
        (data.output || []).forEach((item) => {
          (item.content || []).forEach((part) => { if (part.text) chunks.push(part.text); });
        });
        return chunks.join("\n") || "(empty response)";
      }
    }
  };
  window.DIBBLE_AI_PROVIDERS = PROVIDERS;

  function linkLines(sourceId) {
    const s = SOURCES[sourceId];
    if (!s || s.transcribed) return "";
    return "\nCatalogue: " + s.name + "\nPaper: " + s.doi + (s.arxiv ? "\narXiv: " + s.arxiv : "") + "\nData: " + s.data;
  }

  function installHover() {
    if (!window.dibbleRiverTip || window.dibbleRiverTip._linked) return;
    const orig = window.dibbleRiverTip;
    function wrapped(m, obj) {
      return orig(m, obj) + linkLines(m && m.source);
    }
    wrapped._linked = true;
    window.dibbleRiverTip = wrapped;
  }

  function sourceCard(ids) {
    const seen = [];
    ids.forEach((id) => { if (id && seen.indexOf(id) < 0 && SOURCES[id]) seen.push(id); });
    if (!seen.length) return "";
    return '<div class="obj-card" id="sourceLinks"><h3>Catalogue links</h3><div class="val">' + seen.map((id) => {
      const s = SOURCES[id];
      if (s.transcribed) {
        const ads = s.ads ? '<br><a href="' + s.ads + '" target="_blank" rel="noopener noreferrer">ADS</a>' : "";
        return "<p><strong>" + s.name + "</strong><br>" + s.cite + "<br>Bibcode " + s.bib + ads + "</p>";
      }
      return "<p><strong>" + s.name + "</strong><br>" + s.cite + "<br>" +
        '<a href="' + s.doi + '" target="_blank" rel="noopener noreferrer">Paper DOI</a>' +
        (s.arxiv ? ' · <a href="' + s.arxiv + '" target="_blank" rel="noopener noreferrer">arXiv</a>' : "") +
        ' · <a href="' + s.data + '" target="_blank" rel="noopener noreferrer">' + s.dataLabel + "</a></p>";
    }).join("") + "</div></div>";
  }

  function installLanding() {
    if (!window.dibbleRenderObjectLanding || window.dibbleRenderObjectLanding._linked) return;
    const orig = window.dibbleRenderObjectLanding;
    function wrapped(o) {
      const result = orig(o);
      const grid = document.querySelector("#objectLanding .obj-grid");
      if (grid && o && !document.getElementById("sourceLinks")) {
        const ids = String(o.sources || "").split("|");
        (o.measurements || []).forEach((m) => ids.push(m.source));
        grid.insertAdjacentHTML("beforeend", sourceCard(ids));
      }
      return result;
    }
    wrapped._linked = true;
    window.dibbleRenderObjectLanding = wrapped;
  }

  function leadObject788646() {
    return OBJECTS.find((row) => (row.native_identities || []).some((n) => n.native_id === "788646") || String(row.human_label || "").indexOf("788646") >= 0);
  }

  function open788646Evidence() {
    const o = leadObject788646();
    if (!o) return;
    document.body.classList.remove("dibble-on-home");
    STATE.selectedId = o.id;
    STATE.focusObject = true;
    STATE.section = "redshift";
    STATE.view = "river";
    STATE.mode = "lab";
    if (typeof pushHistory === "function") pushHistory("river", "Measurements · River");
    if (typeof sync === "function") sync();
    if (window.dibbleFocusRiver) window.dibbleFocusRiver(o);
  }

  function open788646Card() {
    const o = leadObject788646();
    if (!o) return;
    if (window.dibbleRenderObjectLanding) window.dibbleRenderObjectLanding(o);
  }

  function lead788646Html() {
    const o = leadObject788646();
    if (!o) return "";
    return '<section id="homeLead788646" style="margin:0 0 14px;padding:14px 16px;border:1px solid #d6d3d1;border-left:4px solid #0f766e;border-radius:12px;background:#fff">' +
      '<p style="margin:0 0 8px;font-size:15px;font-weight:500;line-height:1.45;color:#1c1917">Look up an object, compare the redshifts papers reported, and check where each value came from.</p>' +
      '<h2 style="margin:0 0 6px;font-size:18px">COSMOS-Web 788646</h2>' +
      '<p style="margin:0 0 10px;line-height:1.45">Akins et al. 2025 (ApJ Table 1) reports galaxy median 5.75 and quasar median 7.86; Perger et al. 2025 compiles 8.51 (matching the quasar-fit 84th percentile). Recorded census disagreement flag: unset.</p>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
      '<button type="button" class="action primary" id="btnOpen788646Evidence">Open 788646 evidence</button>' +
      '<button type="button" class="action" id="btnOpen788646Card">Open 788646 card</button>' +
      "</div></section>";
  }

  function featuredObject() {
    return OBJECTS.find((row) => (row.native_identities || []).some((n) => n.native_id === "GS_3073") || String(row.human_label || "").indexOf("GS_3073") >= 0);
  }

  function openFeatured() {
    const o = featuredObject();
    if (!o) return;
    if (window.dibbleRenderObjectLanding) window.dibbleRenderObjectLanding(o);
    else {
      if (typeof selectObject === "function") selectObject(o.id);
      STATE.selectedId = o.id;
      STATE.view = "object";
      STATE.mode = "workbench";
      if (typeof sync === "function") sync();
    }
  }

  function featuredHtml() {
    const o = featuredObject();
    if (!o) return "";
    const rows = MEAS.filter((m) => m.object_id === o.id);
    const published = rows.find((m) => String(m.source).indexOf("published:") === 0);
    const perger = rows.find((m) => m.source === "perger2025");
    const paper = published ? (published.display || "Published: Übler et al. 2023") : "Übler et al. 2023, A&A, 677, A145";
    const bits = ["GS_3073. " + paper + "."];
    if (published) bits.push("Published spectroscopic redshift " + (published.z_text || published.z) + ".");
    if (perger) bits.push("Perger lists " + perger.z + " (" + perger.label + "). The two listings cite the same paper. Independent confirmation is unverified.");
    return '<section id="featuredObject" style="margin:0 0 16px;padding:12px 14px;border:1px solid #e7e5e4;border-left:3px solid #0f766e;border-radius:12px;background:#fff">' +
      '<h2 style="margin:0 0 6px;font-size:18px">GS_3073</h2>' +
      '<p style="margin:0 0 8px;line-height:1.45">' + bits.join(" ") + "</p>" +
      '<button type="button" class="action" id="btnOpenFeatured">Open</button>' +
      "</section>";
  }

  function installHome() {
    if (!window.dibbleCanonicalRenderHome || window.dibbleCanonicalRenderHome._featured) return;
    const orig = window.dibbleCanonicalRenderHome;
    function wrapped() {
      const result = orig.apply(this, arguments);
      const launcher = document.querySelector("#v-home .home-launcher");
      const hero = document.querySelector(".launcher-hero");
      if (launcher && !document.getElementById("homeLead788646")) launcher.insertAdjacentHTML("afterbegin", lead788646Html());
      if (hero && !document.getElementById("featuredObject")) hero.insertAdjacentHTML("afterend", featuredHtml());
      const btnEv = document.getElementById("btnOpen788646Evidence");
      if (btnEv) btnEv.onclick = open788646Evidence;
      const btnCard = document.getElementById("btnOpen788646Card");
      if (btnCard) btnCard.onclick = open788646Card;
      const btn = document.getElementById("btnOpenFeatured");
      if (btn) btn.onclick = openFeatured;
      if (window.dibbleAfterView) window.dibbleAfterView();
      document.querySelectorAll(".home-launcher .door").forEach((door) => {
        const title = (door.querySelector(".door-title") || {}).textContent || "";
        const num = door.querySelector(".door-num");
        if (!num || num.textContent.trim() !== "—") return;
        if (title === "Postage stamp" || title === "Field portraits") num.textContent = String(fieldCount());
        if (title === "z-span tension") num.textContent = String(spanCount());
      });
      return result;
    }
    wrapped._featured = true;
    window.dibbleCanonicalRenderHome = wrapped;
    window.renderHome = wrapped;
  }

  function fieldCount() {
    const fields = {};
    OBJECTS.forEach((o) => {
      if (o.field_group && o.field_group !== "Literature compilation only") fields[o.field_group] = 1;
    });
    return Object.keys(fields).length;
  }
  function spanCount() {
    return OBJECTS.filter((o) => Number(o.z_span) > 0).length;
  }

  function creditsHtml() {
    const catalogue = [];
    const published = [];
    Object.keys(SOURCES).forEach((id) => {
      const s = SOURCES[id];
      let block;
      if (s.transcribed) {
        const licence = s.customLicence
          ? s.customLicence
          : (s.blank
            ? "Cited. No redshift was entered: the upstream published_value is blank, and nothing was filled in from anywhere else."
            : (s.cc
              ? 'Value transcribed from the published article, cited. The article is <a href="' + CC + '" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>.'
              : "Value transcribed from the published article, cited. Licence not confirmed here."));
        const ads = s.ads ? ' · <a href="' + s.ads + '" target="_blank" rel="noopener noreferrer">ADS</a>' : "";
        block = "<h2>" + s.name + "</h2><p>" + s.cite + "</p><p>Bibcode " + s.bib + ads + ". Redshifts entered: " + s.n + ".</p><p>" + licence + "</p>";
        published.push(block);
      } else {
        block = "<h2>" + s.name + "</h2><p>" + s.cite + "</p><p>" +
          '<a href="' + s.doi + '" target="_blank" rel="noopener noreferrer">Journal DOI</a> · ' +
          '<a href="' + s.arxiv + '" target="_blank" rel="noopener noreferrer">arXiv</a> · ' +
          '<a href="' + s.data + '" target="_blank" rel="noopener noreferrer">' + s.dataLabel + "</a></p>" +
          "<p>" + (s.notice
            ? s.notice.replace("CC BY 4.0", '<a href="' + CC + '" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>')
            : ('Licence: <a href="' + CC + '" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>.')) + "</p>" +
          "<p>" + s.changes + " Not endorsed by the authors.</p>";
        catalogue.push(block);
      }
    });
    return '<div class="view-body credits-page" style="overflow:auto;padding:16px 22px;max-width:none;width:100%;box-sizing:border-box"><h1>Credits</h1>' +
      "<p>Dibble points. The original source provides. The researcher verifies. Dibble’s own code is released under the MIT licence (see LICENSE). The catalogues and published values keep their own licences (e.g. CC BY 4.0) as listed. Article terms alone do not establish dataset redistribution rights. Dataset and transcription permissions remain under review. The longer note is <a href=\"docs/DATA-SOURCES.md\">docs/DATA-SOURCES.md</a>.</p>" +
      "<p>For 420 objects where Perger cites Akins et al. (arXiv:2406.10341, since published as Akins et al. 2025, ApJ, 991, 37), the Perger zphot corresponds to the 84th percentile of Akins's quasar-fit redshift (B_zQSO / z_qso_u68), to two decimals.</p>" +
      '<div class="credits-columns"><div>' + catalogue.join("") + '</div><div>' + published.join("") + "</div></div></div>";
  }

  function showCredits() {
    const canvas = document.getElementById("canvas");
    if (!canvas) return;
    let host = document.getElementById("v-credits");
    if (!host) {
      host = document.createElement("div");
      host.id = "v-credits";
      canvas.appendChild(host);
    }
    host.innerHTML = creditsHtml();
    document.querySelectorAll(".canvas > div").forEach((d) => d.classList.remove("active"));
    host.classList.add("active");
    STATE.view = "credits";
  }

  function installCredits() {
    if (document.getElementById("btnCredits")) return;
    const about = document.getElementById("btnAbout");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "iconbtn";
    btn.id = "btnCredits";
    btn.textContent = "Credits";
    btn.title = "Catalogue credits and licences";
    btn.onclick = showCredits;
    if (about && about.parentElement) about.parentElement.insertBefore(btn, about.nextSibling);
  }

  function installGrok() {
    const provider = document.getElementById("aiProvider");
    const model = document.getElementById("aiModel");
    const head = document.querySelector("#aiPanel h3");
    const warn = document.querySelector("#aiPanel .ai-warn");
    const send = document.getElementById("aiSend");
    if (!provider || !send || send.dataset.grokWired) return;
    provider.innerHTML = '<option value="grok">Grok (xAI)</option>';
    const input = document.createElement("input");
    input.id = "aiModel";
    input.value = PROVIDERS.grok.model;
    input.setAttribute("aria-label", "Grok model id");
    input.style.flex = "1";
    if (model) model.replaceWith(input);
    if (head) head.innerHTML = 'Ask Grok <span style="font-weight:400;color:var(--dim);font-size:11px">This is the one feature that goes online.</span>';
    const intro = document.querySelector("#aiBody .ai-msg");
    if (intro) intro.textContent = "Ask Grok is optional. Nothing is sent until you press Send. Paste your own xAI key in AI Settings.";
    const disclosure = document.createElement("div");
    disclosure.className = "ai-ctx";
    disclosure.id = "aiDisclosure";
    disclosure.textContent = "Send gives xAI your API key for authentication, your prompt and the current view. The selected object label is included only if you opt in.";
    document.getElementById("aiCtx").after(disclosure);
    if (warn) warn.textContent = "Send uses https://api.x.ai/v1/responses with store:false. Remember saves your key in localStorage on Send. Untick to remove the saved copy immediately. Forget key also clears the box.";
    const keyEl = document.getElementById("aiKey");
    const remember = document.getElementById("aiRemember");
    const storageKey = "dibble_grok_key";
    const status = document.createElement("div");
    status.setAttribute("role", "status");
    remember.closest(".row").after(status);
    function persist(key) {
      try {
        if (key) localStorage.setItem(storageKey, key);
        else localStorage.removeItem(storageKey);
        status.textContent = "";
      } catch (e) {
        remember.checked = false;
        status.textContent = key
          ? "Cannot save the key. Check browser storage for any earlier copy."
          : "Cannot confirm key removal. Clear site storage in the browser.";
      }
    }
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) { keyEl.value = saved; remember.checked = true; }
    } catch (e) {
      status.textContent = "Cannot read saved keys in this browser.";
    }
    remember.addEventListener("change", () => {
      if (!remember.checked) persist("");
    });
    window.addEventListener("storage", (event) => {
      if ((event.key === storageKey || event.key === null) && !event.newValue) remember.checked = false;
    });
    const forget = document.getElementById("aiForget");
    if (forget) forget.onclick = () => {
      remember.checked = false;
      keyEl.value = "";
      persist("");
    };
    const fresh = send.cloneNode(true);
    fresh.dataset.grokWired = "1";
    send.replaceWith(fresh);
    fresh.addEventListener("click", async () => {
      const key = document.getElementById("aiKey").value.trim();
      const modelId = document.getElementById("aiModel").value.trim() || PROVIDERS.grok.model;
      const text = document.getElementById("aiInput").value.trim();
      if (!text) return;
      persist(remember.checked ? key : "");
      document.getElementById("aiInput").value = "";
      const body = document.getElementById("aiBody");
      const user = document.createElement("div");
      user.className = "ai-msg user";
      user.textContent = text;
      body.appendChild(user);
      if (!key) {
        const bot = document.createElement("div");
        bot.className = "ai-msg bot";
        bot.textContent = "Paste your own xAI key. Nothing has been sent.";
        body.appendChild(bot);
        return;
      }
      const inclEl = document.getElementById("aiInclObj");
      const includeObj = inclEl ? !!inclEl.checked : false;
      const o = includeObj ? OBJECTS.find((row) => row.id === STATE.selectedId) : null;
      const context = "View: " + STATE.view + (o ? "\nSelected: " + objectDisplayLabel(o) : "") +
        "\nDo not choose a preferred redshift. This reply is AI commentary, not a catalogue value.";
      try {
        const answer = await PROVIDERS.grok.ask(key, modelId, "You are a guide for Dibble Atlas. Do not invent redshifts or declare a preferred redshift.", context + "\n\n" + text);
        const bot = document.createElement("div");
        bot.className = "ai-msg bot";
        bot.textContent = "AI commentary, not a catalogue value.\n" + answer;
        body.appendChild(bot);
      } catch (err) {
        const bot = document.createElement("div");
        bot.className = "ai-msg bot";
        bot.textContent = "Grok request failed: " + err.message + " Dibble itself is unchanged.";
        body.appendChild(bot);
      }
    });
  }

  const style = document.createElement("style");
  style.textContent = "body.v07 .topbar{flex-wrap:wrap}body.v07 .topbar .brand{flex-direction:column;align-items:flex-start;gap:0;line-height:1.15;flex:0 0 auto}body.v07 .topbar .brand span{display:block;margin-left:0;font-size:10px;line-height:1.1}body.v07 .topbar #auditPill,body.v07 .topbar #auditPill.pill{margin-left:10px;align-self:center;white-space:normal;flex:0 1 24rem;min-width:14rem;max-width:26rem;line-height:1.25;font-size:11px;padding:2px 8px}body.v07 .topbar .mode-tabs{flex:0 1 auto;flex-wrap:wrap;margin-left:auto}body.v07 .topbar .view-controls{flex:1 1 320px;min-width:0;flex-wrap:wrap}#canvas>div.active{display:flex !important;flex-direction:column;min-height:0;overflow:auto !important}#canvas>div.active>:not(.view-body){flex-shrink:0}#canvas>div.active>.view-body{flex:1 1 auto;min-height:0;overflow:auto !important;height:auto}#canvas>div.active>.view-body>:not(.plot-host):not(.plot-table-split){flex-shrink:0}#canvas>div.active>.view-body>.plot-host{min-height:220px}.app.fullplot #canvas>div.active,.app.fullplot #canvas>div.active>.view-body{overflow:hidden !important}.plot-table-split{min-height:0;overflow:hidden;flex-shrink:0}.plot-table-split .plot-host{min-height:0 !important}.plot-table-split .plot-host .js-plotly-plot,.plot-table-split .plot-host .plotly{min-height:0 !important}.plot-table-split .table-pane{max-height:none !important}.dibble-collapse-toggle{margin:4px 0;font-size:12px}.chart-key{font-size:12px;color:#8b9bb8;padding:2px 8px 8px;line-height:1.35}.cite-preprint{color:#8b9bb8;font-size:11px}.credits-page{max-width:none !important;width:100%}.credits-columns{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4px 36px;align-items:start}@media (max-width:800px){.credits-columns{grid-template-columns:1fr}}.table-row-open{background:none;border:0;padding:1px 2px;margin:0;color:inherit;font:inherit;text-align:left;cursor:pointer;text-decoration:underline;text-decoration-color:rgba(15,118,110,0.45);text-underline-offset:2px}.table-row-open:hover{color:#0f766e}.table-row-open:focus-visible{outline:2px solid #0f766e;outline-offset:2px;border-radius:3px}.scope-banner{font-size:11px;color:var(--muted);background:rgba(15,118,110,0.07);border:1px solid rgba(15,118,110,0.22);border-radius:6px;padding:3px 8px;margin:2px 0;line-height:1.25}";
  document.head.appendChild(style);

  const COLLAPSE_KEY = "dibble_collapse_v1";
  function collapseMap() {
    try { return JSON.parse(localStorage.getItem(COLLAPSE_KEY) || "{}"); } catch (e) { return {}; }
  }
  function collapseOpen(id) {
    const saved = collapseMap();
    if (Object.prototype.hasOwnProperty.call(saved, id)) return !!saved[id];
    if (id === "v-akins" || id === "v-pairs" || id === "v-river") return false;
    return id !== "home-hero";
  }
  function saveCollapse(id, open) {
    const saved = collapseMap();
    saved[id] = open;
    localStorage.setItem(COLLAPSE_KEY, JSON.stringify(saved));
  }
  function wrapCollapse(nodes, id) {
    if (!nodes.length || nodes[0].closest(".dibble-collapse")) return;
    const parent = nodes[0].parentNode;
    const box = document.createElement("div");
    box.className = "dibble-collapse";
    box.dataset.collapse = id;
    const open = collapseOpen(id);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dibble-collapse-toggle";
    btn.textContent = open ? "Hide notes" : "Show notes";
    const body = document.createElement("div");
    body.className = "dibble-collapse-body";
    body.hidden = !open;
    parent.insertBefore(box, nodes[0]);
    box.appendChild(btn);
    box.appendChild(body);
    nodes.forEach((node) => body.appendChild(node));
    btn.onclick = () => {
      const now = body.hidden;
      body.hidden = !now;
      btn.textContent = now ? "Hide notes" : "Show notes";
      saveCollapse(id, now);
      requestAnimationFrame(() => applyTableHeights());
    };
  }
  function tuckNotices(root) {
    root.querySelectorAll("[data-ra-wrap], .lesson-banner, .agreement-principle").forEach((node) => {
      const header = node.closest(".view-header");
      const body = header && header.querySelector(".explain-body");
      if (body && !body.contains(node)) body.appendChild(node);
    });
  }
  function collapseView(view) {
    if (!view || view.querySelector(".dibble-collapse")) return;
    const id = view.id || "view";
    const roots = view.querySelector(".view-body") ? [view.querySelector(".view-body")] : [view];
    roots.forEach((body) => {
      const lead = [];
      for (const child of Array.from(body.children)) {
        if (child.classList.contains("dibble-collapse") || child.classList.contains("plot-host") || child.classList.contains("plot-table-split") || child.classList.contains("door-grid") || child.classList.contains("scope-banner") || child.id === "homeLead788646" || child.id === "featuredObject" || child.id === "fieldMapControls" || child.id === "disSub" || child.id === "linSub" || child.id === "mmSub" || child.tagName === "TABLE") break;
        if (child.querySelector && child.querySelector("#pairSelect, #zChips, #riverFacet, #fieldMapSelect")) break;
        lead.push(child);
      }
      if (lead.length) wrapCollapse(lead, id);
    });
  }
  function collapseHome() {
    const hero = document.querySelector("#v-home .launcher-hero");
    if (hero) wrapCollapse([hero], "home-hero");
  }
  function chartKey(host, text) {
    if (!host || host.parentElement.querySelector(".chart-key[data-for='" + host.id + "']")) return;
    const note = document.createElement("div");
    note.className = "chart-key";
    note.dataset.for = host.id;
    note.textContent = text;
    host.insertAdjacentElement("afterend", note);
  }
  function installLegends() {
    chartKey(document.getElementById("plotField"), "Colour: teal spectroscopic support, amber photometric primary, purple literature-only. Larger dot: spectroscopic support. Red outline: historical z flag or identity review.");
    chartKey(document.getElementById("plotPostage"), "Each amber dot is one object in this census.");
    chartKey(document.getElementById("plotTension"), "Grey bar: display span from the lowest to the highest retained redshift. Coincident entries share a dot. Hover for sources.");
    chartKey(document.getElementById("plot3d"), "Teal: reported spectroscopy. Disputed types retain their evidence-class colour. Amber: photometric primary. Purple: literature-only. Pale grey: other objects while one sightline is isolated. Amber line: the selected sightline.");
    chartKey(document.getElementById("plotIslands"), "Amber dot: one object. Blue diamond: a field centre.");
    const sky = document.getElementById("plotSky");
    if (sky && window.Plotly && sky.data && sky.data.length === 1 && typeof skyDisplayX === "function") {
      const data = typeof filtered === "function" ? filtered() : OBJECTS;
      const groups = { S: [], P: [], L: [] };
      data.forEach((o) => {
        const xx = skyDisplayX(o.ra);
        const yy = Number(o.dec);
        if (xx == null || !Number.isFinite(yy)) return;
        (groups[o.ev_code] || groups.L).push(o);
      });
      const names = { S: "Spectroscopic support", P: "Photometric primary", L: "Literature-only" };
      const traces = ["S", "P", "L"].map((ev) => ({
        type: "scatter",
        mode: "markers",
        name: names[ev],
        x: groups[ev].map((o) => skyDisplayX(o.ra)),
        y: groups[ev].map((o) => Number(o.dec)),
        customdata: groups[ev].map((o) => o.id),
        text: groups[ev].map((o) => (typeof skyHoverText === "function" ? skyHoverText(o) : objectDisplayLabel(o))),
        marker: { size: 6, color: EV_COLOR[ev], opacity: 0.85 },
        hovertemplate: "%{text}<extra></extra>"
      }));
      const layout = Object.assign({}, sky.layout || {}, { showlegend: true, legend: { font: { color: "#e8eef8" } } });
      Plotly.react(sky, traces, layout);
    }
    const islands = document.getElementById("plotIslands");
    if (islands && islands.data && window.Plotly) Plotly.relayout(islands, { showlegend: true, legend: { font: { color: "#e8eef8" } } });
  }
  function applyTableHeights() {
    document.querySelectorAll(".plot-table-split").forEach((split) => {
      const handle = split.querySelector(".split-h");
      const pane = split.querySelector(".table-pane");
      const host = split.querySelector(".plot-host");
      const view = split.closest(".canvas > div");
      if (!handle || !pane || !host || !view || !view.classList.contains("active")) return;
      const key = "dibble_table_h_" + (handle.dataset.split || split.id || "table");
      const saved = parseInt(localStorage.getItem(key) || "", 10);
      const top = split.getBoundingClientRect().top;
      const available = Math.max(240, Math.round(window.innerHeight - top - 6));
      const handleH = handle.offsetHeight || 14;
      let extra = 0;
      split.querySelectorAll(".chart-key").forEach((el) => { extra += el.offsetHeight; });
      const sixthRow = pane.querySelector("tbody tr:nth-child(6)");
      const sixthRowBottom = sixthRow
        ? sixthRow.getBoundingClientRect().bottom - pane.getBoundingClientRect().top + pane.scrollTop
        : 0;
      const sixRows = Math.max(156, Math.ceil(sixthRowBottom) + 2);
      const chartFloor = 300;
      const room = available - handleH - extra;
      let h;
      if (Number.isFinite(saved) && saved > 80) {
        h = Math.max(100, Math.min(saved, Math.max(100, room - 80)));
      } else if (room >= chartFloor + sixRows) {
        h = Math.max(sixRows, Math.min(220, room - chartFloor));
      } else {
        h = Math.max(100, Math.min(sixRows, room - 120));
      }
      const chartH = Math.max(80, room - h);
      split.style.height = available + "px";
      split.style.maxHeight = available + "px";
      split.style.flex = "0 0 " + available + "px";
      pane.style.height = h + "px";
      pane.style.maxHeight = "none";
      pane.style.flex = "0 0 " + h + "px";
      host.style.minHeight = "0px";
      host.style.height = chartH + "px";
      host.style.flex = "1 1 auto";
      split.style.setProperty("--table-h", h + "px");
      if (window.Plotly) {
        const gd = host.querySelector(".js-plotly-plot") || (host.classList.contains("js-plotly-plot") ? host : null);
        if (gd) { try { Plotly.Plots.resize(gd); } catch (e) {} }
      }
      if (!handle.dataset.persist) {
        handle.dataset.persist = "1";
        handle.addEventListener("pointerup", () => {
          const now = parseInt(pane.style.height, 10);
          if (now) localStorage.setItem(key, String(now));
        });
      }
    });
    document.querySelectorAll("#v-pairs .view-header").forEach((header) => {
      if (header.querySelector("#pairSelect")) {
        const extra = header.querySelector("[data-expand-plot]");
        if (extra) extra.remove();
      }
    });
  }
  function fitRiver() {
    const view = document.getElementById("v-river");
    const host = document.getElementById("plotRiver");
    if (!view || !view.classList.contains("active") || !host || !window.Plotly || !host.data) return;
    const room = Math.floor(view.getBoundingClientRect().bottom - host.getBoundingClientRect().top - 12);
    if (room < 220 || Math.abs(host.clientHeight - room) < 8) return;
    try { Plotly.relayout(host, { height: room }); } catch (e) {}
  }
  function afterView() {
    tuckNotices(document);
    document.querySelectorAll(".canvas > div").forEach(collapseView);
    collapseHome();
    installLegends();
    applyTableHeights();
    requestAnimationFrame(fitRiver);
  }
  function installLayout() {
    if (window.sync && !window.sync._layout) {
      const orig = window.sync;
      function wrapped() {
        const result = orig.apply(this, arguments);
        afterView();
        return result;
      }
      wrapped._layout = true;
      window.sync = wrapped;
    }
    window.dibbleAfterView = afterView;
    window.addEventListener("resize", () => { applyTableHeights(); fitRiver(); });
    afterView();
  }

  function boot() {
    installHover();
    installLanding();
    installHome();
    installCredits();
    installGrok();
    installLayout();
    if (STATE && STATE.view === "home" && window.dibbleCanonicalRenderHome) window.dibbleCanonicalRenderHome();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
