// Offline check for the shipped RC10 app. Node 22+ and Chromium. No extra packages.
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { existsSync, mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join, resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const root = resolve(__dirname, '..');

async function until(fn, description) {
  for (let i = 0; i < 120; i++) {
    const result = await fn();
    if (result) return result;
    await sleep(100);
  }
  throw new Error('Timed out: ' + description);
}

async function main() {
  const browser = process.argv[2] || process.env.CHROMIUM_PATH || '/usr/bin/google-chrome';
  assert.ok(existsSync(browser), 'Pass the path to Chrome or Chromium.');
  assert.ok(existsSync(join(root, 'index.html')));
  const profile = mkdtempSync(join(tmpdir(), 'dibble-rc10-'));
  const child = spawn(browser, [
    '--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + profile,
    '--no-first-run', '--disable-gpu', '--disable-background-networking', 'about:blank',
  ], { stdio: 'ignore' });
  let launchError;
  child.on('error', error => { launchError = error; });
  let ws;
  try {
    const port = await until(() => {
      if (launchError) throw launchError;
      const info = join(profile, 'DevToolsActivePort');
      return existsSync(info) && readFileSync(info, 'utf8').split(/\r?\n/)[0];
    }, 'browser debugger');
    const targets = await (await fetch('http://127.0.0.1:' + port + '/json/list')).json();
    ws = new WebSocket(targets.find(x => x.type === 'page').webSocketDebuggerUrl);
    await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
    let nextID = 0;
    const pending = new Map(), exceptions = [], network = [];
    ws.onmessage = e => {
      const message = JSON.parse(e.data);
      if (message.id && pending.has(message.id)) {
        const [res, rej] = pending.get(message.id);
        pending.delete(message.id);
        message.error ? rej(new Error(message.error.message)) : res(message.result);
      }
      if (message.method === 'Runtime.exceptionThrown') exceptions.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text);
      if (message.method === 'Network.requestWillBeSent' && /^https?:/.test(message.params.request.url)) network.push(message.params.request.url);
    };
    const c = (method, params = {}) => new Promise((res, rej) => {
      const id = ++nextID;
      pending.set(id, [res, rej]);
      ws.send(JSON.stringify({ id, method, params }));
    });
    const js = async expression => {
      const result = await c('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
      return result.result.value;
    };
    await c('Runtime.enable');
    await c('Page.enable');
    await c('Network.enable');
    await c('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
    await c('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
    await c('Page.navigate', { url: pathToFileURL(join(root, 'index.html')).href });
    await until(() => js('typeof OBJECTS !== "undefined" && OBJECTS.length === 1207 && typeof MEAS !== "undefined" && MEAS.length === 2559 && RC10.measurements.length === 2565'), 'RC10 payload');
    await sleep(400);
    assert.match(await js('document.querySelector("#auditPill").textContent'), /^Data snapshot verified/);
    assert.match(await js('document.querySelector("#auditPill").textContent'), /2,439 catalogue redshifts \+ 126 published-paper values/);
    const rooms = [];
    const objectColumns = { table: 0, akins: 0, pairs: 0, disagree: 0, anchors: 0, lineage: 0, mismatch: 0, queue: 2 };
    const sections = await js("[...document.querySelectorAll('.nav-primary [data-section]')].map(b => b.getAttribute('data-section'))");
    assert.ok(sections.length >= 4);
    for (const section of sections) {
      const before = exceptions.length;
      await js(`document.querySelector('.nav-primary [data-section=${JSON.stringify(section)}]').click(); true`);
      await sleep(150);
      const tabs = await js("[...document.querySelectorAll('#viewTabs [data-id]')].map(b => b.getAttribute('data-id'))");
      assert.ok(tabs.length, 'section ' + section + ' has no tabs');
      for (const id of tabs) {
        const mark = exceptions.length;
        await js(`document.querySelector('#viewTabs [data-id=${JSON.stringify(id)}]').click(); true`);
        await sleep(160);
        const fresh = exceptions.slice(mark);
        assert.deepEqual(fresh, [], section + '/' + id + ' threw ' + fresh.join(' | '));
        if (Object.hasOwn(objectColumns, id)) {
          const labels = await js(`Array.from(document.querySelectorAll('#v-${id} table.data tr[data-id]'), row => ({
            shown: row.cells[${objectColumns[id]}].textContent.trim(),
            expected: objectDisplayLabelForId(row.dataset.id)
          }))`);
          assert.ok(labels.length, id + ' should show object rows');
          for (const label of labels) assert.equal(label.shown, label.expected, id + ' should show the shared object label');
        }
        rooms.push(section + '/' + id);
      }
      const sectionErrors = exceptions.slice(before);
      assert.deepEqual(sectionErrors, [], section + ' threw while opening');
    }
    assert.ok(rooms.includes('redshift/river'));
    assert.ok(rooms.includes('research/compare'));
    assert.ok(rooms.includes('explore/portraits'));
    assert.ok(rooms.includes('redshift/anchors'));
    assert.ok(rooms.includes('explore/table'));
    const naming = await js(`(() => {
      const fromSearch = ['COSMOS-Web 788646', '788646', 'akins: 788646'].map(q => dibbleFindObjects(q)[0]?.id);
      const ceers = dibbleFindObjects('CEERS 41913')[0];
      const primer = dibbleFindObjects('PRIMER-COS 27851')[0];
      return { fromSearch, ceers: objectDisplayLabel(ceers), ceersSource: objectCatalogueSources(ceers),
        nativePrimer: primer.native_identities[0].native_id, primerTitle: objectDisplayLabel(primer) };
    })()`);
    assert.deepEqual(naming, {
      fromSearch: Array(3).fill('obj_001e3b2fca75cc'), ceers: 'CEERS 41913', ceersSource: 'Kokorev et al. 2024',
      nativePrimer: 'PRIMER-COS 27851', primerTitle: 'PRIMER-COS 27851'
    });
    await js(`(() => {
      const o = OBJECTS.find(x => (x.human_label || '').includes('788646'));
      STATE.selectedId = o.id;
      STATE.compareA = o.id;
      STATE.compareB = OBJECTS.find(x => x.id !== o.id).id;
      if (window.dibbleRenderObjectLanding) window.dibbleRenderObjectLanding(o);
      return true;
    })()`);
    await sleep(150);
    await js(`STATE.view='compare'; STATE.section='research'; sync(); true`);
    await sleep(80);
    const counts = await js(`(() => {
      let q84 = 0, qMedian = 0, citing = 0;
      MEAS.forEach(m => {
        const row = (window.RIVER_EXTRA.rows[m.object_id + '|' + m.source + '|' + m.label]) || {};
        if (m.source !== 'perger2025' || m.label !== 'zphot' || row.under !== '2024arXiv240610341A') return;
        citing += 1;
        const obj = OBJECTS.find(o => o.id === m.object_id);
        const text = dibbleRiverTip(m, obj);
        if (text.includes("the 84th percentile of Akins's quasar fit")) q84 += 1;
        if (text.includes("the median of Akins's quasar fit")) qMedian += 1;
      });
      return { q84, qMedian, citing };
    })()`);
    assert.equal(counts.citing, 420);
    assert.equal(counts.q84, 420);
    assert.equal(counts.qMedian, 0);
    await js(`(() => {
      const o = OBJECTS.find(x => (x.human_label || '').includes('788646'));
      STATE.selectedId = o.id;
      STATE.view = 'river';
      STATE.mode = 'lab';
      sync();
      dibbleFocusRiver(o);
      return true;
    })()`);
    await sleep(300);
    const hover = await js(`(() => {
      const gd = document.querySelector('#plotRiver');
      const trace = (gd.data || []).find(t => t.hovertext && t.hovertext.length);
      return trace.hovertext.join('\\n');
    })()`);
    assert.match(hover, /Perger's compiled redshift 8\.51, citing Akins et al\. 2025/);
    assert.match(hover, /Matches the 84th percentile of Akins's quasar fit to two decimal places\./);
    assert.match(hover, /catalogue: Perger et al\. \(A&A 693, L2\), column zphot; Akins et al\. 2025, ApJ, 991, 37 \(cited in Perger et al\. as arXiv:2406\.10341; published as 2025ApJ\.\.\.991\.\.\.37A\)/);
    assert.match(hover, /Differs from primary central estimates/);
    assert.match(await js('document.querySelector("#riverLegend").textContent'), /at the compilation's stored precision/);
    assert.match(await js('document.querySelector("#riverLegend").textContent'), /Compilation, matches at recorded precision/);
    assert.match(await js('document.querySelector("#riverLegend").textContent'), /Compilation, differs at recorded precision/);
    assert.match(await js('document.querySelector("#riverLegend").textContent'), /16th–84th percentile/);
    assert.match(await js('document.querySelector("#riverLegend").textContent'), /open triangle/);
    const symbols = await js(`document.querySelector('#plotRiver').data.find(t => t.marker && t.marker.symbol).marker.symbol`);
    assert.ok(symbols.includes('square-open'));
    assert.equal(symbols.includes('diamond-open'), false);
    const whisker = await js(`(() => {
      const trace = document.querySelector('#plotRiver').data.find(t => t.error_x);
      return trace.error_x.array.some(n => n > 0) && trace.error_x.arrayminus.some(n => n > 0);
    })()`);
    assert.equal(whisker, true);
    await js("STATE.view='home'; if (window.navigateHome) navigateHome(); else if (window.dibbleCanonicalRenderHome) dibbleCanonicalRenderHome(); true");
    await sleep(200);
    const homeText = await js("document.querySelector('#v-home')?.innerText || ''");
    assert.equal(await js("document.querySelector('#findingCard')"), null);
    assert.doesNotMatch(homeText, /A pattern between catalogues/);
    assert.doesNotMatch(homeText, /Whether this was intended is not known/);
    assert.doesNotMatch(homeText, /none equal the median/);
    assert.equal(await js("!!document.querySelector('#v-home .dibble-collapse-toggle')"), true);
    const featured = await js("document.querySelector('#featuredObject')?.innerText || ''");
    assert.match(featured, /GS_3073/);
    assert.match(featured, /Übler|Ubler/);
    assert.match(featured, /5\.55/);
    const doors = await js(`(() => {
      const fields = {};
      OBJECTS.forEach(o => { if (o.field_group && o.field_group !== 'Literature compilation only') fields[o.field_group] = 1; });
      const span = OBJECTS.filter(o => Number(o.z_span) > 0).length;
      const shown = [...document.querySelectorAll('.home-launcher .door')].map(d => ({title: d.querySelector('.door-title')?.textContent, num: d.querySelector('.door-num')?.textContent.trim()}));
      return { fields: Object.keys(fields).length, span, shown };
    })()`);
    for (const title of ['Postage stamp', 'Field portraits']) {
      const door = doors.shown.find(d => d.title === title);
      assert.ok(door, title);
      assert.equal(Number(door.num), doors.fields);
      assert.ok(Number(door.num) > 0);
    }
    const tension = doors.shown.find(d => d.title === 'z-span tension');
    assert.ok(tension);
    assert.equal(Number(tension.num), doors.span);
    assert.ok(doors.span > 0);
    assert.equal(doors.fields, 6);
    assert.equal(await js('RC10.objects.filter(o=>o.z_span>0).length'), 672);
    assert.equal(doors.span, 670);
    await js("document.getElementById('btnOpenFeatured').click(); true");
    await sleep(300);
    const openedFeatured = await js(`(() => {
      const o = OBJECTS.find(x => (x.human_label || '').includes('GS_3073') || (x.native_identities||[]).some(n => n.native_id==='GS_3073'));
      return { view: STATE.view, selected: STATE.selectedId === o.id, label: o.human_label };
    })()`);
    assert.equal(openedFeatured.selected, true);
    assert.match(openedFeatured.label, /GS_3073/);
    await js(`(() => {
      const o = OBJECTS.find(x => (x.human_label || '').includes('788646'));
      STATE.selectedId = o.id; STATE.view = 'river'; STATE.mode = 'lab'; STATE.section = 'redshift';
      sync(); dibbleFocusRiver(o); return true;
    })()`);
    await sleep(300);
    const opened = await js(`(() => {
      const o = OBJECTS.find(x => (x.human_label || '').includes('788646'));
      const title = (document.querySelector('#plotRiver')?.layout?.title?.text) || '';
      return { view: STATE.view, selected: STATE.selectedId === o.id, title };
    })()`);
    assert.equal(opened.view, 'river');
    assert.equal(opened.selected, true);
    assert.match(opened.title, /788646/);
    await js("document.querySelector('.nav-primary [data-section=\"redshift\"]').click(); true");
    await sleep(200);
    await js("document.querySelector('#viewTabs [data-id=\"akins\"]').click(); true");
    await sleep(300);
    const visibleRows = (pane) => `[...${pane}.querySelectorAll('tbody tr')].filter(r => { const b = r.getBoundingClientRect(); const pb = ${pane}.getBoundingClientRect(); return b.height > 8 && b.top >= pb.top - 1 && b.bottom <= pb.bottom + 2; }).length`;
    const akinsLayout = await js(`(() => {
      const pane = document.querySelector('#akinsTable');
      const host = document.querySelector('#plotAkins');
      const names = ((host || {}).data || []).map(t => t.name);
      return {
        chart: Math.round(host.getBoundingClientRect().height),
        rows: ${visibleRows('pane')},
        names,
        toggle: !!document.querySelector('#v-akins .dibble-collapse-toggle'),
        duplicate: !!document.querySelector('#pairSelect')?.closest('.view-header')?.querySelector('[data-expand-plot]')
      };
    })()`);
    assert.ok(akinsLayout.chart >= 280, 'akins chart ' + akinsLayout.chart);
    assert.ok(akinsLayout.rows >= 6, 'akins rows ' + akinsLayout.rows);
    assert.ok(akinsLayout.names.includes('recorded flag unset'));
    assert.ok(akinsLayout.names.includes('recorded flag set'));
    assert.equal(akinsLayout.toggle, true);
    assert.equal(akinsLayout.duplicate, false);
    await js("document.querySelector('#viewTabs [data-id=\"pairs\"]').click(); true");
    await sleep(300);
    const pairsLayout = await js(`(() => {
      const pane = document.querySelector('#pairsTable');
      const host = document.querySelector('#plotPairs');
      return {
        chart: Math.round(host.getBoundingClientRect().height),
        rows: ${visibleRows('pane')}
      };
    })()`);
    assert.ok(pairsLayout.chart >= 280, 'pairs chart ' + pairsLayout.chart);
    assert.ok(pairsLayout.rows >= 6, 'pairs rows ' + pairsLayout.rows);
    await js("document.getElementById('btnCredits').click(); true");
    await sleep(100);
    const credits = await js("document.querySelector('#v-credits')?.innerHTML || ''");
    assert.match(credits, /CC BY 4.0/);
    assert.match(credits, /10\.3847\/1538-4357\/ade984/);
    assert.match(credits, /apjadbc7dt3_mrt\.txt/);
    assert.match(credits, /Article: <a[^>]*>CC BY 4.0<\/a>\. Compiled table: VizieR J\/A\+A\/693\/L2, used under the <a[^>]*>CDS terms of use<\/a>\./);
    assert.match(credits, /For 420 objects where Perger cites Akins et al\. \(arXiv:2406\.10341, since published as Akins et al\. 2025, ApJ, 991, 37\), the Perger zphot corresponds to the 84th percentile of Akins's quasar-fit redshift \(B_zQSO \/ z_qso_u68\), to two decimals\./);
    assert.doesNotMatch(credits, /Perger cites Akins et al\. 2025/);
    assert.match(credits, /https:\/\/ui\.adsabs\.harvard\.edu\/abs\/2025ApJ\.\.\.991\.\.\.37A\/abstract|https:\/\/ui\.adsabs\.harvard\.edu\/abs\/2025ApJ\.\.\.978\.\.\.92L\/abstract/);
    assert.doesNotMatch(credits, /Whether this was intended/);
    assert.doesNotMatch(credits, /none equal the median/);
    assert.doesNotMatch(credits, /Licence: <a[^>]*>CC BY 4.0<\/a>\. CC BY 4.0/);
    await js("document.getElementById('btnAI').click(); true");
    await sleep(100);
    const ai = await js("document.querySelector('#aiPanel')?.innerText || ''");
    assert.match(ai, /goes online/i);
    assert.doesNotMatch(ai, /Gemini|OpenAI|Anthropic/);
    assert.equal(await js("document.querySelector('#aiProvider').value"), 'grok');
    const linked = await js(`(() => {
      const o = OBJECTS.find(x => (x.human_label || '').includes('788646'));
      return dibbleRiverTip(MEAS.find(m => m.object_id === o.id && m.source === 'perger2025'), o);
    })()`);
    assert.match(linked, /https:\/\/doi\.org\/10\.1051\/0004-6361\/202452422/);
    assert.match(linked, /vizier\.36939002/);
    const page = readFileSync(join(root, 'index.html'), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
    const built = JSON.parse(page.match(/<script type="application\/json" id="PAYLOAD">([\s\S]*?)<\/script>/)[1]);
    const keyOf = (m, oid) => [m.object_id || oid || '', m.source, m.label, m.z].join('|');
    const added = built.measurements.filter((m) => String(m.source).startsWith('published:'));
    const baseline = built.measurements.filter((m) => !String(m.source).startsWith('published:'));
    assert.equal(built.objects.length, 1207);
    assert.equal(baseline.length, 2439);
    assert.equal(added.length, 126);
    assert.equal(built.measurements.length, 2565);
    const byObj = new Map();
    built.measurements.forEach((m) => {
      if (!byObj.has(m.object_id)) byObj.set(m.object_id, []);
      byObj.get(m.object_id).push(keyOf(m));
    });
    let objBaselineCount = 0;
    let objAddedCount = 0;
    built.objects.forEach((o) => {
      assert.ok(o.id);
      const flatKeys = (byObj.get(o.id) || []).slice().sort();
      const nestedKeys = (o.measurements || []).map((m) => keyOf(m, o.id)).sort();
      assert.deepEqual(nestedKeys, flatKeys, 'object/measurement mismatch for ' + o.id);
      objBaselineCount += o.measurements.filter((m) => !String(m.source).startsWith('published:')).length;
      objAddedCount += o.measurements.filter((m) => String(m.source).startsWith('published:')).length;
    });
    assert.equal(objBaselineCount, 2439);
    assert.equal(objAddedCount, 126);
    assert.equal(added.filter((m) => m.bibcode === '2023Natur.616..266L').length, 0);
    assert.equal(added.filter((m) => m.note).length, 0);
    assert.doesNotMatch(page, /differs from Perger|close to the photometric/);
    const shown14924 = await js(`(() => {
      const o = OBJECTS.find(x => (x.human_label || '').includes('14924'));
      selectObject(o.id);
      if (typeof renderDossier === 'function') renderDossier();
      const text = document.querySelector('#dossier')?.innerText || '';
      const span = (typeof displaySpan === 'function') ? displaySpan(o) : null;
      return { text, span };
    })()`);
    assert.match(shown14924.text, /Published: Wang et al\. 2024/);
    assert.doesNotMatch(shown14924.text, /published:2024/);
    assert.match(shown14924.text, /Value transcribed from the published article/);
    assert.equal(shown14924.span.lo, '8.353');
    assert.equal(shown14924.span.hi, '8.870');
    assert.equal(shown14924.span.span, '0.517');
    assert.doesNotMatch(shown14924.text, /0\.03999999999999915/);
    const perPaper = {};
    added.forEach((m) => { perPaper[m.bibcode] = (perPaper[m.bibcode] || 0) + 1; });
    assert.equal(perPaper['2024ApJ...969L..13W'], 4);
    const obj14924 = built.objects.find((o) => (o.human_label || '').includes('14924'));
    const z14924 = obj14924.measurements.map((m) => m.z_text || String(m.z));
    assert.ok(z14924.includes('8.83'));
    assert.ok(z14924.includes('8.35304'));
    await js(`(() => {
      const o = OBJECTS.find(x => (x.human_label || '').includes('14924'));
      const zs = MEAS.filter(m => m.object_id === o.id).map(m => String(m.z_text || m.z));
      return zs;
    })()`).then((zs) => {
      assert.ok(zs.includes('8.83'));
      assert.ok(zs.includes('8.35304'));
    });
    for (const word of ['gemini', 'generativelanguage', 'openai', 'anthropic']) {
      assert.equal(page.toLowerCase().includes(word), false, word + ' remains in index.html');
    }
    const beforeKey = network.length;
    await js(`(() => {
      document.getElementById('btnAI').click();
      const key = document.getElementById('aiKey');
      key.focus();
      key.value = 'not-a-real-key';
      key.dispatchEvent(new Event('input', {bubbles:true}));
      key.dispatchEvent(new Event('change', {bubbles:true}));
      key.blur();
      return true;
    })()`);
    await sleep(400);
    assert.equal(network.length, beforeKey, 'Typing the key must not send it: ' + network.slice(beforeKey).join(', '));

    // 1. Akins comparison chart follows canonical filtered() working set
    await js("if (window.dibbleClearAllFilters) window.dibbleClearAllFilters(); document.querySelector('.nav-primary [data-section=\"redshift\"]').click(); true");
    await sleep(150);
    await js("document.querySelector('#viewTabs [data-id=\"akins\"]').click(); true");
    await sleep(200);
    const akinsZ20 = await js(`(() => {
      STATE.zMin = '20';
      sync();
      const ws = filtered().length;
      const gd = document.querySelector('#plotAkins');
      const pts = ((gd && gd.data) || []).reduce((s, t) => s + ((t.mode === 'markers' && t.x) ? t.x.length : 0), 0);
      const rows = document.querySelectorAll('#akinsTable tbody tr').length;
      return { ws, pts, rows };
    })()`);
    assert.equal(akinsZ20.ws, 0);
    assert.equal(akinsZ20.pts, 0);
    assert.equal(akinsZ20.rows, 0);
    const akinsMulti = await js(`(() => {
      if (window.dibbleClearAllFilters) window.dibbleClearAllFilters();
      STATE.fields = ['CEERS', 'COSMOS-Web'];
      STATE.field = 'CEERS';
      sync();
      const ws = filtered().length;
      const gd = document.querySelector('#plotAkins');
      const pts = ((gd && gd.data) || []).reduce((s, t) => s + ((t.mode === 'markers' && t.x) ? t.x.length : 0), 0);
      return { ws, pts };
    })()`);
    assert.equal(akinsMulti.ws, 701);
    assert.equal(akinsMulti.pts, 434);
    await js("if (window.dibbleClearAllFilters) window.dibbleClearAllFilters(); true");
    await sleep(120);

    // 2. Table display limit notice, full-population sort, and Show all access
    await js("document.querySelector('.nav-primary [data-section=\"explore\"]').click(); true");
    await sleep(120);
    await js("document.querySelector('#viewTabs [data-id=\"table\"]').click(); true");
    await sleep(200);
    const tableInit = await js(`(() => {
      const bar = document.getElementById('objTableBar')?.innerText || '';
      const rows = document.querySelectorAll('#objTable tbody tr[data-id]').length;
      return { bar, rows };
    })()`);
    assert.equal(tableInit.rows, 500);
    assert.match(tableInit.bar, /500.*1,207/);
    // Sort by Label ascending then descending and verify sorting operates over ALL 1,207 objects
    const tableSort = await js(`(() => {
      const expectedFirstDesc = filtered().map(objectDisplayLabel).sort((a, b) => b.localeCompare(a, undefined, { sensitivity: 'base', numeric: true }))[0];
      const thBtn = document.querySelector('#objTable thead th[data-sort="label"] button');
      thBtn.click(); // asc
      document.querySelector('#objTable thead th[data-sort="label"] button').click(); // desc
      const shownFirst = document.querySelector('#objTable tbody tr[data-id] td')?.textContent.trim();
      return { expectedFirstDesc, shownFirst };
    })()`);
    assert.equal(tableSort.shownFirst, tableSort.expectedFirstDesc);
    await js("document.getElementById('btnTableAll').click(); true");
    await sleep(150);
    assert.equal(await js("document.querySelectorAll('#objTable tbody tr[data-id]').length"), 1207);

    // 3. Back follows navigation: Home -> Explore -> Table -> Redshift & Evidence -> Akins -> Back
    await js("STATE.history = []; navigateHome(); true");
    await sleep(120);
    await js("document.querySelector('.nav-primary [data-section=\"explore\"]').click(); true");
    await sleep(120);
    await js("document.querySelector('#viewTabs [data-id=\"table\"]').click(); true");
    await sleep(120);
    await js("document.querySelector('.nav-primary [data-section=\"redshift\"]').click(); true");
    await sleep(120);
    await js("document.querySelector('#viewTabs [data-id=\"akins\"]').click(); true");
    await sleep(120);
    assert.equal(await js("STATE.view"), 'akins');
    await js("document.getElementById('btnBack').click(); true");
    await sleep(120);
    assert.deepEqual(await js("({ view: STATE.view, section: STATE.section })"), { view: 'river', section: 'redshift' });
    await js("document.getElementById('btnBack').click(); true");
    await sleep(120);
    assert.deepEqual(await js("({ view: STATE.view, section: STATE.section })"), { view: 'table', section: 'explore' });
    await js("document.getElementById('btnBack').click(); true");
    await sleep(120);
    assert.deepEqual(await js("({ view: STATE.view, section: STATE.section })"), { view: 'sky', section: 'explore' });
    await js("document.getElementById('btnBack').click(); true");
    await sleep(120);
    assert.equal(await js("STATE.view"), 'home');

    // Same-view rerenders and selection changes must not consume Back presses.
    await js(`(() => {
      navigateHome();
      document.querySelector('.nav-primary [data-section="explore"]').click();
      STATE.history = [];
      pushHistory('sky', 'Sky');
      sync();
      document.querySelector('#viewTabs [data-id="table"]').click();
      document.querySelector('.nav-primary [data-section="redshift"]').click();
      STATE.selectedId = OBJECTS.find(o => o.human_label.includes('788646')).id;
      STATE.focusObject = true;
      sync();
      document.querySelector('#contextBar [data-cx="clearSel"]').click();
      sync();
      sync();
      return true;
    })()`);
    await sleep(150);
    assert.deepEqual(await js('STATE.history.map(h => h.view)'), ['sky', 'table', 'river']);
    await js("document.getElementById('btnBack').click(); true");
    await sleep(120);
    assert.deepEqual(await js('({ view: STATE.view, section: STATE.section })'), { view: 'table', section: 'explore' });
    await js("document.getElementById('btnBack').click(); true");
    await sleep(120);
    assert.deepEqual(await js('({ view: STATE.view, section: STATE.section })'), { view: 'sky', section: 'explore' });

    // 4. Object actions set STATE.section so the matching primary tab is selected
    await js(`(() => {
      navigateHome();
      const o = OBJECTS.find(x => (x.human_label || '').includes('788646'));
      dibbleRenderObjectLanding(o);
      return true;
    })()`);
    await sleep(150);
    await js("document.querySelector('#objectLanding [data-oa=\"river\"]').click(); true");
    await sleep(200);
    const afterOaRiver = await js(`({
      view: STATE.view,
      section: STATE.section,
      activeTab: document.querySelector('.nav-primary button.active')?.getAttribute('data-section')
    })`);
    assert.deepEqual(afterOaRiver, { view: 'river', section: 'redshift', activeTab: 'redshift' });

    // 5. AI object context starts opted out and respects an explicit opt-in.
    assert.equal(await js("document.getElementById('aiInclObj').checked"), false);
    const aiOptOut = await js(`(async () => {
      const o = OBJECTS.find(x => (x.human_label || '').includes('788646'));
      STATE.selectedId = o.id;
      const origFetch = window.fetch;
      const sent = [];
      window.fetch = async (url, init) => {
        sent.push(JSON.parse(init.body));
        return { ok: true, json: async () => ({ output_text: 'mock ok' }) };
      };
      try {
        if (!document.getElementById('aiPanel').classList.contains('open')) document.getElementById('btnAI').click();
        document.getElementById('aiKey').value = 'test-key';
        document.getElementById('aiRemember').checked = false;
        const incl = document.getElementById('aiInclObj');
        incl.checked = false;
        document.getElementById('aiInput').value = 'Explain the view only';
        document.getElementById('aiSend').click();
        await new Promise(r => setTimeout(r, 80));
        incl.checked = true;
        document.getElementById('aiInput').value = 'Explain the object too';
        document.getElementById('aiSend').click();
        await new Promise(r => setTimeout(r, 80));
      } finally {
        window.fetch = origFetch;
      }
      return sent.map(b => b.input.find(m => m.role === 'user')?.content || '');
    })()`);
    assert.equal(aiOptOut.length, 2);
    assert.doesNotMatch(aiOptOut[0], /Selected:|788646/);
    assert.match(aiOptOut[1], /Selected:.*788646/);

    // --- Release-readiness regression checks (1280x800 offline via visible controls) ---
    await js("if (window.dibbleClearAllFilters) window.dibbleClearAllFilters(); STATE.activeSetId = null; sync(); true");
    await sleep(120);

    // RR1. Akins and Pairs legends label recorded flag state; 788646 stays 5.75 and 7.86 with flag unset
    await js("document.querySelector('.nav-primary [data-section=\"redshift\"]').click(); true");
    await sleep(120);
    await js("document.querySelector('#viewTabs [data-id=\"akins\"]').click(); true");
    await sleep(250);
    const rr1Akins = await js(`(() => {
      const gd = document.querySelector('#plotAkins');
      const unset = (gd.data || []).find(t => t.name === 'recorded flag unset');
      const setT = (gd.data || []).find(t => t.name === 'recorded flag set');
      const o = OBJECTS.find(x => (x.human_label || '').includes('788646'));
      const idx = unset ? (unset.customdata || []).indexOf(o.id) : -1;
      const idxSet = setT ? (setT.customdata || []).indexOf(o.id) : -1;
      return {
        names: (gd.data || []).map(t => t.name),
        banner: document.querySelector('#akinsScopeBanner')?.innerText || '',
        explain: document.querySelector('#explain-akins')?.innerText || '',
        inUnset: idx >= 0,
        inSet: idxSet >= 0,
        x788: idx >= 0 ? unset.x[idx] : null,
        y788: idx >= 0 ? unset.y[idx] : null
      };
    })()`);
    assert.ok(rr1Akins.names.includes('recorded flag unset'));
    assert.ok(rr1Akins.names.includes('recorded flag set'));
    assert.equal(rr1Akins.names.includes('estimates agree'), false);
    assert.equal(rr1Akins.names.includes('estimates disagree'), false);
    assert.match(rr1Akins.banner + ' ' + rr1Akins.explain, /separate from the difference between/i);
    assert.equal(rr1Akins.inUnset, true);
    assert.equal(rr1Akins.inSet, false);
    assert.equal(rr1Akins.x788, 5.75);
    assert.equal(rr1Akins.y788, 7.86);

    await js("document.querySelector('#viewTabs [data-id=\"pairs\"]').click(); true");
    await sleep(250);
    const rr1Pairs = await js(`(() => {
      const gd = document.querySelector('#plotPairs');
      return {
        names: (gd.data || []).map(t => t.name),
        banner: document.querySelector('#pairsScopeBanner')?.innerText || ''
      };
    })()`);
    assert.ok(rr1Pairs.names.includes('recorded flag unset'));
    assert.ok(rr1Pairs.names.includes('recorded flag set'));
    assert.match(rr1Pairs.banner, /separate from the difference between/i);

    // RR2. 14924 accounts for 4 retained values (8.35304 to 8.87) in River, Table, and Compare
    const rr2 = await js(`(async () => {
      const o = OBJECTS.find(x => (x.human_label || '').includes('14924'));
      const o2 = OBJECTS.find(x => (x.human_label || '').includes('788646'));
      // Table
      document.querySelector('.nav-primary [data-section="explore"]').click();
      await new Promise(r => setTimeout(r, 120));
      document.querySelector('#viewTabs [data-id="table"]').click();
      await new Promise(r => setTimeout(r, 150));
      const allBtn = document.getElementById('btnTableAll');
      if (allBtn) allBtn.click();
      await new Promise(r => setTimeout(r, 150));
      const tr = document.querySelector('#objTable tbody tr[data-id="' + o.id + '"]');
      const countColumn = document.querySelector('#objTable th[data-sort="nz"]')?.cellIndex;
      const tableCount = tr?.cells[countColumn]?.textContent.trim();
      const rangeTd = tr ? tr.querySelector('td[data-z-lo]') : null;
      const tableRange = rangeTd ? { text: rangeTd.textContent.trim(), lo: rangeTd.dataset.zLo, hi: rangeTd.dataset.zHi } : null;

      // Compare A|B
      STATE.compareA = o.id;
      STATE.compareB = o2.id;
      document.querySelector('.nav-primary [data-section="research"]').click();
      await new Promise(r => setTimeout(r, 120));
      document.querySelector('#viewTabs [data-id="compare"]').click();
      await new Promise(r => setTimeout(r, 150));
      const compareText = document.querySelector('#v-compare')?.innerText || '';

      // River focused
      document.querySelector('.nav-primary [data-section="redshift"]').click();
      await new Promise(r => setTimeout(r, 120));
      dibbleFocusRiver(o);
      await new Promise(r => setTimeout(r, 200));
      const gd = document.querySelector('#plotRiver');
      const mTrace = (gd.data || []).find(t => t.mode === 'markers');
      const riverXs = mTrace ? mTrace.x.slice().sort((a, b) => a - b) : [];
      const riverTitle = (gd && gd.layout && gd.layout.title && gd.layout.title.text) || '';
      return { tableCount, tableRange, compareText, riverXs, riverTitle };
    })()`);
    assert.equal(rr2.tableCount, '4');
    assert.deepEqual(rr2.tableRange, { text: '8.353 → 8.870', lo: '8.35304', hi: '8.87' });
    assert.match(rr2.compareText, /8\.353 → 8\.870 \(exact 8\.35304 to 8\.87\)/);
    assert.match(rr2.compareText, /n retained z \(all retained\)\s+4\b/);
    assert.match(rr2.compareText, /8\.35304/);
    assert.match(rr2.compareText, /Frozen catalogue-only summary/);
    assert.equal(rr2.riverXs.length, 4);
    assert.equal(rr2.riverXs[0], 8.35304);
    assert.equal(rr2.riverXs[rr2.riverXs.length - 1], 8.87);
    assert.match(rr2.riverTitle, /4 retained estimate\(s\)/);

    // RR3. Independent vs restated honours Working Set (zMin=20 -> 0 counts and 0 rows); Overlap & Islands label full-census scope
    const rr3 = await js(`(async () => {
      if (window.dibbleClearAllFilters) window.dibbleClearAllFilters();
      document.getElementById('btnFilters').click();
      await new Promise(r => setTimeout(r, 80));
      const zMinEl = document.getElementById('fdZMin');
      zMinEl.value = '20';
      zMinEl.dispatchEvent(new Event('input', { bubbles: true }));
      zMinEl.dispatchEvent(new Event('change', { bubbles: true }));
      const applyBtn = document.getElementById('fdApply');
      if (applyBtn) applyBtn.click();
      await new Promise(r => setTimeout(r, 150));
      document.querySelector('.nav-primary [data-section="provenance"]').click();
      await new Promise(r => setTimeout(r, 120));
      document.querySelector('#viewTabs [data-id="lineage"]').click();
      await new Promise(r => setTimeout(r, 150));
      const linCounts = [...document.querySelectorAll('#v-lineage .stat-card .n')].map(n => Number(n.textContent.replace(/,/g, '').trim()));
      const linRows = document.querySelectorAll('#linSub tbody tr[data-id]').length;
      const linScope = document.querySelector('#lineageScopeBanner')?.innerText || '';

      document.querySelector('#viewTabs [data-id="overlap"]').click();
      await new Promise(r => setTimeout(r, 150));
      const overlapScope = document.querySelector('#overlapScopeBanner')?.innerText || '';
      const overlapTitle = document.querySelector('#plotOverlap')?.layout?.title?.text || '';

      document.querySelector('.nav-primary [data-section="explore"]').click();
      await new Promise(r => setTimeout(r, 120));
      document.querySelector('#viewTabs [data-id="islands"]').click();
      await new Promise(r => setTimeout(r, 150));
      const islandsScope = document.querySelector('#islandsScopeBanner')?.innerText || '';
      const islandsTitle = document.querySelector('#plotIslands')?.layout?.title?.text || '';
      return { ws: filtered().length, linCounts, linRows, linScope, overlapScope, overlapTitle, islandsScope, islandsTitle };
    })()`);
    assert.equal(rr3.ws, 0);
    assert.ok(rr3.linCounts.length === 5 && rr3.linCounts.every(n => n === 0), 'Expected all lineage counts 0, got ' + JSON.stringify(rr3.linCounts));
    assert.equal(rr3.linRows, 0);
    assert.match(rr3.linScope, /Active Working Set/i);
    assert.match(rr3.overlapScope, /Full census reference/i);
    assert.match(rr3.overlapTitle, /Full census/i);
    assert.match(rr3.islandsScope, /Full census reference/i);
    assert.match(rr3.islandsTitle, /Full census/i);

    // RR4. Field map with CEERS + COSMOS-Web keeps 701 Working Set and lets user switch mapped field without changing Working Set
    const rr4 = await js(`(async () => {
      if (window.dibbleClearAllFilters) window.dibbleClearAllFilters();
      if (!document.getElementById('filterDrawer')?.classList.contains('open')) document.getElementById('btnFilters').click();
      await new Promise(r => setTimeout(r, 80));
      const menu = document.getElementById('fdFieldMenu');
      if (menu) {
        const cbCeers = menu.querySelector('input[data-f="CEERS"]');
        const cbCosmos = menu.querySelector('input[data-f="COSMOS-Web"]');
        if (cbCeers && !cbCeers.checked) cbCeers.click();
        if (cbCosmos && !cbCosmos.checked) cbCosmos.click();
      } else {
        setSelectedFields(['CEERS', 'COSMOS-Web']);
        sync();
      }
      const applyBtn = document.getElementById('fdApply');
      if (applyBtn) applyBtn.click();
      await new Promise(r => setTimeout(r, 150));
      document.querySelector('.nav-primary [data-section="explore"]').click();
      await new Promise(r => setTimeout(r, 120));
      document.querySelector('#viewTabs [data-id="field"]').click();
      await new Promise(r => setTimeout(r, 200));
      const sel = document.getElementById('fieldMapSelect');
      const options = sel ? [...sel.options].map(op => ({ value: op.value, text: op.textContent })) : [];
      const wsBefore = filtered().length;
      sel.value = 'CEERS';
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      await new Promise(r => setTimeout(r, 200));
      const ceersTitle = document.querySelector('#plotField')?.layout?.title?.text || '';
      const ceersPts = (document.querySelector('#plotField')?.data || []).reduce((s, t) => s + (t.x ? t.x.length : 0), 0);
      const wsAfterCeers = filtered().length;
      sel.value = 'COSMOS-Web';
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      await new Promise(r => setTimeout(r, 200));
      const cosmosTitle = document.querySelector('#plotField')?.layout?.title?.text || '';
      const cosmosPts = (document.querySelector('#plotField')?.data || []).reduce((s, t) => s + (t.x ? t.x.length : 0), 0);
      const wsAfterCosmos = filtered().length;
      const gd = document.querySelector('#plotField');
      const fitRange = gd._fullLayout.xaxis.range.slice();
      await Plotly.relayout(gd, {'xaxis.range': [151, 149]});
      document.querySelector('#fieldMapControls button').click();
      await new Promise(r => setTimeout(r, 100));
      return { options, wsBefore, ceersTitle, ceersPts, wsAfterCeers, cosmosTitle, cosmosPts,
        wsAfterCosmos, fitRange, resetRange: gd._fullLayout.xaxis.range.slice() };
    })()`);
    assert.equal(rr4.wsBefore, 701);
    assert.equal(rr4.wsAfterCeers, 701);
    assert.equal(rr4.wsAfterCosmos, 701);
    assert.deepEqual(rr4.options.map(o => o.value), ['CEERS', 'COSMOS-Web']);
    assert.equal(rr4.ceersPts, 108);
    assert.match(rr4.ceersTitle, /CEERS.*108/);
    assert.equal(rr4.cosmosPts, 593);
    assert.match(rr4.cosmosTitle, /COSMOS-Web.*593/);
    assert.ok(rr4.fitRange[0] > 150.56 && rr4.fitRange[1] < 149.71 && rr4.fitRange[0] - rr4.fitRange[1] < 2);
    assert.deepEqual(rr4.resetRange, rr4.fitRange);

    // The 3D title and selection overlay follow the same filtered measurements.
    const z3dEmpty = await js(`(async () => {
      if (window.dibbleClearAllFilters) window.dibbleClearAllFilters();
      const selected = OBJECTS.find(o => o.human_label.includes('788646'));
      selectObject(selected.id);
      document.querySelector('.nav-primary [data-section="redshift"]').click();
      document.querySelector('#viewTabs [data-id="zspace"]').click();
      document.getElementById('btnFilters').click();
      document.getElementById('fdZMin').value = '20';
      document.getElementById('fdApply').click();
      await new Promise(r => setTimeout(r, 180));
      const gd = document.getElementById('plot3d');
      return { markers: gd.data.find(t => t.mode === 'markers').x.length,
        sightline: gd.data.some(t => t.name === 'selected sightline'),
        title: gd.layout.title.text };
    })()`);
    assert.deepEqual(z3dEmpty, { markers: 0, sightline: false, title: '3D redshift-space · 0 measurements plotted' });


    // RR5. Citations credit Perger for 8.51 and distinguish Akins as underlying ref; reproducibility includes all filters and saved-set limitation
    const rr5 = await js(`(async () => {
      if (window.dibbleClearAllFilters) window.dibbleClearAllFilters();
      const o = OBJECTS.find(x => (x.human_label || '').includes('788646'));
      STATE.selectedId = o.id;
      STATE.fields = ['COSMOS-Web'];
      STATE.field = 'COSMOS-Web';
      STATE.ev = 'P';
      STATE.src = 'perger2025';
      STATE.flag = 'native_mismatch';
      STATE.search = '788646';
      STATE.zMin = '5';
      STATE.zMax = '9';
      const setId = 'set_test_rr5';
      const memberIds = OBJECTS.slice(0, 220).map(row => row.id);
      localStorage.setItem('dibble_v07_saved_sets', JSON.stringify([{
        id: setId,
        name: 'Test Saved Pop',
        created_at: '2026-01-01T00:00:00Z',
        member_ids: memberIds,
        recipe: { field: 'COSMOS-Web', ev: 'P' }
      }]));
      STATE.activeSetId = setId;
      dibbleOpenCitationDialog({ object: o, view: 'river' });
      await new Promise(r => setTimeout(r, 80));
      const src = document.getElementById('citeSource')?.value || '';
      const repro = document.getElementById('citeRepro')?.value || '';
      const closeBtn = document.getElementById('citeClose');
      if (closeBtn) closeBtn.click();
      STATE.activeSetId = null;
      localStorage.removeItem('dibble_v07_saved_sets');
      if (window.dibbleClearAllFilters) window.dibbleClearAllFilters();
      return { src, repro, memberIds };
    })()`);
    assert.match(rr5.src, /z = 8\.51.*reported by Perger et al\. 2025.*underlying reference cited by reporting paper: Akins et al\. 2025/i);
    assert.match(rr5.src, /z = 5\.75.*reported by Akins et al\. 2025/i);
    assert.match(rr5.src, /z = 7\.86.*reported by Akins et al\. 2025/i);
    assert.match(rr5.repro, /fields=COSMOS-Web/);
    assert.match(rr5.repro, /evidence=P/);
    assert.match(rr5.repro, /source=perger2025/);
    assert.match(rr5.repro, /flag=native_mismatch/);
    assert.match(rr5.repro, /search="788646"/);
    assert.match(rr5.repro, /redshift_bounds=\[5, 9\]/);
    assert.match(rr5.repro, /Test Saved Pop/);
    assert.match(rr5.repro, /obj_001e3b2fca75cc/);
    assert.match(rr5.repro, /browser-local saved-set name alone cannot reproduce its membership/i);
    const membersLine = rr5.repro.split('\n').find(line => line.startsWith('Saved population member master IDs: '));
    assert.equal(membersLine, 'Saved population member master IDs: ' + rr5.memberIds.join(', '));

    // RR6. Search ("COSMOS-Web 788646" and "788646"), keyboard focus on Table sort, keyboard-operable row open, Home 788646 first
    const rr6 = await js(`(async () => {
      const targetId = OBJECTS.find(x => (x.human_label || '').includes('788646')).id;
      const hitFull = dibbleFindObjects('COSMOS-Web 788646').map(o => o.id);
      const hitShort = dibbleFindObjects('788646').map(o => o.id);
      // Exercise visible #btnFindObject + #findObjectInput control for both queries
      async function runFindBox(q) {
        const panel = document.getElementById('findObjectPanel');
        if (panel && !panel.classList.contains('open')) document.getElementById('btnFindObject').click();
        const inp = document.getElementById('findObjectInput');
        if (!inp) return null;
        STATE.selectedId = null;
        inp.focus();
        inp.value = q;
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
        await new Promise(r => setTimeout(r, 120));
        return { view: STATE.view, selectedId: STATE.selectedId };
      }
      const uiFindFull = await runFindBox('COSMOS-Web 788646');
      const uiFindShort = await runFindBox('788646');
      // Also verify filter search matches "COSMOS-Web 788646"
      STATE.search = 'COSMOS-Web 788646';
      const filterHit = filtered().map(o => o.id);
      STATE.search = '';
      sync();

      // Table sort keyboard focus retention & keyboard-operable row open button
      document.querySelector('.nav-primary [data-section="explore"]').click();
      await new Promise(r => setTimeout(r, 120));
      document.querySelector('#viewTabs [data-id="table"]').click();
      await new Promise(r => setTimeout(r, 150));
      const sortBtn = document.querySelector('#objTable thead th[data-sort="nz"] button.sort-btn');
      sortBtn.focus();
      sortBtn.click();
      const activeAfterSort = document.activeElement ? {
        tag: document.activeElement.tagName,
        cls: document.activeElement.className,
        sortKey: document.activeElement.closest('th')?.dataset?.sort || ''
      } : null;
      const openBtn = document.querySelector('#objTable tbody button.table-row-open');
      const openBtnTag = openBtn ? openBtn.tagName : '';
      const openId = openBtn ? openBtn.dataset.openId : '';
      openBtn.focus();
      openBtn.click();
      await new Promise(r => setTimeout(r, 150));
      const afterRowOpen = { view: STATE.view, selectedId: STATE.selectedId };

      // Home: 788646 first with exact invitation and direct evidence action
      document.getElementById('btnHome').click();
      await new Promise(r => setTimeout(r, 150));
      const lead = document.getElementById('homeLead788646');
      const feat = document.getElementById('featuredObject');
      const leadBeforeFeatured = !!(lead && feat && (lead.compareDocumentPosition(feat) & Node.DOCUMENT_POSITION_FOLLOWING));
      const leadText = lead ? lead.innerText : '';
      document.getElementById('btnOpen788646Evidence').click();
      await new Promise(r => setTimeout(r, 200));
      const afterLeadClick = {
        view: STATE.view,
        section: STATE.section,
        selectedId: STATE.selectedId,
        riverTitle: document.querySelector('#plotRiver')?.layout?.title?.text || ''
      };
      return { targetId, hitFull, hitShort, uiFindFull, uiFindShort, filterHit, activeAfterSort, openBtnTag, openId, afterRowOpen, leadBeforeFeatured, leadText, afterLeadClick };
    })()`);
    assert.equal(rr6.hitFull[0], rr6.targetId);
    assert.equal(rr6.hitShort[0], rr6.targetId);
    assert.deepEqual(rr6.uiFindFull, { view: 'object', selectedId: rr6.targetId });
    assert.deepEqual(rr6.uiFindShort, { view: 'object', selectedId: rr6.targetId });
    assert.ok(rr6.filterHit.includes(rr6.targetId));
    assert.deepEqual(rr6.activeAfterSort, { tag: 'BUTTON', cls: 'sort-btn', sortKey: 'nz' });
    assert.equal(rr6.openBtnTag, 'BUTTON');
    assert.equal(rr6.afterRowOpen.view, 'object');
    assert.equal(rr6.afterRowOpen.selectedId, rr6.openId);
    assert.equal(rr6.leadBeforeFeatured, true);
    assert.match(rr6.leadText, /Look up an object, compare the redshifts papers reported, and check where each value came from\./);
    assert.match(rr6.leadText, /788646/);
    assert.equal(rr6.afterLeadClick.view, 'river');
    assert.equal(rr6.afterLeadClick.section, 'redshift');
    assert.equal(rr6.afterLeadClick.selectedId, rr6.targetId);
    assert.match(rr6.afterLeadClick.riverTitle, /788646/);

    // RR7. Startup badge describes counts & flags checked (no checksum claim in docs); Furtak Credits & exclusion
    const rr7 = await js(`(async () => {
      const pill = document.getElementById('auditPill');
      const recount = window.dibbleRecountFreeze();
      document.getElementById('btnCredits').click();
      await new Promise(r => setTimeout(r, 100));
      const creditsText = document.querySelector('#v-credits')?.innerText || '';
      const furtakInMeas = MEAS.some(m => String(m.source) === 'published:2024Natur.628...57F' || Math.abs(Number(m.z) - 7.0451) < 1e-4);
      return { pillTitle: pill ? pill.title : '', recountPass: recount.pass, recountGot: recount.got, creditsText, furtakInMeas };
    })()`);
    assert.equal(rr7.recountPass, true);
    assert.equal(rr7.recountGot.masters, 1207);
    assert.equal(rr7.recountGot.measurements, 2439);
    assert.equal(rr7.recountGot.published, 126);
    assert.match(rr7.pillTitle, /1,207 master objects.*2,439 catalogue redshifts.*126 published-paper values/i);
    assert.match(rr7.pillTitle, /recorded flags/i);
    assert.match(rr7.pillTitle, /not a file checksum/i);
    assert.match(rr7.creditsText, /Abell2744-QSO1/);
    assert.match(rr7.creditsText, /7\.0451 ± 0\.0005/);
    assert.match(rr7.creditsText, /does not incorporate that value as a measurement/i);
    assert.equal(rr7.furtakInMeas, false);
    for (const docRel of ['docs/DATA-METHODS.md', 'docs/RELEASE-NOTES.md']) {
      const docText = readFileSync(join(root, docRel), 'utf8');
      assert.doesNotMatch(docText, /SHA-256|checksum/i, docRel + ' must not claim a runtime checksum');
    }

    const guide = await js(`(() => {
      navigateHome();
      document.getElementById('btnGuide').click();
      return {
        visible: document.querySelector('#v-present').classList.contains('active'),
        heading: document.querySelector('#v-present h2')?.textContent,
        activeSection: document.querySelector('.nav-primary [aria-selected="true"]')?.dataset.section,
        activeTab: document.querySelector('#viewTabs .active')?.dataset.id
      };
    })()`);
    assert.deepEqual(guide, { visible: true, heading: 'Present · guided story', activeSection: 'present', activeTab: 'present' });

    // RC10.2. Exercise the real UI and handlers with the network offline.
    const correction = await js(`(async () => {
      window.dibbleClearAllFilters();
      STATE.activeSetId = null;
      navigateHome();
      const el = id=>document.getElementById(id);
      const notice = el('verificationNotice');
      const visible = !!(notice && notice.getClientRects().length && !notice.closest('[hidden]'));
      const homeCounts = ['disagree','lineage'].map(v=>Number(document.querySelector('#v-home [data-go="'+v+'"] .door-num').textContent));
      const filters = ['z_disagree','indep','spec','id_review'].map(flag=>{ STATE.flag=flag; return filtered().length; });
      STATE.flag='';
      const searches = [];
      for (const id of ['RUBIES-EGS-49140','55604']) {
        el('btnFindObject').click();
        const input=el('findObjectInput');
        input.value=id;
        input.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));
        const results = el('findObjectResults');
        const info = results.innerText;
        results.querySelector('button[data-review-id]').click();
        const o=OBJECT_BY_ID.get(STATE.selectedId);
        const landing=el('objectLanding').innerText;
        const citation=window.dibbleBuildCitation({object:o}).sourceText;
        window.dibbleFocusRiver(o);
        const traces=el('plotRiver').data;
        searches.push({info, landing, citation, z:traces.flatMap(t=>Array.from(t.x))});
        navigateHome();
      }
      const disputed=MEAS.filter(m=>m.method_disputed);
      const warnings = disputed.every(m=>{
        const o=OBJECT_BY_ID.get(m.object_id);
        return /disputed/i.test(dibbleRiverTip(m,o)) && /disputed/i.test(window.dibbleBuildCitation({object:o}).sourceText);
      });
      const o=OBJECT_BY_ID.get(disputed.find(m=>riverRow(m).under==='2023Natur.616..266L').object_id);
      window.dibbleRenderObjectLanding(o);
      const dossier=el('dossier').textContent;
      const landing=el('objectLanding').innerText;
      window.dibbleClearAllFilters();
      STATE.activeSetId=null;
      el('z3dDis').checked=false;
      el('z3dSpec').checked=true;
      el('z3dIsolate').checked=false;
      renderZSpace();
      const trace=el('plot3d').data[0];
      const spec=[trace.z.length,new Set(trace.customdata).size];
      const selection=Array.from(trace.customdata).map((id,j)=>id+'|'+trace.z[j]).sort();
      const expected=RC10.measurements.filter(m=>m.kind==='spectroscopic' &&
        !(REVIEW.held.has(m.object_id) && m.source!=='kocevski2025') &&
        !(m.source==='perger2025' && (riverRow(m).under==='2023Natur.616..266L'||['121710','143133','nc5-9553','15798'].includes(riverRow(m).native)))).map(m=>m.object_id+'|'+m.z).sort();
      el('z3dSpec').checked=false;
      renderZSpace();
      const all=el('plot3d').data[0].z.length;
      return {visible,homeCounts,filters,searches,disputed:disputed.length,warnings,dossier,landing,spec,all,
        correctSelection:JSON.stringify(expected)===JSON.stringify(selection)};
    })()`);
    assert.equal(correction.visible,true);
    assert.deepEqual(correction.homeCounts,[266,3]);
    assert.deepEqual(correction.filters,[266,3,39,350]);
    for (const [j,r] of correction.searches.entries()) {
      assert.match(r.info,/Association quarantined/);
      assert.ok(r.info.includes(j?'6.98173':'6.68351'));
      assert.ok(r.info.includes(j?'214.983026':'214.892248'));
      assert.match(r.landing,/Association quarantined/);
      assert.match(r.citation,/quarantined/);
      assert.doesNotMatch(r.citation,/6\.68351|6\.98173|Wang|Perger/);
      assert.deepEqual(r.z,[j?4.95:5.28]);
    }
    assert.equal(correction.disputed,17);
    assert.equal(correction.warnings,true);
    assert.match(correction.dossier,/Disputed measurement type/);
    assert.match(correction.landing,/Disputed measurement type/);
    assert.deepEqual(correction.spec,[192,116]);
    assert.equal(correction.correctSelection,true);
    assert.equal(correction.all,2559);
    const storage = await js(`(async () => {
      const get=id=>document.getElementById(id);
      const key=get('aiKey'), box=get('aiRemember'), slot='dibble_grok_key';
      const original=window.fetch, calls=[];
      window.fetch=async (url,req)=>{
        calls.push(url==='https://api.x.ai/v1/responses' && req.headers.Authorization==='Bearer fixture' &&
          !req.body.includes('fixture') && JSON.parse(req.body).store===false);
        return {ok:true,json:async()=>({output_text:'mock'})};
      };
      try {
        if (!get('aiPanel').classList.contains('open')) get('btnAI').click();
        const disclosure=get('aiDisclosure');
        const shown=!!disclosure.getClientRects().length && /xAI.*key.*authentication/.test(disclosure.innerText);
        const send=async()=>{get('aiInput').value='Explain';get('aiSend').click();await new Promise(r=>setTimeout(r,40));};
        key.value='fixture';
        box.checked=true;
        await send();
        const saved=localStorage.getItem(slot)==='fixture';
        box.click();
        const removed=localStorage.getItem(slot)===null && key.value==='fixture' && calls.length===1;
        localStorage.setItem(slot,'old');
        await send();
        const noSave=localStorage.getItem(slot)===null;
        box.checked=true;
        await send();
        get('aiForget').click();
        const forgotten=!key.value && !box.checked && localStorage.getItem(slot)===null;
        return {shown,saved,removed,noSave,forgotten,calls};
      } finally { window.fetch=original;localStorage.removeItem(slot); }
    })()`);
    assert.deepEqual(storage,{shown:true,saved:true,removed:true,noSave:true,forgotten:true,calls:[true,true,true]});
    console.log('PASS: 2 quarantines, 17 disputed or unverified methods, active counts, River, 3D, Find, Cite, disclosure and key deletion');
    // Check the actual reload path, including keys already saved by RC10.
    await js("localStorage.setItem('dibble_grok_key','previous-fixture'); true");
    async function reloadApp() {
      await js("window.__previousPage = true; true");
      await c('Page.reload',{ignoreCache:true});
      await until(async()=>{
        try { return await js("!window.__previousPage && !!document.getElementById('aiDisclosure')"); }
        catch { return false; } // The previous JavaScript context is being replaced.
      },'application after reload');
    }
    await reloadApp();
    assert.equal(await js("document.getElementById('aiRemember').checked && document.getElementById('aiKey').value==='previous-fixture'"),true);
    await js("document.getElementById('aiRemember').click(); true");
    await reloadApp();
    assert.equal(await js("!document.getElementById('aiRemember').checked && !document.getElementById('aiKey').value && localStorage.getItem('dibble_grok_key')===null"),true);
    console.log('PASS: previous saved key removed across reload without sending');
    const workflows = await js(`(async () => {
      const a=dibbleFindObjects('CEERS 13318')[0], b=dibbleFindObjects('CEERS 13135')[0];
      const control=dibbleFindObjects('788646')[0];
      dibbleRenderObjectLanding(control);
      document.querySelector('#objectLanding [data-oa="tray"]').click();
      const saved=dibbleLoadTray().some(t=>t.id===control.id);
      dibbleTrayRemove(control.id);
      const removed=!dibbleLoadTray().some(t=>t.id===control.id);
      STATE.compareA=a.id;STATE.compareB=b.id;
      STATE.section='research'; STATE.mode='insight'; STATE.view='compare';sync();
      const compare=document.getElementById('v-compare').innerText;
      let captured;
      const oldURL=URL.createObjectURL, click=HTMLAnchorElement.prototype.click;
      try {
        URL.createObjectURL=blob=>{captured=blob;return 'blob:test';};
        HTMLAnchorElement.prototype.click=()=>{};
        document.getElementById('btnExport').click();
      } finally { URL.createObjectURL=oldURL; HTMLAnchorElement.prototype.click=click; }
      const csv=(await captured.text()).split(String.fromCharCode(10));
      const rows=[a,b].map(o=>csv.find(line=>line.startsWith('"working","'+o.id+'",')));
      return {saved,removed,compare,rows,size:csv.length-1};
    })()`);
    assert.ok(workflows.saved && workflows.removed);
    assert.match(workflows.compare,/5\.28/);
    assert.match(workflows.compare,/4\.95/);
    assert.doesNotMatch(workflows.compare,/6\.68351|6\.98173|7\.48|5\.25/);
    assert.equal(workflows.size,2559);
    assert.match(workflows.rows[0],/"1","5\.28","5\.28","0","","kocevski2025"/);
    assert.match(workflows.rows[1],/"1","4\.95","4\.95","0","","kocevski2025"/);
    console.log('PASS: tray save/remove, A/B comparison and two quarantined CSV summaries');

    const extra=await js(`(()=>{
      const notes=MEAS.filter(fieldNote);
      const c=o=>window.dibbleBuildCitation({object:o}).sourceText;
      const bad=notes.filter(m=>{
        const a=fieldNote(m),o=OBJECT_BY_ID.get(m.object_id);
        return !c(o).includes(a.note)||!dibbleRiverTip(m,o).includes(a.note)||riverRow(m).native!==a.native||+a.value!==+m.z;
      });
      const outsideRows=MEAS.filter(outside);
      let overlaps=0,endpoints=0;
      for(const o of OBJECTS){
        const ms=retainedMeasurementsFor(o), traces=[];
        addRiverTraces(traces,ms,ms.map(()=>0),{[o.id]:o});
        const t=traces.pop(), interval=traces[0];
        let has=false;
        ms.forEach((m,i)=>{
          const r=riverRow(m);
          if(t.x[i]!==m.z)throw Error('Point '+o.id);
          if(outside(m)){
            if(interval.x[0]!==+r.lo||interval.x[1]!==+r.hi||t.error_x.array[i]||t.error_x.arrayminus[i])throw Error('Interval '+o.id);
          }else if(r.lo && (Math.abs(m.z-t.error_x.arrayminus[i]-r.lo)>1e-9||Math.abs(m.z+t.error_x.array[i]-r.hi)>1e-9))throw Error('Arms '+o.id);
          if(r.lo)endpoints++;
          if(ms.some((n,j)=>i!==j&&+m.z===+n.z)){
            has=true;
            if(!t.hovertext[i].includes('entries at this z')||ms.some((n,j)=>i!==j&&+m.z===+n.z&&t.y[i]===t.y[j]))throw Error('Overlap '+o.id);
          }
        });
        if(has)overlaps++;
      }
      const ab=window.dibbleBuildCitation({view:'compare'}).sourceText;
      const id=notes.find(m=>fieldNote(m).native==='UNCOVER_ID_20466').object_id;
      STATE.selectedId=id;
      const obj=selectionCsv('object');
      return {notes:notes.length,bad:bad.length,outside:outsideRows.length,endpoints,overlaps,
        possible:Object.keys(POSSIBLE_IDS).length,near:Object.values(CLOSE_PAIRS).flat().length,
        ab:ab.includes(STATE.compareA)&&ab.includes(STATE.compareB)&&!ab.includes('6.68351'),
        example:c(OBJECT_BY_ID.get(id)).includes('13556')&&obj.includes('13556')&&obj.split(String.fromCharCode(10)).length===1+retainedMeasurementsFor(OBJECT_BY_ID.get(id)).length,
        sensitivity:OBJECTS.filter(o=>+spanWithoutBounds(o)>=0.5).length,
        excluded:MEAS.filter(isBound).length};
    })()`);
    console.log('Integrity checks',JSON.stringify(extra));
    assert.deepEqual(extra,{notes:29,bad:0,outside:13,endpoints:1128,overlaps:240,possible:124,near:368,ab:true,example:true,sensitivity:142,excluded:420});
    if(process.env.DIBBLE_CSV) require('node:fs').writeFileSync(process.env.DIBBLE_CSV,await js("selectionCsv('working')"));
    const scopeCheck=await js(`(()=>{
      const o=dibbleFindObjects('13556')[0];
      const old=STATE.selectedId;
      STATE.selectedId=null;
      dibbleTrayAdd(o.id,'Review','Keep test note');dibbleTrayAdd(o.id,'Interesting','');
      const saved=dibbleLoadTray().find(t=>t.id===o.id);
      const tray=selectionCsv('tray').includes(o.id)&&dibbleBuildCitation({view:'tray'}).sourceText.includes(o.id);
      dibbleTrayRemove(o.id);
      STATE.zMin='8.5019';STATE.zMax='8.5021';
      const test=selectionCsv('working').split(String.fromCharCode(10)).filter(line=>line.startsWith('"working","'+o.id+'",'));
      STATE.zMin=STATE.zMax='';STATE.selectedId=old;
      const pairs=PAIRS.kokorev_vs_perger.map(r=>pairAgreement({...r,z_gal:r.z_a,z_qso:r.z_b},'kokorev_vs_perger'));
      return [saved.note,tray,test.length,test.every(r=>r.includes('"5.17","8.502","3.332"')),dibbleFindObjects('-').length,dibbleFindObjects('2025ApJ...991...37A').length,pairs.filter(v=>v.startsWith('Rounded')).length];
    })()`);
    console.log('Selection checks',scopeCheck);
    assert.deepEqual(scopeCheck,['Keep test note',true,4,true,0,434,199]);
    const plots=await js(`(async()=>{
      const m=MEAS.find(outside), o=OBJECT_BY_ID.get(m.object_id);
      STATE.view='river';STATE.section='redshift';STATE.mode='lab';STATE.selectedId=o.id;sync();
      dibbleFocusRiver(o);
      await new Promise(r=>setTimeout(r,220));
      const gd=document.getElementById('plotRiver'),line=gd.data.find(t=>t.name==='Published P16–P84');
      const cap=line && line.x[0]===+riverRow(m).lo&&line.x[1]===+riverRow(m).hi&&gd.querySelectorAll('path.point').length>=3;
      const gs=dibbleFindObjects('GS_3073')[0];STATE.selectedId=gs.id;dibbleFocusRiver(gs);
      await new Promise(r=>setTimeout(r,220));
      const dots=Array.from(gd.querySelectorAll('path.point')).map(e=>e.getAttribute('transform'));
      return [cap,dots.length,new Set(dots).size];
    })()`);
    console.log('Rendered interval and GS_3073',plots);
    assert.deepEqual(plots,[true,2,2]);
    const buttons=await js(`(async()=>{
      const visible=e=>!!e&&e.getBoundingClientRect().width>0&&e.getBoundingClientRect().height>0;
      const main=visible(document.getElementById('activeCSV'));
      const obj=dibbleFindObjects('20466').find(o=>o.id==='obj_06a7fe268faeb3');
      dibbleRenderObjectLanding(obj);
      const button=document.querySelector('#objectLanding [data-oa="csv"]');
      const single=visible(button);
      dibbleTrayAdd(obj.id);
      STATE.section='research';STATE.mode='insight';STATE.view='tray';sync();
      await new Promise(r=>setTimeout(r,120));
      const tray=visible(document.getElementById('trayCSV'));
      dibbleTrayRemove(obj.id);
      return [main,single,tray];
    })()`);
    console.log('CSV controls',buttons);
    assert.deepEqual(buttons,[true,true,true]);
    assert.deepEqual(network, [], 'Unexpected HTTP(S) requests: ' + network.join(', '));
    assert.deepEqual(exceptions, [], 'Unexpected browser exceptions: ' + exceptions.join(' | '));
    console.log('PASS: RC10.2 offline, ' + rooms.length + ' nav rooms, 420 quasar-fit 84th hovers, 788646 River, 5 review fixes, same-view Back regression, AI default opt-out, 7 release-readiness checks; ' + exceptions.length + ' browser errors, ' + network.length + ' HTTP(S) requests');
  } finally {
    if (ws) ws.close();
    if (child.exitCode === null) {
      child.kill();
      await Promise.race([new Promise(res => child.once('exit', res)), sleep(1500)]);
    }
    try { rmSync(profile, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 }); } catch {}
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
