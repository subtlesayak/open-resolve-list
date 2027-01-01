import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {buildSite} from './build-site.mjs';
import {DEFAULTS as INITIAL_DEFAULTS,UNFILTERED as DEFAULTS,EVIDENCE_FIELDS,evidenceCoverage,searchScore,filterEntries,sortEntries,stateFromUrl,stateToUrl,comparisonFromUrl,comparisonToUrl,comparableResources,comparisonCompatible,relatedResources,matchesVersion,relativeDate,facetCounts,adaptTaskSelection,recoveryOptions,normalizeSearch} from '../site/model.mjs';
const data=buildSite(),find=name=>data.entries.find(e=>e.name===name);
test('HTML directory exposes every resource through a crawlable link',()=>{
 const directory=fs.readFileSync(new URL('../site/directory.html',import.meta.url),'utf8');
 const home=fs.readFileSync(new URL('../site/index.html',import.meta.url),'utf8');
 assert.match(home,/href="directory.html"/);
 for(const entry of data.entries)assert.ok(directory.includes(`href="resource/${encodeURIComponent(entry.id)}/"`),entry.id);
 assert.match(directory,/<link rel="canonical" href="https:\/\/subtlesayak.github.io\/open-resolve-list\/directory.html"/);
});
test('About catalogue scale includes every profile shown in the creator directory',()=>{
 const about=fs.readFileSync(new URL('../site/about.html',import.meta.url),'utf8');
 const directory=fs.readFileSync(new URL('../site/creators.html',import.meta.url),'utf8');
 const profileLinks=[...directory.matchAll(/<h3><a href="creator\/[^"\/]+\/"/g)];
 assert.match(directory,new RegExp('id="creator-count"[^>]*>'+profileLinks.length+' directory entries'));
 const formats=new Set(data.entries.map(entry=>entry.kind)).size;
 assert.match(about,new RegExp('id="site-stats"[^>]*>'+data.entries.length+' resources · '+profileLinks.length+' creator and training profiles · '+formats+' formats'));
});
test('public release API preserves original GitHub release links',()=>{
 const api=JSON.parse(fs.readFileSync(new URL('../site/api/v1/releases.json',import.meta.url),'utf8'));
 assert.deepEqual(api.releases,data.releases.map(release=>({version:release.version,date:release.date,source:release.url})));
 for(const release of api.releases)assert.match(release.source,/^https:\/\/github\.com\/subtlesayak\/open-resolve-list\/releases\/tag\//);
});
const fixture = (name,task,platform,edition,range) => ({...find('PostSync'),id:name,name,description:name,tasks:[task],platforms:[platform],requirements:{...find('PostSync').requirements,editions:edition?[edition]:[],resolve:range?[range]:[]}});
const adaptiveEntries=[fixture('New captions','captions','Windows','Free',{min:'20',max:'21'}),fixture('Old captions','captions','macOS','Studio',{min:'18',max:'19'}),fixture('Unknown captions','captions','Windows','Free'),fixture('Controller','hardware','Windows')];
test('facet counts exclude the edited constraint and keep unknown versions separate',()=>{
 const state={...DEFAULTS,task:'captions',platform:'Windows',resolve:'21'};
 assert.deepEqual(facetCounts(adaptiveEntries,state,'resolve',['','21','19']),{'':2,'21':1,'19':0});
 assert.equal(filterEntries(adaptiveEntries,state)[0].name,'New captions');
 assert.deepEqual(facetCounts(adaptiveEntries,{...state,task:'hardware'},'resolve',['','21']),{'':1,'21':0});
});
test('task changes clear conflicting requirements while preserving search and sort',()=>{
 const initial={...DEFAULTS,task:'hardware',platform:'Windows',edition:'Free',resolve:'21',q:'Controller',sort:'stars',official:'hide'};
 const result=adaptTaskSelection(adaptiveEntries,initial);
 assert.deepEqual(result.cleared,['resolve']);
 assert.equal(result.state.platform,'Windows');
 assert.equal(result.state.q,'Controller');
 assert.equal(result.state.sort,'stars');
 assert.equal(result.state.official,'hide');
 assert.equal(filterEntries(adaptiveEntries,result.state).length,1);
 assert.equal(initial.resolve,'21');
});
test('empty results offer concrete recovery choices without changing sorting or evidence',()=>{
 const state={...DEFAULTS,task:'captions',platform:'macOS',resolve:'21',sort:'updated'};
 const options=recoveryOptions(adaptiveEntries,state);
 assert.ok(options.some(o=>o.key==='resolve'&&o.count===1));
 assert.ok(options.some(o=>o.key==='platform'&&o.count===1));
 for(const o of options){const next={...state,...o.patch};assert.equal(next.sort,'updated');assert.equal(filterEntries(adaptiveEntries,next).length,o.count);}
 const fallback=recoveryOptions(adaptiveEntries,{...state,q:'does not exist',edition:'Free'});
 assert.equal(fallback[0].key,'taskOnly');
 assert.equal(fallback[0].count,3);
 assert.deepEqual(recoveryOptions(adaptiveEntries,{...state,mode:'tested'}),[]);
});
test('unavailable listings are opt-in independently of official BMD resources',()=>{
 const entries=[fixture('Online','captions','Windows','Free',{}),fixture('Offline','captions','Windows','Free',{}),fixture('Official','captions','Windows','Free',{})];
 entries[1].unavailable=true;
 entries[2].official=true;
 const visible=state=>filterEntries(entries,state).map(e=>e.name);
 assert.deepEqual(visible(DEFAULTS),['Online']);
 assert.deepEqual(visible({...DEFAULTS,official:'show'}),['Online','Official']);
 const state={...DEFAULTS,unavailable:'show'};
 assert.deepEqual(visible(state),['Online','Offline']);
 assert.deepEqual(stateFromUrl('?'+stateToUrl(state)).state,state);
 assert.equal(facetCounts(entries,state,'task',['captions']).captions,2);
 const hidden={...DEFAULTS,q:'Offline'};
 assert.deepEqual(visible(hidden),[]);
 assert.deepEqual(recoveryOptions(entries,hidden)[0].patch,{unavailable:'show'});
});
test('hiding official BMD listings preserves third-party resources and shared preferences',()=>{
  const state={...DEFAULTS,edition:'Studio',official:'hide',sort:'stars'};
  const found=filterEntries(data.entries,state);
  assert.equal(found.length,data.entries.filter(e=>!e.official&&!e.unavailable).length);
  assert.ok(found.every(e=>!e.official));
  assert.ok(found.some(e=>e.name==='Resolve-OpenCaptions'));
  assert.deepEqual(stateFromUrl('?'+stateToUrl(state)).state,state);
  assert.equal(filterEntries(data.entries,{...DEFAULTS}).length,found.length);
  assert.equal(DEFAULTS.sort,'name');
});
test('website contains all 570 unique catalogue entries and no private outreach data',()=>{assert.equal(data.entries.length,570);assert.equal(new Set(data.entries.map(e=>e.id)).size,570);assert.equal(new Set(data.entries.map(e=>e.url)).size,570);const json=JSON.stringify(data);assert.doesNotMatch(json,/C:\\\\Users|D:\\\\Projects|gmail_draft_id|contact_email|gmail-receipts/);});
test('filters combine requirements without promoting unknowns to supported',()=>{const state={...DEFAULTS,platform:'Windows',edition:'Free',task:'captions'};const found=filterEntries(data.entries,state);assert.ok(found.some(e=>e.name==='Resolve-OpenCaptions'));assert.ok(!found.some(e=>e.name==='Tagger for Resolve'));assert.ok(found.some(e=>e.name==='auto-subs'));assert.ok(filterEntries(data.entries,{...DEFAULTS,processing:'local',pricing:'free',task:'captions'}).some(e=>e.name==='BadWords'));});
test('version ranges honor exact, minimum, maximum and edition scope',()=>{const e={requirements:{resolve:[{min:'18.6',max:'19.0.3',edition:'Free'},{min:'18.6',edition:'Studio'}]}};assert.equal(matchesVersion(e,'19.0.3','Free'),true);assert.equal(matchesVersion(e,'19.1','Free'),false);assert.equal(matchesVersion(e,'21','Studio'),true);assert.equal(matchesVersion(e,'18.5','Studio'),false);assert.equal(matchesVersion({requirements:{resolve:[]}},'21','Free'),false);});
test('all sort modes retain official-first ordering and unknown dates sort last within groups',()=>{for(const key of ['name','updated','activity','stars','creator','type']){const sorted=sortEntries(data.entries,key);const last=sorted.findLastIndex(e=>e.official);assert.ok(sorted.slice(0,last+1).every(e=>e.official));}const rows=[{id:'a',name:'A',official:false,releaseDate:null},{id:'b',name:'B',official:false,releaseDate:'2026-01-01'}];assert.equal(sortEntries(rows,'updated')[0].id,'b');assert.equal(find('PostSync').releaseDate,null);});
test('evidence is field-specific and public creator confirmation is separate from independent testing',()=>{assert.equal(data.entries.filter(e=>e.recommended).length,0);assert.equal(filterEntries(data.entries,{...DEFAULTS,mode:'tested'}).length,0);assert.deepEqual(filterEntries(data.entries,{...DEFAULTS,evidence:'creator'}).map(e=>e.id),['gpx-to-fusion','totonoe-skin-retouch']);assert.ok(find('Totonoe Skin Retouch for DaVinci Resolve').evidence.some(e=>e.level==='creator'&&e.source==='https://github.com/subtlesayak/open-resolve-list/issues/1'));for(const e of data.entries)for(const x of e.evidence){assert.match(x.source,/^https:\/\//);assert.ok(Number.isFinite(Date.parse(x.checked_at)));assert.ok(x.field);}assert.ok(find('ARISDA Bridge').evidence.every(e=>e.level==='documented'));});
test('evidence coverage reports seven explicit fields without treating unknowns as supported',()=>{const coverage=evidenceCoverage(find('ARISDA Bridge'));assert.equal(EVIDENCE_FIELDS.length,7);assert.equal(coverage.total,7);assert.equal(coverage.established,coverage.fields.filter(field=>field.known).length);assert.ok(coverage.fields.some(field=>field.key==='installation'&&!field.known));});
test('relevance scoring ranks names and exact tags above description-only matches',()=>{const base={official:false,creator:'Maker',description:'film color workflow',tags:['utility'],id:'a'};const name={...base,name:'Kodak Film',description:'',id:'name'};const tag={...base,name:'Look Tool',tags:['kodak film'],description:'',id:'tag'};const body={...base,name:'Generic Tool',id:'body'};assert.ok(searchScore(name,'kodak film')>searchScore(tag,'kodak film'));assert.ok(searchScore(tag,'kodak film')>searchScore(body,'kodak film'));assert.deepEqual(sortEntries([body,tag,name],'relevance','kodak film').map(e=>e.id),['name','tag','body']);});
test('shared filter URLs round trip independently from comparison state',()=>{const s={...DEFAULTS,q:'captions & speech',platform:'Windows',edition:'Free',sort:'updated'};assert.deepEqual(stateFromUrl('?'+stateToUrl(s)).state,s);assert.equal(stateToUrl({...INITIAL_DEFAULTS}), '');assert.deepEqual(stateFromUrl('?compare=anything').state,INITIAL_DEFAULTS);assert.deepEqual(comparisonFromUrl('?compare=alpha%2Cbeta%2Cgamma%2Cdelta'),['alpha','beta','gamma']);assert.equal(comparisonToUrl(['alpha','beta','gamma','delta']),'alpha,beta,gamma');});
test('comparison requires a shared specific capability, not format or broad task',()=>{const cube=find('3D Cube DCTL and Cube Slice'),film=find('Kodak 2383 PowerGrade'),other=find('YRGB Print Film Emulation PowerGrades');assert.equal(comparableResources(cube,film),false);assert.equal(comparableResources(film,other),true);assert.equal(comparisonCompatible(cube,[film]),false);assert.deepEqual(relatedResources(film,[cube,film,other]).map(e=>e.id),[other.id]);});
test('recorded version changes have release notes, exact old/new values and primary sources',()=>{
 const changelog=fs.readFileSync(new URL('../CHANGELOG.md',import.meta.url),'utf8');
 for(const update of data.updates){
  assert.ok(update.from&&update.to);
  const resource=data.entries.find(entry=>entry.url===update.url||entry.previousUrls?.includes(update.url));
  assert.ok(resource?.history.some(item=>item.from===update.from&&item.to===update.to&&item.release===update.release),'Exact version transitions remain in resource history');
  assert.ok(changelog.includes(update.source));
  assert.ok(data.releases.some(release=>release.version===update.release));
 }
 const baseline=data.releases.find(release=>release.version==='v1.31');
 assert.ok(baseline);
 const historicalVersions=new Set(data.releases.filter(release=>release.date<=baseline.date).map(release=>release.version));
 assert.equal(data.updates.filter(update=>historicalVersions.has(update.release)).length,167,
  'Preserve the version history published through v1.31');
});
test('website generation is deterministic and exposes export and related-resource comparison controls',()=>{const url=new URL('../site/catalogue.json',import.meta.url),before=fs.readFileSync(url,'utf8');buildSite();assert.equal(fs.readFileSync(url,'utf8'),before);const html=fs.readFileSync(new URL('../site/index.html',import.meta.url),'utf8');const script=fs.readFileSync(new URL('../site/app.mjs',import.meta.url),'utf8');assert.match(html,/compare-tray/);assert.match(html,/Compare selected/);assert.match(html,/compare-export/);assert.match(script,/relatedResources/);assert.match(script,/exportComparison/);assert.match(script,/text\/csv/);assert.match(html,/name="processing"/);assert.equal(relativeDate('2026-08-07',new Date('2026-09-07')),'1 month back');});
test('individual resource page uses the per-resource API without publishing private data',()=>{const html=fs.readFileSync(new URL('../site/resource.html',import.meta.url),'utf8');const script=fs.readFileSync(new URL('../site/resource.mjs',import.meta.url),'utf8');assert.match(html,/resource\.mjs/);assert.match(script,/createDetailLoader/);assert.match(script,/canonical/);assert.match(script,/resourceView/);assert.doesNotMatch(script,/C:\\\\Users|D:\\\\Projects|gmail_draft_id|contact_email/);});
test('static resource directories expose canonical SEO pages without private data',()=>{const sample=data.entries[0],root=new URL('../site/resource/',import.meta.url),file=new URL(`${sample.id}/index.html`,root),html=fs.readFileSync(file,'utf8');assert.equal(fs.readdirSync(root).length,570);assert.match(html,new RegExp(`<h1>${sample.name.replace(/[.*+?^${}()|[\\]\\\\]/g,'\\\\$&')}</h1>`));assert.match(html,/application\/ld\+json/);assert.match(html,/rel="canonical"/);assert.match(html,/Sources and limitations/);assert.doesNotMatch(html,/C:\\\\Users|D:\\\\Projects|gmail_draft_id|contact_email/);for(const entry of data.entries){const page=fs.readFileSync(new URL(`${entry.id}/index.html`,root),'utf8');assert.match(page,/<h1>[^<]+<\/h1>/,entry.id);assert.match(page,/rel="canonical"/,entry.id);assert.doesNotMatch(page,/C:\\\\Users|D:\\\\Projects|gmail_draft_id|contact_email/,entry.id);}});
test('machine-readable resource feed is deterministic and canonical-ID based',()=>{const feed=JSON.parse(fs.readFileSync(new URL('../site/resources.json',import.meta.url)));const indexHtml=fs.readFileSync(new URL('../site/index.html',import.meta.url),'utf8');const resourceHtml=fs.readFileSync(new URL('../site/resource.html',import.meta.url),'utf8');assert.equal(feed.schema_version,1);assert.equal(feed.resources.length,570);assert.equal(new Set(feed.resources.map(entry=>entry.id)).size,570);assert.ok(feed.resources.every(entry=>entry.kind&&entry.url.startsWith('https://')&&entry.description));assert.match(indexHtml,/rel="alternate" type="application\/json" href="resources\.json"/);assert.match(resourceHtml,/rel="alternate" type="application\/json" href="resources\.json"/);assert.doesNotMatch(JSON.stringify(feed),/C:\\\\Users|D:\\\\Projects|gmail_draft_id|contact_email/);});
test('static API, RSS and sitemap outputs are deterministic and source-backed',()=>{const api=JSON.parse(fs.readFileSync(new URL('../site/api/v1/resources.json',import.meta.url)));const detail=JSON.parse(fs.readFileSync(new URL('../site/api/v1/resources/36-cinematic-film-titles.json',import.meta.url)));const categories=JSON.parse(fs.readFileSync(new URL('../site/api/v1/categories.json',import.meta.url)));const tasks=JSON.parse(fs.readFileSync(new URL('../site/api/v1/tasks.json',import.meta.url)));const releases=JSON.parse(fs.readFileSync(new URL('../site/api/v1/releases.json',import.meta.url)));const rss=fs.readFileSync(new URL('../site/feed.xml',import.meta.url),'utf8');const sitemap=fs.readFileSync(new URL('../site/sitemap.xml',import.meta.url),'utf8');const robots=fs.readFileSync(new URL('../site/robots.txt',import.meta.url),'utf8');assert.equal(api.resources.length,data.entries.length);assert.equal(detail.resource.id,'36-cinematic-film-titles');assert.ok(detail.resource.history);assert.ok(categories.categories.length>0);assert.equal(tasks.tasks.length,Object.keys(INITIAL_DEFAULTS).includes('q')?10:10);assert.ok(releases.releases.length>0);assert.match(rss,/^<\?xml version="1\.0" encoding="UTF-8"\?>/);assert.match(rss,/<rss version="2\.0">/);assert.doesNotMatch(rss,/\r/,'The generated RSS must use LF line endings');const creatorPages=fs.readdirSync(new URL('../site/creator/',import.meta.url)).length;const recipes=JSON.parse(fs.readFileSync(new URL('../data/workflows.json',import.meta.url),'utf8')).recipes;assert.equal((sitemap.match(/<loc>/g)||[]).length,api.resources.length+6+recipes.length+creatorPages);for(const recipe of recipes)assert.ok(sitemap.includes('workflow/'+recipe.id+'/'));assert.ok(sitemap.includes("about.html"));assert.ok(sitemap.includes("updates.html"));assert.match(sitemap,/resource\/36-cinematic-film-titles\//);assert.match(robots,/Sitemap: https:\/\/subtlesayak\.github\.io\/open-resolve-list\/sitemap\.xml/);assert.doesNotMatch(JSON.stringify({api,detail,categories,tasks,releases,rss,sitemap,robots}),/C:\\\\Users|D:\\\\Projects|gmail_draft_id|contact_email/);});
test('local rebuild entry point is explicit and publication-free',()=>{const script=fs.readFileSync(new URL('./rebuild.mjs',import.meta.url),'utf8');assert.match(script,/validate-resources\.mjs/);assert.match(script,/build-catalogue\.mjs/);assert.match(script,/build-site\.mjs/);assert.match(script,/No publishing or upload/);assert.doesNotMatch(script,/git push|gh release|workflow_dispatch/);});
test('local preview server is dependency-free, loopback-only and path-safe',()=>{const script=fs.readFileSync(new URL('./serve-site.mjs',import.meta.url),'utf8');assert.match(script,/127\.0\.0\.1/);assert.match(script,/path\.resolve/);assert.match(script,/startsWith\(root\+path\.sep\)/);assert.match(script,/RESOLVE_SITE_PORT/);assert.doesNotMatch(script,/fetch\(|git push|workflow_dispatch/);});
test('local HTTP smoke command stays loopback-only and checks static routes',()=>{const script=fs.readFileSync(new URL('./site-smoke.mjs',import.meta.url),'utf8');assert.match(script,/127\.0\.0\.1/);assert.match(script,/catalogue\.json/);assert.match(script,/resource\/36-cinematic-film-titles/);assert.match(script,/%2e%2e\/package\.json/);assert.doesNotMatch(script,/https?:\/\/(?!127\.0\.0\.1)/);});
test('browser smoke command exercises real local rendering without external side effects',()=>{const script=fs.readFileSync(new URL('./browser-smoke.mjs',import.meta.url),'utf8');assert.match(script,/playwright/);assert.match(script,/127\.0\.0\.1/);assert.match(script,/networkidle/);assert.match(script,/Search tools/);assert.match(script,/36-cinematic-film-titles/);assert.doesNotMatch(script,/git push|workflow_dispatch|fetch\(['"]https?:\/\/(?!analytics\.example)/);});
test('maintenance, deployment and hosted browser workflows preserve local evidence boundaries',()=>{const maintenance=fs.readFileSync(new URL('../.github/workflows/maintenance.yml',import.meta.url),'utf8');const pages=fs.readFileSync(new URL('../.github/workflows/pages.yml',import.meta.url),'utf8');const browser=fs.readFileSync(new URL('../.github/workflows/browser.yml',import.meta.url),'utf8');const summary=fs.readFileSync(new URL('./maintenance-summary.mjs',import.meta.url),'utf8');assert.match(maintenance,/schedule:/);assert.match(maintenance,/check-updates\.mjs --external/);assert.match(maintenance,/GITHUB_STEP_SUMMARY/);assert.doesNotMatch(maintenance,/upload-artifact|git push/);assert.match(pages,/push:/);assert.match(pages,/data\/\*\*/);const image=browser.match(/image: mcr\.microsoft\.com\/playwright:v([^\s]+)-noble/);assert.ok(image,'Use the preinstalled browser image');assert.equal(image[1],JSON.parse(fs.readFileSync(new URL('../package-lock.json',import.meta.url),'utf8')).packages['node_modules/playwright'].version);assert.match(browser,/--user 1001/);assert.match(browser,/Check browser image matches installed Playwright/);assert.doesNotMatch(browser,/playwright install --with-deps/);assert.match(browser,/site-a11y\.test\.mjs/);assert.match(summary,/Raw captures remain local to the runner/);});
test('taxonomy review helper is conservative and records unresolved decisions explicitly',()=>{const script=fs.readFileSync(new URL('./review-kinds.mjs',import.meta.url),'utf8');assert.match(script,/loadCanonicalResources/);assert.match(script,/manual taxonomy review required/);assert.match(script,/--json/);assert.match(script,/retain-other/);assert.match(script,/--write-report/);});
test('approved taxonomy review mappings are explicit and limited to previously unresolved records',()=>{const script=fs.readFileSync(new URL('./apply-kind-review.mjs',import.meta.url),'utf8');assert.match(script,/APPROVED_KIND_REVIEW/);assert.match(script,/only the maintained record description\/source URL/);assert.match(script,/process\.argv\.includes\('--apply'\)/);assert.doesNotMatch(script,/fetch\(|https?:\/\/[^'"`]+\//);});
test('dependency-free npm scripts expose local build and validation only',()=>{const pkg=JSON.parse(fs.readFileSync(new URL('../package.json',import.meta.url)));assert.equal(pkg.private,true);assert.equal(pkg.dependencies,undefined);assert.equal(pkg.scripts.build,'node scripts/rebuild.mjs');assert.match(pkg.scripts.validate,/validate-resources\.mjs/);assert.doesNotMatch(JSON.stringify(pkg),/publish|deploy|push|upload/);});
test('resource draft helper is interactive, explicit, conservative and non-mutating',()=>{const script=fs.readFileSync(new URL('./add-resource.mjs',import.meta.url),'utf8');assert.match(script,/readline\/promises/);assert.match(script,/allowedKinds/);assert.match(script,/https:/);assert.match(script,/review_markers/);assert.match(script,/console\.log\(JSON\.stringify/);assert.doesNotMatch(script,/writeFile|fetch\(|git push|workflow_dispatch/);});

test('All editions is the default; explicit Free excludes Studio and includes unknown requirements',()=>{
 const entries=[fixture('Free','audio','macOS','Free'),fixture('Studio','audio','macOS','Studio'),fixture('Unknown','audio','macOS')];
 assert.equal(INITIAL_DEFAULTS.edition,'');
 const state={...INITIAL_DEFAULTS,edition:'Free',sort:'stars'};
 assert.deepEqual(filterEntries(entries,state).map(e=>e.name),['Free','Unknown']);
 assert.deepEqual(filterEntries(entries,{...state,edition:'Studio'}).map(e=>e.name),['Free','Studio','Unknown']);
 assert.deepEqual(facetCounts(entries,state,'edition',['Free','Studio']),{Free:2,Studio:3});
 assert.deepEqual(stateFromUrl('?'+stateToUrl(state)).state,state);
 for(const query of ['', '?edition=', '?edition=unknown', '?editionUnknown=include'])assert.equal(stateFromUrl(query).state.edition,'');
 assert.equal(filterEntries(entries,{...state,resolve:'21'}).length,0);
 const html=fs.readFileSync(new URL('../site/index.html',import.meta.url),'utf8');
 assert.doesNotMatch(html,/edition-help|edition-unknown-control|name="editionUnknown"/);
 const select=html.match(/<select name="edition"[\s\S]*?<\/select>/)[0];
 assert.equal((select.match(/<option/g)||[]).length,3);
 assert.ok(!filterEntries(data.entries,state).some(e=>e.name==='NamiColor'));
 assert.ok(filterEntries(data.entries,{...state,edition:'Studio'}).some(e=>e.name==='NamiColor'));
 assert.equal(filterEntries([find('Map Engine')],{...state,resolve:'21'}).length,0);
 assert.equal(filterEntries([find('Map Engine')],{...state,edition:'Studio',resolve:'21'}).length,1);
});

test('Studio includes Free-compatible tools without relaxing platform or explicit Studio version ranges',()=>{
 const entries=[fixture('Free tool','audio','macOS','Free',{edition:'Free',min:'19',max:'20'}),fixture('Studio tool','audio','macOS','Studio')];
 assert.equal(filterEntries(entries,{...DEFAULTS,edition:'Studio'}).length,2);
 assert.equal(filterEntries(entries,{...DEFAULTS,edition:'Free'}).length,1);
 assert.equal(filterEntries(entries,{...DEFAULTS,edition:'Studio',platform:'Windows'}).length,0);
 assert.equal(matchesVersion(entries[0],'20','Studio'),true);
 assert.equal(matchesVersion(entries[0],'21','Studio'),false);
 const explicit={requirements:{resolve:[{edition:'Free',min:'19'},{edition:'Studio',min:'20',max:'20'}]}};
 assert.equal(matchesVersion(explicit,'21','Studio'),false);
});

test('BMD changelogs provide complete change lists and separate version-specific official links',()=>{
 const resolve=data.updates.find(e=>e.name==='DaVinci Resolve / Studio'&&e.to==='21.1'),fusion=data.updates.find(e=>e.name==='Fusion Studio'&&e.to==='21.1');
 assert.equal(resolve.changes.length,8);assert.equal(fusion.changes.length,5);
 assert.equal(resolve.changelogs.length,2);assert.equal(fusion.changelogs.length,1);
 for(const update of [resolve,fusion])for(const note of update.changelogs){assert.match(note.url,/^https:\/\/www\.blackmagicdesign\.com\/support\/readme\/[a-f0-9]+$/);assert.ok(note.label.includes(update.to));}
 assert.ok(resolve.changes.some(x=>x.includes('scripting')&&x.includes('Studio')));
 assert.deepEqual(data.entries.find(e=>e.url===resolve.url).history.find(h=>h.to===resolve.to).changelogs,resolve.changelogs);
});

test('every entry has curated hidden search tags and matching source records',()=>{
 const tags=JSON.parse(fs.readFileSync(new URL('../data/search-tags.json',import.meta.url),'utf8'));
 assert.equal(tags.entries.length,data.entries.length);
 assert.equal(new Set(tags.entries.map(e=>e.url)).size,data.entries.length);
 for(const e of data.entries){const row=tags.entries.find(t=>t.url===e.url);assert.ok(row);assert.deepEqual(e.tags,row.tags);assert.ok(e.tags.length>=2);assert.equal(new Set(e.tags).size,e.tags.length);}
});
test('creator directory keeps official training, educators and tool creators in separate groups',()=>{
 const html=fs.readFileSync(new URL('../site/creators.html',import.meta.url),'utf8');
 assert.match(html,/Official Blackmagic Design training/);
 assert.match(html,/Educators and YouTube creators/);
 assert.match(html,/Tool creators/);
 assert.match(html,/Team 2 Films/);
 assert.match(html,/class="github-link"[^>]*>GitHub/);
 assert.match(html,/GitHub ↗<\/a><a class="submit-link"/);
});
test('search finds editorial concepts and spelling variants without broad category false positives',()=>{
 const results=q=>filterEntries(data.entries,{...DEFAULTS,edition:'Studio',q}).map(e=>e.name);
 for(const name of ['CinePrint35','Filmbox Pro','Dehancer Pro','C.R.A.F.T. PowerGrade'])assert.ok(results('Kodak').includes(name));
 assert.ok(!results('Kodak').includes('utility-dctls'));
 assert.ok(results('film').includes('utility-dctls')); // Category/task terms are searchable; exact tags still rank higher.
 assert.ok(results('colour grading').includes('CinePrint35'));
 assert.deepEqual(results('colour grading'),results('color grading'));
 assert.deepEqual(results('Fujifilm'),results('Fuji'));
 assert.deepEqual(results('black & white'),results('monochrome'));
 assert.deepEqual(results('subtitles'),results('captions'));
 assert.ok(results('skin retouching').includes('SkinCorrector'));
 assert.ok(results('noise reduction').includes('Oidn Denoiser'));
 assert.ok(results('backup').includes('PostSync'));
 assert.equal(normalizeSearch('  COLOUR—Gráding '),'color grading');
 const namicolor=find('NamiColor');assert.equal(filterEntries([namicolor],{...INITIAL_DEFAULTS,edition:'Free',q:'film scanning'}).length,0);
 assert.equal(filterEntries([namicolor],{...INITIAL_DEFAULTS,edition:'Studio',q:'film scanning'}).length,1);
});
