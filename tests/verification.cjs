// Node 22+. Offline comparison with release 2616f7d4429e5920b1701c43d6a72730b3ae61b7.
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const read = path => readFileSync(join(__dirname,'..',path));
const hash = data => createHash('sha256').update(data).digest('hex');
const html = read('index.html').toString();
function block(start,digest) {
  const line = html.split(/\r?\n/).find(line=>line.startsWith(start));
  assert.equal(hash(line),digest,'Frozen data changed: '+start);
  return JSON.parse(line.slice(start.length).replace(/;?<\/script>$/,''));
}
const raw = block('<script type="application/json" id="PAYLOAD">','11ccaacfad6aeb96cc602e62fd65aa58c9472f6ea7b6427113b29d28838a28e3');
const details = block('<script>window.RIVER_EXTRA=','3efa28d0445947d1a9cb4b04d80b0441af11de8f987ef54325db4f74cffe3824');
for (const [path,sha] of Object.entries({
  'data/sources/akins-apj-table1-rev4-mrt.txt':'221ef69effd119f4c44568fe5ac071084b7e9bc837e57c85b6b2575580a47e09',
  'data/sources/kocevski-apj-table3-mrt.txt':'6248d0f6f3a1f14d0b51dfc9d0042c0cf4dd9aad6f1e0a3506e59f387484ff01',
  'data/sources/kokorev-lrd_table_v1.1.fits':'ceecda3b114be1e51b5e5bd4fca6a7b788a19130114b8d23d3ea4112c39f6841',
  'sources/upstream/upstream_final.csv':'4b08261c1139ed50c4ce3b779a1ef6ceb0470e82c4c48743085184ff6f4869ee'
})) assert.equal(hash(read(path)),sha,path);
const before = hash(JSON.stringify([raw,details]));
const code = html.slice(html.indexOf('const FIELD_NOTES ='),html.indexOf('const REVIEW = prepareReview('));
const {data:p,held,disputed}=new Function('"use strict";'+code+';return prepareReview;')()(raw,details.rows);
assert.equal(hash(JSON.stringify([raw,details])),before);
assert.equal(held.size,2);
assert.equal(disputed.size,17);
const affected = ['38094','13050','25666','37888','14924','16624','21834','28984','35300','7274','2859','39575','11184','121710','143133','nc5-9553','15798'];
const disputedRows = p.measurements.filter(m=>m.method_disputed);
assert.deepEqual(disputedRows.map(m=>details.rows[m.object_id+'|'+m.source+'|'+m.label].native).sort(),affected.sort());
const archive = [...held.values()].flatMap(h=>h.rows);
const keys = rows => rows.map(m=>[m.object_id,m.source,m.label,m.z_text??m.z,m.error_text,m.reported_kind??m.kind].join('|')).sort();
assert.deepEqual(keys([...p.measurements,...archive]),keys(raw.measurements));
assert.equal(archive.length,6);
assert.equal(p.objects.length,1207);
const rawMap=new Map(raw.objects.map(o=>[o.id,o]));
let unchanged=0;
for(const o of p.objects){
  if (!held.has(o.id) && !disputed.has(o.id)) {
    assert.deepEqual(o,rawMap.get(o.id));
    unchanged++;
  }
  const rows=p.measurements.filter(m=>m.object_id===o.id);
  assert.deepEqual(keys(rows),keys(o.measurements.map(m=>({...m,object_id:o.id}))));
}
assert.equal(unchanged,1188);
for(const [native,ceers,z,other] of [['49140','13318',5.28,6.68351],['55604','13135',4.95,6.98173]]) {
  const o=p.objects.find(o=>o.human_label==='Kocevski: CEERS '+ceers);
  const h=held.get(o.id);
  assert.equal(h.claim.native_id,'RUBIES-EGS-'+native);
  assert.equal(h.rows.find(m=>m.source.startsWith('published:')).z,other);
  assert.deepEqual(o.measurements.map(m=>m.z),[z]);
  assert.deepEqual([o.z_min,o.z_max,o.z_span,o.n_z,o.n_claims],[z,z,0,1,1]);
  assert.ok(!o.independent_recurrence && !o.z_disagree && o.id_review);
  assert.ok(!o.search_blob.includes(native) && !o.sources.includes('perger'));
  const a = p.spectroscopic_anchors.find(a=>a.id===o.id);
  assert.deepEqual(a.spec_measurements.map(m=>m.z),[z]);
  assert.deepEqual(a.phot_measurements,[]);
  assert.ok(!a.independent_recurrence && !a.z_disagree && a.max_phot_spec_abs_delta===null);
  for (const rows of [p.disagreement_taxonomy.records,p.mismatch_workbench.records,...Object.values(p.redshift_pairs)])
    assert.ok(!rows.some(r=>r.id===o.id));
  assert.ok(!p.curiosity_queue.some(r=>r.id===o.id && /recurrence|disagreement|distinct_alias/.test(r.reason)));
  assert.ok(!p.bibcode_index['2024ApJ...969L..13W'].includes(o.id));
}
assert.deepEqual(p.redshift_pairs,raw.redshift_pairs);
assert.deepEqual(p.akins_gal_qso_pairs,raw.akins_gal_qso_pairs);
assert.equal(p.source_matrix.kocevski2025.perger2025,168);
assert.equal(p.source_matrix.perger2025.kocevski2025,168);
assert.equal(p.cooccurrence.reduce((n,c)=>n+c.n_masters,0),1207);
const ceers=p.field_portraits.find(f=>f.field_group==='CEERS');
assert.deepEqual([ceers.z_disagree,ceers.independent_recurrence,ceers.n_claims_sum,ceers.n_z_sum],[3,1,166,170]);
assert.equal(p.disagreement_taxonomy.counts.spec_vs_phot,5);
assert.equal(p.disagreement_taxonomy.records.length,266);
assert.equal(p.mismatch_workbench.records.length,170);
assert.equal(p.evidence_lineage_counts.independent_recurrence,3);
assert.equal(p.evidence_lineage_counts.association_quarantined,2);
assert.equal(p.audit.claims,1952);
assert.equal(p.audit.parsed_redshift_measurements,2435);
assert.deepEqual(p.measurements.filter(m=>disputed.has(m.object_id)&&m.kind==='spectroscopic').map(m=>m.z).sort(),[7.092,8.35304]);
function counts(data){
  const group=new Map(data.objects.map(o=>[o.id,[]]));
  const spec=data.measurements.filter(m=>m.kind==='spectroscopic');
  for(const m of data.measurements)group.get(m.object_id).push(m);
  function spread(catalogueOnly){
    return [...group.values()].filter(ms=>{
      const zs=ms.filter(m=>!catalogueOnly||!m.source.startsWith('published:')).map(m=>Math.round(m.z*1e9));
      return Math.max(...zs)-Math.min(...zs)>=5e8;
    }).length;
  }
  return [data.measurements.length, data.objects.filter(o=>o.z_disagree).length,
    data.objects.filter(o=>o.independent_recurrence).length,spread(true),spread(false),spec.length,
    new Set(spec.map(m=>m.object_id)).size,data.objects.filter(o=>o.has_spec).length];
}
console.log('Rows | flags | recurrence | span >=0.5 catalogue / all | spec rows / records | S anchors');
console.log('RC10   ',counts(raw).join(' | '));
console.log('RC10.2 ',counts(p).join(' | '));
assert.deepEqual(counts(raw),[2565,268,5,378,380,213,131,39]);
assert.deepEqual(counts(p),[2559,266,3,376,378,192,116,39]);
console.log('PASS: frozen payload, provenance and 4 data files unchanged. All 2,565 entries accounted for. 1,188 unaffected objects identical.');
