/* Ferry library creator: the LinkedIn post builder and the library home. Templates live in templates.js (window.PBT).
   The post is the interface: every page sits on the canvas at a readable size, you type on it,
   you drag pictures onto it, and a LinkedIn preview shows it as people will see it. */
{
const {GROUNDS, SIZES, T, BYID, FAMILIES, STARTERS, esc, word, FREE} = window.PBT;
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const clone = o => JSON.parse(JSON.stringify(o));
const uid = () => Math.random().toString(36).slice(2,10);
const KEY = "ferry-pb-v1";

const ICONS = {
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  back:'<path d="M15 6l-6 6 6 6"/>', undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 010 10h-3"/>', redo:'<path d="M15 14l5-5-5-5"/><path d="M20 9H9a5 5 0 000 10h3"/>',
  export:'<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 19h16"/>', plus:'<path d="M12 5v14M5 12h14"/>', copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 00-2-2H5a2 2 0 00-2 2v9a2 2 0 002 2h3"/>',
  trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>', up:'<path d="M6 15l6-6 6 6"/>', down:'<path d="M6 9l6 6 6-6"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>',
  spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/>', ext:'<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/>', drag:'<circle cx="9" cy="6" r="1.2"/><circle cx="15" cy="6" r="1.2"/><circle cx="9" cy="12" r="1.2"/><circle cx="15" cy="12" r="1.2"/><circle cx="9" cy="18" r="1.2"/><circle cx="15" cy="18" r="1.2"/>',
  box:'<rect x="4" y="5" width="16" height="14" rx="3"/>', type:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
  check:'<path d="M5 12l5 5 9-10"/>', warn:'<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/>', img:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
  upload:'<path d="M12 21V9M7 14l5-5 5 5"/><path d="M4 5h16"/>', left:'<path d="M15 6l-6 6 6 6"/>', right:'<path d="M9 6l6 6-6 6"/>',
  layout:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 10h18M10 10v11"/>', eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  cube:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>', star:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
  grid:'<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
  zoom:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5M11 8v6M8 11h6"/>', move:'<path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/>',
  dots:'<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>', like:'<path d="M7 10v10H4V10zM7 10l4-7c1.5 0 2.5 1 2.2 2.6L12.6 9H19a2 2 0 012 2.3l-1.3 6.8A2 2 0 0117.7 20H7"/>',
  video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>', comment:'<path d="M4 5h16v11H9l-5 4z"/>', repost:'<path d="M7 7h11l-3-3M17 17H6l3 3"/>', send:'<path d="M21 3L3 10l7 3 3 7z"/>', globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'
};
Object.assign(ICONS, {
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.8a3.5 3.5 0 010 6.4M18 14.8c2 .7 3.2 2.4 3.6 5.2"/>',
  heart:'<path d="M12 20s-8-4.8-8-10.5A4.5 4.5 0 0112 7a4.5 4.5 0 018 2.5C20 15.2 12 20 12 20z"/>',
  calendar:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M2 20h20"/>',
  layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  link:'<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>'
});
const ic = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]||""}</svg>`;

/* ---------------- state ---------------- */
let LIB = [], LIBMAP = {}, UPL = {}, POSTS = [], post = null, act = 0, view = "home";
let hist = [], redo = [], base = null, commitT = null, saveT = null, checkT = null, markT = null;
let sel = null;            // what is selected on the canvas: {pid, kind:"tx"|"im"|"cx", key}
let drawer = "layouts", sc = .5, overview = false, chkI = 0, dragItem = null, q = "";
const OVER = {};           // page id -> keys whose text is too long
let DL = null;
try{ if(window.claude && window.claude.use) window.claude.use("downloads").then(d => { DL = d; }).catch(()=>{}); }catch(e){}

let UPK = {};             // upload id -> {kind:"video", poster, dur, w, h}
window.PB_VID = v => !!(v && v.up && UPK[v.up] && UPK[v.up].kind === "video");
window.PB_POSTER = v => (v && v.up && UPK[v.up]) ? UPK[v.up].poster : null;
function loadUploads(raw){ UPL = {}; UPK = {}; Object.entries(raw||{}).forEach(([k, v]) => {
  if(v && typeof v === "object" && v.blob){ UPL[k] = URL.createObjectURL(v.blob); UPK[k] = {kind:"video", poster:v.poster, dur:v.dur, w:v.w, h:v.h}; } else UPL[k] = v; }); }
const upThumb = k => UPK[k] ? UPK[k].poster : UPL[k];
window.PB_SRC = v => { if(!v) return null; if(v.up) return UPL[v.up] || null; const it = LIBMAP[v.id]; return it ? it.src : null; };

/* ---------------- storage ---------------- */
function load(){ try{ const d = JSON.parse(localStorage.getItem(KEY)||"null"); if(d && Array.isArray(d.posts)) POSTS = d.posts; }catch(e){} }
function dropEmptyOptional(p, root){ try{ fieldsOf(p).filter(f => f.type === "img" && f.optional && !getP(p.d, f.k)).forEach(f => $$(`.im.ph[data-i="${f.k}"]`, root).forEach(e => e.remove())); }catch(e){} }
document.addEventListener("click", e => {
  const el = e.target.closest && e.target.closest("#canvas .tx[data-k]"); if(!el || !el.isContentEditable) return;
  const sl = getSelection(); if(!sl.isCollapsed || !sl.anchorNode || sl.anchorNode.nodeType !== 3) return;
  const node = sl.anchorNode, txt = node.textContent, at = sl.anchorOffset, a = txt.lastIndexOf("[", at), b = txt.indexOf("]", Math.max(0, at - 1));
  if(a >= 0 && b > a && b >= at - 1 && txt.slice(a, b).indexOf("]") < 0 && b - a < 120){ const r = document.createRange(); r.setStart(node, a); r.setEnd(node, b + 1); sl.removeAllRanges(); sl.addRange(r); }
});
function saveNow(){ clearTimeout(saveT); try{ localStorage.setItem(KEY, JSON.stringify({posts:POSTS})); }catch(e){} }
addEventListener("beforeunload", () => { try{ if(view === "editor" && typeof flush === "function") flush(); }catch(e){} saveNow(); });
document.addEventListener("visibilitychange", () => { if(document.hidden) saveNow(); });
function persist(){ clearTimeout(saveT); saveT = setTimeout(()=>{ try{ localStorage.setItem(KEY, JSON.stringify({posts:POSTS})); }catch(e){ toast("This browser couldn’t save the draft. Download before you close the tab."); } }, 300); }
let idb = null;
function idbOpen(){ return new Promise(res => { try{ const r = indexedDB.open("ferry-pb", 1); r.onupgradeneeded = () => r.result.createObjectStore("up"); r.onsuccess = () => { idb = r.result; res(); }; r.onerror = () => res(); }catch(e){ res(); } }); }
function idbPut(k, v){ return new Promise(res => { if(!idb) return res(); try{ const t = idb.transaction("up","readwrite"); t.objectStore("up").put(v,k); t.oncomplete = res; t.onerror = res; }catch(e){ res(); } }); }
function idbAll(){ return new Promise(res => { if(!idb) return res({}); try{ const out = {}, t = idb.transaction("up"), s = t.objectStore("up"); const rq = s.openCursor(); rq.onsuccess = () => { const c = rq.result; if(c){ out[c.key] = c.value; c.continue(); } else res(out); }; rq.onerror = () => res(out); }catch(e){ res({}); } }); }
const flag = (k, v) => { try{ if(v === undefined) return localStorage.getItem("ferry-pb-"+k); localStorage.setItem("ferry-pb-"+k, v); }catch(e){ return null; } };

/* ---------------- data ---------------- */
const getP = (o, p) => p.split(".").reduce((a,k) => a==null ? a : a[k], o);
function setP(o, p, v){ const ks = p.split("."); let a = o; ks.slice(0,-1).forEach(k => { if(a[k]==null) a[k] = {}; a = a[k]; }); a[ks[ks.length-1]] = v; }
function newPage(tplId, v, d){ const t = BYID[tplId]; v = v||t.variants[0][0]; return {id:uid(), tpl:tplId, v, d:Object.assign(clone(t.sample), t.vsample && t.vsample[v] ? clone(t.vsample[v]) : {}, d?clone(d):{}), grid:null}; }
function newPost(starter, ground, v){
  const s = STARTERS.find(x => x.id === starter);
  const np = {id:uid(), name:s.name, starter:s.id, ground:ground||"ink", caption:"", updated:Date.now(), pages:s.pages.map((p, i) => newPage(p.tpl, i === 0 && v ? v : p.v, p.d))};
  np._orig = JSON.stringify(np.pages); np._origName = np.name; np._origGround = np.ground; return np;
}
const tplOf = p => BYID[p.tpl];
const moving = p => !!(p && p.motion && tplOf(p).motion);
function pageHasVideo(p){ let f = false; (function walk(o){ if(f || !o || typeof o !== "object") return; if(o.up && UPK[o.up] && UPK[o.up].kind === "video"){ f = true; return; } Object.values(o).forEach(walk); })(p.d); return f; }
const videoable = p => !!p && !/^link/.test(tplOf(p).size) && (pageHasVideo(p) || moving(p));
const sizeOf = p => SIZES[tplOf(p).size];
// only 4:5 posts become carousels; link previews and 16:9 cards are always one image
const canPage = () => ["post","square"].includes(tplOf(post.pages[0]).size);
const isFree = p => !!(p && tplOf(p).free);
const FREE_TPL = {post:"free", square:"free-square", link:"free-link", wide:"free-wide"};
const wideSize = size => size === "link" || size === "wide";
function freePage(size, presetId){ const pr = FREE.PRESETS.find(x => x.id === presetId) || FREE.PRESETS[0]; const pg = newPage(FREE_TPL[size], "free"); pg.d = Object.assign({logo:"tl", valign:"top", align:"left"}, clone(pr.make(wideSize(size)))); return pg; }
const pageById = id => post.pages.find(p => p.id === id);
const idxOf = id => post.pages.findIndex(p => p.id === id);
function showGrid(p){ if(p.grid!=null) return p.grid; const g = tplOf(p).grid; return typeof g === "function" ? g(p.v) : !!g; }
function fieldsOf(p){ const t = tplOf(p); const fs = typeof t.fields === "function" ? t.fields(p.d) : t.fields;
  const ex = t.free ? [] : (p.d.ex || []).flatMap((it, i) => FREE.itemFields(it, "ex."+i));
  return fs.filter(f => !f.only || f.only.includes(p.v)).concat(ex); }
function fieldByPath(p, path){
  const all = fieldsOf(p), exact = all.find(f => f.k === path); if(exact) return exact;
  const ks = path.split("."); const f = all.find(f => f.k === ks[0]); if(!f) return null;
  if(f.type === "list" && ks.length >= 3) return Object.assign({list:f}, f.item.find(x => x.k === ks[2]) || {});
  return f;
}
const noun = f => (f.add || "Add item").replace(/^add (a |an |another )?/i, "");
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

/* ---------------- rendering ---------------- */
function pageHTML(p, ground){
  const t = tplOf(p), S = sizeOf(p), G = GROUNDS[ground||post.ground];
  const g = Object.assign({}, G, {noGrid:!showGrid(p)});
  let inner = t.html(p.d, p.v, g);
  if(!t.free) inner = unitize(inner + extrasHTML(p, S), p);
  if(g.noGrid) inner = inner.replace(/<svg class="a grid"[\s\S]*?<\/svg>/g, "");
  const hasOwn = /class="a grid"/.test(t.html.toString());
  const gridSvg = (!g.noGrid && !hasOwn) ? gridFull(g, S) : "";
  const vars = `--bg:${G.bg};--fg:${G.fg};--card:${G.card};--card2:${G.card2};--ph:${G.ph};--ctaBg:${G.ctaBg};--ctaFg:${G.ctaFg};`;
  return `<div class="pg${moving(p) && !window.PB_STATIC ? " mv" : ""}" data-pid="${p.id}" style="width:${S.w}px;height:${S.h}px;${vars}">${gridSvg}${inner}</div>`;
}
function extrasHTML(p, S){
  const ex = p.d.ex || []; if(!ex.length) return "";
  const k = FREE.TYPE_K[tplOf(p).size] || 1, kk = Math.max(.62, k);
  return ex.map((it, i) => { const media = it.t === "image" || it.t === "object";
    return `<div class="a xb" data-x="${i}" style="left:${it.x}px;top:${it.y}px;width:${it.w}px;${media ? `height:${it.h}px;` : ""}${tplOf(p).card ? `color:${tplOf(p).card};` : ""}display:flex;flex-direction:column;z-index:3">${FREE.blockHTML(it, "ex."+i, k, kk, false, false)}</div>`; }).join("");
}
/* Template pieces move in a guided way: up or down past their neighbour, in a column or full width,
   and to the other column. The template's own geometry is read from each piece's inline style. */
const GUTTER = 40;
function gridOf(p){ const S = sizeOf(p), pad = tplOf(p).pad || FREE.PAD[tplOf(p).size] || 60, span = S.w - pad*2; return {S, pad, span, colW:Math.round((span - GUTTER)/2)}; }
function geoOf(st, S){
  const px = v => v && /px$/.test(v) ? parseFloat(v) : null;
  const L = px(st.left), R = px(st.right), W = px(st.width), T = px(st.top), H = px(st.height), B = px(st.bottom);
  if(L == null) return null; const w = W != null ? W : R != null ? S.w - L - R : null; if(w == null || w <= 0) return null;
  return {L, w, T, h:H != null ? H : (T != null && B != null ? S.h - T - B : null)};
}
// what the template does with a piece: a photo runs edge to edge, sits inside the margins (lined up with the text)
// or takes half; words run across the text area or take half. And which side it sits on.
function nativeOf(g, G, media){
  const {S, pad, span} = G, mid = g.L + g.w/2;
  const edge = g.L <= 10 && g.L + g.w >= S.w - 10;
  const mode = media ? (edge ? "full" : g.w >= span * .8 ? "wide" : "col") : (g.w >= span * .7 ? "full" : "col");
  return {mode, side:Math.abs(mid - S.w/2) < 50 ? "c" : mid < S.w/2 ? "l" : "r"};
}
// where a piece goes for a chosen width and side
function placeOf(g, G, media, nat, mode, side){
  const {S, pad, span, colW} = G;
  if(mode === "full") return media ? {L:0, w:S.w} : {L:pad, w:span};
  if(mode === "wide") return {L:pad, w:span};
  if(nat.mode === "col" && side === nat.side) return {L:g.L, w:g.w};
  if(nat.mode === "col" && nat.side !== "c" && side !== "c") return {L:S.w - g.L - g.w, w:g.w};
  const w = nat.mode === "col" ? Math.min(colW, g.w) : colW;
  return {L:side === "r" ? S.w - pad - w : side === "c" ? Math.round((S.w - w)/2) : pad, w};
}
// a photo that leaves the edges keeps clear of the top and bottom edges too
function vertOf(g, G, mode, clear){
  const {S, pad} = G; let T = g.T, h = g.h; if(T == null || h == null || mode === "full") return {T, h};
  if(T <= 2){ T = clear || pad; h = Math.max(120, g.T + g.h - T); }
  if(T + h >= S.h - 2) h = Math.max(120, S.h - pad - T);
  return {T, h};
}
const OBJ_SIZES = [["S",.6],["M",.8],["L",1]];
const isObj = el => !!el && el.matches(".im") && (el.dataset.fitMode === "contain" || el.classList.contains("ph-line"));
const isPhoto = el => !!el && el.matches(".im") && !isObj(el);
// something the design right-aligns in the right column reads left-aligned once it moves
function alignLeft(el){
  [el, ...el.querySelectorAll("[style]")].forEach(x => { if(x.style.justifyContent === "flex-end") x.style.justifyContent = "flex-start"; if(x.style.textAlign === "right") x.style.textAlign = "left"; });
}
function unitize(html, p){
  const tw = p.tw || {}, box = document.createElement("div"); box.innerHTML = html; const seen = {}, G = gridOf(p); let inset = false;
  // a photo that leaves the top edge starts below a top logo
  const lg = box.querySelector(":scope>.logo"), lt = lg ? parseFloat(lg.style.top) : NaN, clear = lt < 200 ? Math.round(lt + parseFloat(lg.style.width) * .215 + 44) : G.pad;
  [...box.children].forEach(el => {
    if(!el.classList.contains("a") || el.classList.contains("grid") || el.classList.contains("rings")) return;
    let key = el.classList.contains("logo") ? "logo" : el.dataset.x != null ? "ex."+el.dataset.x : null;
    if(!key){ const k = el.matches("[data-k],[data-i],[data-goto]") ? el : el.querySelector("[data-k],[data-i],[data-goto]"); if(!k) return; key = k.dataset.k || k.dataset.i || k.dataset.goto; }
    seen[key] = (seen[key]||0) + 1; if(seen[key] > 1) key += "#" + seen[key];
    el.dataset.u = key;
    const w = tw[key]; if(!w) return;
    if(w.hide) el.style.display = "none";
    if(w.dx || w.dy) el.style.translate = `${w.dx||0}px ${w.dy||0}px`;
    if(w.t && w.t !== 1) el.style.setProperty("--t", w.t);
    if(w.s && w.s !== 1 && isObj(el)){
      const g = geoOf(el.style, G.S);
      if(g && g.T != null && g.h){ const nw = g.w * w.s, nh = g.h * w.s; Object.assign(el.style, {left:Math.round(g.L + (g.w - nw)/2) + "px", top:Math.round(g.T + (g.h - nh)/2) + "px", width:Math.round(nw) + "px", height:Math.round(nh) + "px", right:"auto", bottom:"auto"}); }
      else el.style.scale = w.s;
    }
    if((w.w || w.side) && !isObj(el)){
      const g = geoOf(el.style, G.S); if(!g) return;
      const media = el.classList.contains("im"), nat = nativeOf(g, G, media);
      const mode = w.w || nat.mode, side = w.side || nat.side, to = placeOf(g, G, media, nat, mode, side);
      el.style.left = to.L + "px"; el.style.width = to.w + "px"; el.style.right = "auto";
      if(media && g.h && nat.mode === "full" && mode !== "full"){
        const v = vertOf(g, G, mode, clear); if(g.T <= 2) inset = true;
        el.style.top = v.T + "px"; el.style.height = v.h + "px"; el.style.bottom = "auto"; el.style.borderRadius = "8px";
      }
      if(!media && nat.side === "r" && !(mode === "col" && side === "r")) alignLeft(el);
    }
  });
  if(inset && lg && lt < 200) lg.style.color = "var(--fg)";
  if(inset) [...box.children].forEach(el => { if(!el.dataset.u && el.style.pointerEvents === "none" && /linear-gradient/.test(el.style.background)) el.remove(); });
  return box.innerHTML;
}
function gridFull(g, S){
  const w=S.w, h=S.h, s=Math.tan(Math.PI/6), step=252; let d="";
  for(let c=-s*w-step; c<h+step; c+=step) d += `M0 ${c.toFixed(1)}L${w} ${(c+s*w).toFixed(1)}M0 ${(c+s*w).toFixed(1)}L${w} ${c.toFixed(1)}`;
  const id = "gf"+uid();
  return `<svg class="a" style="left:0;top:0;width:${w}px;height:${h}px" viewBox="0 0 ${w} ${h}" aria-hidden="true"><g opacity=".3"><path d="${d}" stroke="${g.line}" stroke-opacity="${g.lineOp}" stroke-width="1.5" fill="none"/></g><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g.bg}"/><stop offset=".5" stop-color="${g.bg}" stop-opacity=".55"/><stop offset="1" stop-color="${g.bg}" stop-opacity="0"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#${id})"/></svg>`;
}
function overflowOf(z){
  const kids = [...z.children].filter(k => k.offsetParent !== null || k.getClientRects().length);
  if(!kids.length) return false;
  // an edge-to-edge row reaches past the margin on purpose (negative margins): measure it from where it would sit
  const mt = k => Math.min(0, parseFloat(k.style.marginTop) || 0), mb = k => Math.min(0, parseFloat(k.style.marginBottom) || 0);
  const top = Math.min(...kids.map(k => k.offsetTop - mt(k))), bot = Math.max(...kids.map(k => k.offsetTop + k.offsetHeight + mb(k)));
  if(bot - top > z.clientHeight + 1) return true;
  if(z.scrollWidth > z.clientWidth + 1 && !kids.some(k => (parseFloat(k.style.marginLeft) || 0) < 0)) return true;
  if($$(".card", z).some(c => c.scrollHeight > c.clientHeight + 2)) return true;
  // rows that hug their content can't overflow; only rows sharing out spare space can (glyphs may poke out a few px)
  if($$(".fr.fill,.fr.fill>.fc", z).some(c => c.scrollHeight > c.clientHeight + 8)) return true;
  if($$(".tx", z).some(t => t.scrollWidth > t.clientWidth + 2)) return true;
  return false;
}
function fit(root){
  const over = [];
  $$(".zone[data-fit]", root).forEach(z => {
    let s = 1; z.style.setProperty("--s", "1"); let n = 0;
    while(overflowOf(z) && s > .72 && n++ < 14){ s -= .03; z.style.setProperty("--s", s.toFixed(3)); }
    if(overflowOf(z)){ const k = $("[data-k],[data-goto]", z); over.push(k ? (k.dataset.k || k.dataset.goto.split(",")[0]) : "text"); }
  });
  $$(".tx[style*='nowrap']", root).forEach(t => { if(t.scrollWidth > t.clientWidth + 2 && !over.includes(t.dataset.k)) over.push(t.dataset.k); });
  return over;
}
function thumb(p, w, ground){
  const S = sizeOf(p), s = w / S.w;
  const el = document.createElement("div"); el.className = "thumb"; el.style.width = w+"px"; el.style.height = Math.round(S.h*s)+"px";
  window.PB_STATIC = true; try{ el.innerHTML = pageHTML(p, ground); } finally { window.PB_STATIC = false; } el.firstElementChild.style.transform = `scale(${s})`;
  requestAnimationFrame(() => fit(el));
  return el;
}

/* ================= home ================= */
let homeGround = "ink", homeFam = null, homeTab = "home", homeSize = "post";
// what people come to make, in their words; each opens the designs for it
const TASKS = [["hiring","A job ad","One role, or all of them","users"],["people","Welcome someone","New joiners and team moments","heart"],["events","An event","Where to find us, who is speaking","calendar"],["posts","A number or news","Stats, quotes, launches, articles","chart"],["explainer","An explainer","Ten pages that tell one story","layers"],["links","A link preview","The picture behind a shared link","link"],["all","Something else","Every design, all in one place","grid"]];
/* ================= home: the library creator =================
   One place for everything Ferry makes: posts for LinkedIn, decks for a client, longer documents.
   Sales decks live in deck.html; their drafts are read from the same browser storage so "Carry on" shows everything.
   Each view has its own address (#make/<kind>, #build, #image, #post-<id>) so Back, reload and links land in the same place. */
const DECK_KEY = "ferry-decks-v1";
const DECK_KINDS = [["onepager","One-pager","One page to leave behind after a first call.",1],["intro","Introduction deck","Their problem, what Ferry does, the proof and what happens next.",5],["proposal","Proof of Concept proposal","Scope, timeline, measures, fees, data and terms.",14],["case","Case study","A customer story to send to anyone who asks how it works.",4]];
const DOC_KINDS = [["whitepaper","White paper"],["report","Report"]];
let showAllDrafts = false, homeCameBack = false;
function loadDecks(){ try{ return JSON.parse(localStorage.getItem(DECK_KEY)) || []; }catch(e){ return []; } }
function saveDecks(d){ try{ localStorage.setItem(DECK_KEY, JSON.stringify(d)); }catch(e){} }
const untouchedPost = p => p._orig && JSON.stringify(p.pages) === p._orig && (p.caption||"") === "" && p.name === p._origName && (p._origGround == null || p.ground === p._origGround);
/* where the home is, from the address */
function homeRoute(){ const h = location.hash; let m;
  if((m = /^#make\/(\w+)$/.exec(h)) && (m[1] === "all" || TASKS.some(t => t[0] === m[1]))){ homeFam = m[1]; homeTab = "home"; }
  else if(h === "#build"){ homeFam = null; homeTab = "free"; }
  else if(h === "#image"){ homeFam = null; homeTab = "gen"; }
  else { homeFam = null; homeTab = "home"; if(h && h !== "#missing" && !/^#post-/.test(h)) history.replaceState(null, "", location.pathname + location.search); } }
function goHome(hash){ if(!hash) homeCameBack = true; const url = location.pathname + location.search + (hash || ""); if(location.hash !== (hash || "")) history.pushState(hash ? {sub:1} : null, "", url); homeRoute(); renderHome(); }
addEventListener("popstate", () => { homeCameBack = true; const m = /^#post-(\w+)/.exec(location.hash); if(m && POSTS.find(p => p.id === m[1])){ if(!post || post.id !== m[1]) openPost(m[1], true); return; }
  if(m) history.replaceState(null, "", location.pathname + location.search); if(view === "editor" && typeof flush === "function") flush(); homeRoute(); renderHome(); });

/* some hosts drop the #part when moving between pages, so the deck page is also told what to open through storage */
function toDeck(href){ const h = href.split("#")[1] || ""; try{ localStorage.setItem("ferry-deck-open", JSON.stringify({h, t:Date.now()})); }catch(e){} location.href = href; }
function rowCard({art, title, line, onclick, href, label}){
  const b = document.createElement(href ? "a" : "button"); b.className = "mkrow";
  if(href) b.href = href; else b.type = "button";
  b.setAttribute("aria-label", label || `${title}. ${line}`);
  const a = document.createElement("div"); a.className = "mk-art"; a.setAttribute("aria-hidden", "true"); if(art) a.appendChild(art); b.appendChild(a);
  b.insertAdjacentHTML("beforeend", `<div class="mk-txt"><b>${esc(title)}</b><span>${esc(line)}</span></div>${href ? `<span class="mk-go" aria-hidden="true">${ic("arrow")}</span>` : ""}`);
  if(onclick) b.onclick = onclick;
  else if(href) b.onclick = e => { if(e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); toDeck(href); };
  return b;
}
function miniPost(pages){ const w = document.createElement("div"); w.className = "mk-stack" + (pages.length > 1 ? " multi" : "");
  pages.slice(0, 2).reverse().forEach((p, j, arr) => { const S = sizeOf(p); const th = thumb(p, S.w > S.h ? 92 : 58, homeGround); th.style.setProperty("--k", arr.length-1-j); w.appendChild(th); }); return w; }
function imgArt(src){ const im = document.createElement("img"); im.src = src; im.alt = ""; im.className = "mk-img"; return im; }
function iconArt(name){ const d = document.createElement("div"); d.className = "mk-ico"; d.innerHTML = ic(name); return d; }

function renderHome(){
  view = "home"; post = null;
  const app = $("#app");
  const sub = homeFam ? "fam" : (homeTab === "free" || homeTab === "gen") ? homeTab : null;
  // a design that was only looked at, never changed, isn't a draft
  const before = POSTS.length; POSTS = POSTS.filter(p => !untouchedPost(p)); if(POSTS.length !== before) persist();
  const decks = loadDecks();
  const drafts = POSTS.map(p => ({kind:"post", id:p.id, name:p.name || "Untitled", updated:p.updated || 0, src:p}))
    .concat(decks.map(d => ({kind:"deck", id:d.id, name:d.name || "Untitled", updated:d.updated || 0, src:d})))
    .sort((a,b) => b.updated - a.updated);
  const subName = sub === "fam" ? (homeFam === "all" ? "Every LinkedIn design" : (TASKS.find(t => t[0] === homeFam)||[])[1]) : sub === "free" ? "Build your own post" : sub === "gen" ? "Make an image" : "";
  document.title = sub ? `${subName} · Ferry library creator` : "Ferry library creator";
  app.innerHTML = `<div id="home"><div class="h-wrap">
    <nav class="h-nav" aria-label="Library"><a class="logo-ui" href="index.html" aria-label="Ferry library creator, home">${window.PB_LOGO_UI||""}</a><span class="h-name">Library creator</span>
      ${sub ? `<button type="button" class="btn ghost" id="hBack">${ic("back")}<span>Library</span></button>` : ""}</nav>
    ${sub ? `<div id="hBody"></div>` : `
    <header class="h-top"><h1>What are you making?</h1>
      <p>Posts for LinkedIn, and decks and documents for clients, all in Ferry’s style. Pick one, change the words and pictures, then download it.</p>
      <p class="h-jump">Go to <button type="button" class="linkbtn" data-j="hL">For LinkedIn</button> <button type="button" class="linkbtn" data-j="hC">For a client</button></p></header>
    ${drafts.length ? `<section class="h-sec h-carry" aria-labelledby="hCo"><div class="h-bar"><h2 id="hCo">Carry on</h2><p class="note h-saved">${ic("info")}Saved in this browser only, so they won’t show on another computer.</p></div><div class="drafts dgrid" id="hD"></div>${drafts.length > 3 ? `<button type="button" class="linkbtn h-more" id="hMore" aria-expanded="${showAllDrafts}">${showAllDrafts ? "Show fewer" : `Show all ${drafts.length}`}</button>` : ""}</section>` : ""}
    <div class="h-panels">
      <section class="h-panel" aria-labelledby="hL"><div class="h-head"><h2 id="hL">For LinkedIn</h2><p>Posts and carousels, sized for the feed.</p></div><div class="mklist two" id="hLi"></div>
        <p class="h-also"><button type="button" class="linkbtn" id="hAll">See every LinkedIn design</button></p></section>
      <section class="h-panel" aria-labelledby="hC"><div class="h-head"><h2 id="hC">For a client</h2><p>Decks and one-pagers for one company. Download for PowerPoint or as a PDF.</p></div><div class="mklist" id="hCl"></div>
        <div class="h-docs"><h3>Documents</h3><p>White papers and reports, in Ferry’s white paper style, are coming next.</p></div></section>
    </div>`}
  </div></div>`;
  const lg = $(".h-nav .logo-ui"); if(lg) lg.onclick = e => { e.preventDefault(); goHome(""); };
  const back = $("#hBack"); if(back) back.onclick = () => { if(history.state && history.state.sub) history.back(); else goHome(""); };
  if(sub){ const body = $("#hBody"); if(sub === "fam") homeTemplates(body); if(sub === "free") homeFree(body); if(sub === "gen") renderGen(body, {});
    const h = $("#hBody h2"); if(h){ h.tabIndex = -1; h.focus({preventScroll:true}); } return; }

  $$(".h-jump [data-j]").forEach(b => b.onclick = () => { const h = $("#" + b.dataset.j); h.scrollIntoView({block:"start", behavior:"smooth"}); h.tabIndex = -1; h.focus({preventScroll:true}); });
  const li = $("#hLi");
  TASKS.filter(t => t[0] !== "all").forEach(([k, l, dsc]) => {
    const s = STARTERS.find(x => x.fam === k); if(!s) return;
    const pages = s.pages.map(x => newPage(x.tpl, x.v, x.d)), n = STARTERS.filter(x => x.fam === k).length;
    li.appendChild(rowCard({art:miniPost(pages), title:l, line:`${dsc}. ${n === 1 ? "1 design" : n + " designs"}.`, onclick:() => goHome("#make/" + k)}));
  });
  const fp = freePage("post", (FREE.PRESETS[1] || FREE.PRESETS[0]).id);
  li.appendChild(rowCard({art:miniPost([fp]), title:"Build your own post", line:"Pick a size and a layout, then add titles, photos and more.", onclick:() => goHome("#build")}));
  li.appendChild(rowCard({art:iconArt("img"), title:"Make an image", line:"Describe a picture. Get a prompt to make it in Ferry’s style with an AI image tool.", onclick:() => goHome("#image")}));
  $("#hAll").onclick = () => goHome("#make/all");

  const cl = $("#hCl");
  DECK_KINDS.forEach(([k, l, dsc, n]) => cl.appendChild(rowCard({art:imgArt(`lib/deck/kind-${k}.webp`), title:l, line:n === 1 ? dsc : `${dsc} ${n} pages.`, href:`deck.html#new=${k}`, label:`${l}. ${dsc} Opens the deck maker.`})));

  const hd = $("#hD");
  if(hd){
    const draw = () => { hd.innerHTML = ""; (showAllDrafts ? drafts : drafts.slice(0, 3)).forEach(d => hd.appendChild(draftCard(d))); };
    draw();
    const more = $("#hMore"); if(more) more.onclick = () => { showAllDrafts = !showAllDrafts; more.textContent = showAllDrafts ? "Show fewer" : `Show all ${drafts.length}`; more.setAttribute("aria-expanded", showAllDrafts); draw(); };
  }
  if(homeCameBack){ homeCameBack = false; const h1 = $(".h-top h1"); if(h1){ h1.tabIndex = -1; h1.focus({preventScroll:true}); } }
  if(location.hash === "#missing"){ history.replaceState(null, "", location.pathname + location.search); undoToast("That deck isn’t saved in this browser.", null); }
}
function postTitle(p){
  if(p.name !== p._origName && p.name) return p.name;
  try{ const pg = p.pages[0], t = BYID[pg.tpl]; const fs = fieldsOf(pg).filter(f => f.type !== "img" && f.type !== "list");
    for(const f of fs){ const v = String(getP(pg.d, f.k) || "").trim(); const sample = String(getP(t.sample || {}, f.k) || "").trim();
      if(v && v !== sample && !/\[[^\]]*\]/.test(v)){ let t = v.replace(/\s+/g, " ").slice(0, 60); if(t === t.toUpperCase() && /[A-Z]/.test(t)) t = t[0] + t.slice(1).toLowerCase(); return t; } } }catch(e){}
  return p.name || "Untitled";
}
function draftCard(d){
  const w = document.createElement("div"); w.className = "draft";
  const b = document.createElement(d.kind === "deck" ? "a" : "button"); b.className = "draft-b";
  if(d.kind === "deck"){ b.href = `deck.html#${d.id}`; b.onclick = e => { if(e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); toDeck(`deck.html#${d.id}`); }; } else { b.type = "button"; b.onclick = () => openPost(d.id); }
  let art, what;
  if(d.kind === "post"){ art = document.createElement("div"); art.className = "thumb dthumb"; const S = sizeOf(d.src.pages[0]); art.appendChild(thumb(d.src.pages[0], S.w > S.h ? 120 : 66, d.src.ground)); what = `LinkedIn ${d.src.pages.length > 1 ? `carousel, ${d.src.pages.length} pages` : "post"}`; }
  else { const k = DECK_KINDS.find(x => x[0] === d.src.kind) || DECK_KINDS[0]; art = document.createElement("div"); art.className = "thumb dthumb"; art.appendChild(imgArt(/^data:image\/(jpeg|png);base64,/.test(d.src.thumb || "") && d.src.thumb.length > 1000 ? d.src.thumb : `lib/deck/kind-${k[0]}.webp`)); what = `${k[1]}, ${d.src.pages.length} ${d.src.pages.length === 1 ? "page" : "pages"}`; }
  art.setAttribute("aria-hidden", "true"); b.appendChild(art);
  const nm = d.kind === "deck" ? d.name : postTitle(d.src);
  if(d.kind === "post" && nm !== d.src.name) what = `${d.src.name} · ${what}`;
  b.insertAdjacentHTML("beforeend", `<div><b>${esc(nm)}</b><span>${esc(what)}</span><span>${timeAgo(new Date(d.updated))}</span></div>`);
  b.setAttribute("aria-label", `${nm}, ${what}, edited ${timeAgo(new Date(d.updated))}`);
  const del = document.createElement("button"); del.type = "button"; del.className = "del"; del.title = "Delete"; del.setAttribute("aria-label", `Delete ${nm}`); del.innerHTML = ic("trash");
  del.onclick = () => confirmBox(`Delete “${nm}”?`, "It’s removed from this browser.", "Delete", () => {
    if(d.kind === "post"){ const at = POSTS.indexOf(d.src); POSTS = POSTS.filter(x => x.id !== d.id); persist(); renderHome(); undoToast(`Deleted “${nm}”.`, () => { POSTS.splice(at, 0, d.src); persist(); renderHome(); }); }
    else { const all = loadDecks(), at = all.findIndex(x => x.id === d.id); saveDecks(all.filter(x => x.id !== d.id)); renderHome(); undoToast(`Deleted “${nm}”.`, () => { const a2 = loadDecks(); a2.splice(at, 0, d.src); saveDecks(a2); renderHome(); }); }
  });
  w.append(b, del); return w;
}
function undoToast(t, fn){ $$(".toast").forEach(x => x.remove()); const el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status");
  el.innerHTML = `<span>${esc(t)}</span>`; if(fn){ const u = document.createElement("button"); u.type = "button"; u.className = "toast-act"; u.textContent = "Undo"; u.onclick = () => { el.remove(); fn(); }; el.appendChild(u); }
  document.body.prepend(el); setTimeout(() => el.remove(), 10000); }
const swatchBar = id => `<div class="swatches" id="${id}" role="group" aria-label="Colour">${Object.entries(GROUNDS).map(([k,g]) => `<button type="button" data-g="${k}" aria-pressed="${k===homeGround}" title="${g.name}"><i class="sw" style="background:${g.bg}"></i><span>${g.name}</span></button>`).join("")}</div>`;
function designCard(pages, title, kind, onpick){
  const S = sizeOf(pages[0]);
  const b = document.createElement("button"); b.type = "button"; b.className = "design" + (pages.length > 1 ? " multi" : "") + (S.w > S.h ? " wide" : "");
  b.setAttribute("aria-label", `${title}, ${kind}`);
  const art = document.createElement("div"); art.className = "d-art"; art.setAttribute("aria-hidden", "true");
  const W = S.w > S.h ? 300 : S.w === S.h ? 250 : 236;
  pages.slice(0, 3).reverse().forEach((p, j, arr) => { const th = thumb(p, W, homeGround); th.classList.add("d-pg"); th.style.setProperty("--k", arr.length-1-j); art.appendChild(th); });
  b.appendChild(art);
  b.insertAdjacentHTML("beforeend", `<div class="d-txt"><b>${esc(title)}</b><span>${esc(kind)}</span></div>`);
  b.onclick = onpick; return b;
}
function homeTemplates(body){
  const count = k => STARTERS.filter(s => k === "all" || s.fam === k).length;
  if(!homeFam){
    body.innerHTML = `<section class="h-sec"><h2 class="h-ask">What is it for?</h2>
      <div class="tasks" id="hT">${TASKS.map(([k,l,dsc,i]) => `<button type="button" data-f="${k}">${ic(i)}<span><b>${esc(l)}</b><small>${esc(dsc)}</small></span><em>${count(k)}</em></button>`).join("")}</div></section>`;
    $$("#hT button").forEach(b => b.onclick = () => { homeFam = b.dataset.f; renderHome(); const h = $("#hS"); if(h) h.closest(".h-sec").scrollIntoView({block:"start"}); });
    return;
  }
  const task = TASKS.find(t => t[0] === homeFam) || TASKS[TASKS.length-1];
  body.innerHTML = `<section class="h-sec"><div class="h-bar"><h2>${esc(homeFam === "all" ? "Every LinkedIn design" : task[1])}</h2>
      ${swatchBar("hG")}</div><div class="designs" id="hS"></div></section>`;
  $$("#hG button").forEach(b => b.onclick = () => { homeGround = b.dataset.g; renderHome(); });
  const box = $("#hS");
  STARTERS.filter(s => homeFam === "all" || s.fam === homeFam).forEach(s => {
    // one card per design: its other layouts are a click away in the editor
    const vk = s.pages[0].v, pages = s.pages.map(x => newPage(x.tpl, x.v, x.d)), S = sizeOf(pages[0]);
    const nv = (s.pages.length === 1 && !s.one) ? BYID[s.pages[0].tpl].variants.length : 1;
    let kind = pages.length > 1 ? `${pages.length}-page carousel` : S.w > S.h ? (s.fam === "links" ? `Link preview · ${S.w} × ${S.h}` : `Wide · ${S.w} × ${S.h}`) : "Single image";
    if(nv > 1) kind += ` · ${word(nv)} layouts`;
    if(tplOf(pages[0]).motion) kind += " · can move";
    box.appendChild(designCard(pages, s.name, kind, () => { const np = newPost(s.id, homeGround, vk); POSTS.push(np); persist(); openPost(np.id); }));
  });
}
function homeFree(body){
  body.innerHTML = `<section class="h-sec"><div class="h-bar"><h2>Pick a size, then a starting layout</h2>
      <div class="chips" id="hZ">${FREE.FORMATS.map(([k,,l,dsc]) => `<button type="button" data-z="${k}" aria-pressed="${k===homeSize}" title="${esc(dsc)}">${esc(l)}</button>`).join("")}</div>
      ${swatchBar("hG")}</div>
      <p class="note h-lead">Every layout is only a start. Add or remove rows, switch between one and four columns, move blocks around and pick text sizes. Margins, type and colours stay on brand by themselves.</p>
      <div class="designs" id="hS"></div></section>`;
  $$("#hZ button").forEach(b => b.onclick = () => { homeSize = b.dataset.z; renderHome(); });
  $$("#hG button").forEach(b => b.onclick = () => { homeGround = b.dataset.g; renderHome(); });
  const box = $("#hS"), fmt = FREE.FORMATS.find(f => f[0] === homeSize);
  FREE.PRESETS.forEach(pr => {
    const pg = freePage(homeSize, pr.id);
    box.appendChild(designCard([pg], pr.name, `${fmt[2]} · your own layout`, () => {
      const np = {id:uid(), name:pr.id === "empty" ? "My post" : pr.name, starter:"free", ground:homeGround, caption:"", updated:Date.now(), pages:[freePage(homeSize, pr.id)]}; np._orig = JSON.stringify(np.pages); np._origName = np.name; np._origGround = np.ground;
      POSTS.push(np); persist(); openPost(np.id);
    }));
  });
}
function timeAgo(d){ const s = (Date.now()-d)/1000; if(s<60) return "just now"; if(s<3600) return Math.round(s/60)+" min ago"; if(s<86400) return Math.round(s/3600)+" h ago"; return d.toLocaleDateString(undefined,{day:"numeric",month:"short"}); }

/* ================= editor ================= */
const RAIL = [["layouts","Pages","layout"],["photos","Photos","img"],["objects","Objects","cube"],["icons","Icons","star"],["uploads","Uploads","upload"]];
function openPost(id, fromPop){
  post = POSTS.find(p => p.id === id); if(!post){ history.replaceState(null, "", location.pathname + location.search); homeRoute(); return renderHome(); }
  document.title = `${post.name || "Post"} · Ferry library creator`;
  act = 0; sel = null; hist = []; redo = []; base = JSON.stringify(post); view = "editor"; overview = false; q = "";
  if(location.hash !== "#post-"+id){ if(fromPop) history.replaceState({lib:1}, "", "#post-"+id); else history.pushState({lib:1}, "", "#post-"+id); }
  $("#app").innerHTML = `<div id="editor">
    <header class="e-top">
      <button class="btn ghost" id="eBack" type="button" title="Back to the Library">${ic("back")}<span>Library</span></button>
      <input class="name" id="eName" aria-label="Post name" value="${esc(post.name)}">
      <span class="sp"></span>
      <button class="btn ghost iconbtn" id="eUndo" type="button" title="Undo (⌘Z)" aria-label="Undo">${ic("undo")}</button>
      <button class="btn ghost iconbtn" id="eRedo" type="button" title="Redo (⇧⌘Z)" aria-label="Redo">${ic("redo")}</button>
      <button class="pill ok" id="eChk" type="button"></button>
      <button class="btn ghost" id="ePrev" type="button">${ic("eye")}<span>Preview</span></button>
      <button class="btn" id="eDl" type="button">${ic("export")}<span>Download</span></button>
      <button class="btn primary" id="eCopy" type="button" title="Copy the picture, then paste it into Slack or anywhere else">${ic("copy")}<span>Copy image</span></button>
    </header>
    <nav class="e-rail" aria-label="Add to your post">${RAIL.map(([k,l,i]) => `<button type="button" data-d="${k}">${ic(i)}<span>${l}</span></button>`).join("")}</nav>
    <aside class="e-drawer" id="drawer"></aside>
    <main class="e-main" id="main">
      <div class="e-dock" id="dock"><div id="tb" class="tb" hidden role="toolbar" aria-label="Change what you selected"></div>
        <p class="tip" id="tip">Click any words to type over them. Click anything else to change it.</p></div>
      <div id="canvas" tabindex="-1"></div>
      <div class="e-foot"><span class="sp"></span><span class="note" id="eCount"></span><button class="btn sm" id="eOv" type="button">${ic("grid")}<span>See all pages</span></button></div>
    </main>
  </div>`;
  $("#eBack").onclick = () => { flush(); saveNow(); history.replaceState(null, "", location.pathname + location.search); homeRoute(); homeCameBack = true; renderHome(); };
  $("#eName").oninput = e => { post.name = e.target.value; touch(); };
  $$(".e-rail button").forEach(b => b.onclick = () => { drawer = drawer === b.dataset.d ? null : b.dataset.d; renderDrawer(); });
  $("#eUndo").onclick = undo; $("#eRedo").onclick = redoFn;
  $("#eChk").onclick = nextIssue; $("#ePrev").onclick = openPreview; $("#eCopy").onclick = () => copyImage($("#eCopy")); $("#eDl").onclick = e => openDownload(e);
  $("#eOv").onclick = () => setOverview(!overview);
  if(flag("tip")) $("#tip").hidden = true;
  const cv = $("#canvas");
  cv.addEventListener("scroll", () => placeTb(), {passive:true});
  cv.addEventListener("wheel", e => { if(Math.abs(e.deltaY) > Math.abs(e.deltaX) && !e.ctrlKey){ cv.scrollLeft += e.deltaY; } }, {passive:true});
  new ResizeObserver(() => { layoutCanvas(); placeTb(); }).observe($("#main"));
  if(window.innerWidth < 900) drawer = null;
  renderTop(); renderDrawer(); renderCanvas(); scheduleChecks();
  document.fonts.ready.then(() => { refitAll(); });
}
function renderTop(){
  $$("#eG button").forEach(b => b.setAttribute("aria-pressed", b.dataset.g === post.ground));
  $("#eUndo").disabled = !hist.length; $("#eRedo").disabled = !redo.length;
  const n = post.pages.length; $("#eCount").textContent = n > 1 ? `${n} pages · carousel` : "Single image";
  $("#eOv").hidden = n < 2; if(n < 2 && overview) setOverview(false);
}
function change(){ touch(); renderTop(); scheduleChecks(); }
function touch(){ post.updated = Date.now(); persist(); clearTimeout(commitT); commitT = setTimeout(commit, 450); }
function commit(){ const s = JSON.stringify(post); if(s !== base){ hist.push(base); if(hist.length > 100) hist.shift(); redo = []; base = s; if($("#eUndo")) renderTop(); } }
function flush(){ clearTimeout(commitT); commit(); }
function restore(s){ const o = JSON.parse(s); Object.assign(post, o); post.pages = o.pages; base = s; if(act >= post.pages.length) act = post.pages.length-1; $("#eName").value = post.name; persist(); sel = null; hideTb(); renderTop(); renderCanvas(); renderDrawer(); scheduleChecks(); }
function undo(){ flush(); if(!hist.length) return; redo.push(base); restore(hist.pop()); }
function redoFn(){ if(!redo.length) return; hist.push(base); restore(redo.pop()); }
const hideTip = () => { const t = $("#tip"); if(t && !t.hidden){ t.hidden = true; flag("tip", "1"); } };

/* ---------- canvas: every page, side by side ---------- */
function renderCanvas(){
  const cv = $("#canvas"); if(!cv) return; const keep = cv.scrollLeft;
  cv.innerHTML = ""; cv.classList.toggle("ov", overview);
  post.pages.forEach((p, i) => cv.appendChild(pageCard(p, i)));
  const add = document.createElement("button"); add.type = "button"; add.className = "pc-add"; add.innerHTML = `${ic("plus")}<span>Add a page</span>`;
  add.onclick = () => { setActive(post.pages.length-1); drawer = "layouts"; renderDrawer(); const t = $("#dAdd"); if(t) t.scrollIntoView({block:"start", behavior:"smooth"}); };
  if(canPage()) cv.appendChild(add);
  layoutCanvas(); cv.scrollLeft = keep; markActive(); scheduleChecks();
}
function pageCard(p, i){
  const sec = document.createElement("section"); sec.className = "pc"; sec.dataset.pid = p.id;
  const n = post.pages.length;
  sec.innerHTML = `<div class="pc-h"><span class="pc-n">${n > 1 ? `Page ${i+1}` : "Your post"}</span><span class="sp"></span>
    <button type="button" data-pa="layout" title="Change the layout of this page">${ic("layout")}<span>Layout</span></button>
    ${n > 1 ? `<button type="button" data-pa="left" title="Move earlier" aria-label="Move page ${i+1} earlier" ${i===0?"disabled":""}>${ic("left")}</button><button type="button" data-pa="right" title="Move later" aria-label="Move page ${i+1} later" ${i===n-1?"disabled":""}>${ic("right")}</button>` : ""}
    ${canPage() ? `<button type="button" data-pa="dup" title="Duplicate page" aria-label="Duplicate page ${i+1}">${ic("copy")}</button>` : ""}
    ${n > 1 ? `<button type="button" data-pa="del" title="Delete page" aria-label="Delete page ${i+1}">${ic("trash")}</button>` : ""}</div>
    <div class="pc-s"></div>`;
  fillStage(sec, p);
  return sec;
}
function fillStage(sec, p){
  const st = $(".pc-s", sec); st.innerHTML = pageHTML(p); const pg = st.firstElementChild;
  $$(".tx:not(.cx)", pg).forEach(el => { el.contentEditable = "plaintext-only"; if(el.contentEditable !== "plaintext-only") el.contentEditable = "true"; el.spellcheck = true; });
  pg.style.transform = `scale(${sc})`; pg.style.setProperty("--z", sc);
  const S = sizeOf(p); st.style.width = Math.round(S.w*sc)+"px"; st.style.height = Math.round(S.h*sc)+"px";
  OVER[p.id] = fit(pg);
}
function rerender(p, keepSel){
  const sec = $(`#canvas .pc[data-pid="${p.id}"]`); if(!sec) return renderCanvas();
  fillStage(sec, p); markIssues(); if(keepSel) reselect(); else placeTb();
}
function refitAll(){ if(!post || view === "home") return; post.pages.forEach(p => { const pg = $(`#canvas .pg[data-pid="${p.id}"]`); if(pg) OVER[p.id] = fit(pg); }); scheduleChecks(); }
function layoutCanvas(){
  const cv = $("#canvas"); if(!cv || !post) return;
  const W = cv.clientWidth, H = cv.clientHeight;
  const big = post.pages.reduce((m, p) => { const S = sizeOf(p); return S.h > m.h ? S : m; }, {w:0,h:0});
  const gut = W < 700 ? 40 : 140;
  let s = Math.min((H - 70) / big.h, (W - gut) / big.w, 1);
  if(overview){ const n = post.pages.length; const total = post.pages.reduce((a,p) => a + sizeOf(p).w, 0); s = Math.min(s * .5, (W - 120 - n*28) / (total + big.w*.4)); }
  sc = Math.max(.08, s);
  $$(".pc", cv).forEach(sec => { const p = pageById(sec.dataset.pid); if(!p) return; const S = sizeOf(p), st = $(".pc-s", sec), pg = st.firstElementChild;
    st.style.width = Math.round(S.w*sc)+"px"; st.style.height = Math.round(S.h*sc)+"px"; if(pg){ pg.style.transform = `scale(${sc})`; pg.style.setProperty("--z", sc); } });
  const add = $(".pc-add", cv); if(add){ add.style.height = Math.min(140, Math.round(big.h*sc))+"px"; add.style.width = "104px"; }
  const first = post.pages[0] ? sizeOf(post.pages[0]).w*sc : 0;
  cv.style.paddingInline = overview ? "40px" : `${Math.max(gut/2, (W - first)/2)}px`;
}
function setOverview(on){
  overview = on; sel = null; hideTb(); if(document.activeElement && document.activeElement.isContentEditable) document.activeElement.blur();
  $("#eOv").innerHTML = on ? `${ic("zoom")}<span>Back to full size</span>` : `${ic("grid")}<span>See all pages</span>`;
  $("#canvas").classList.toggle("ov", on); layoutCanvas(); if(!on) scrollToPage(act, false); else $("#canvas").scrollLeft = 0;
}
function ensureVisible(sec){ const cv = $("#canvas"), r = sec.getBoundingClientRect(), c = cv.getBoundingClientRect(); if(!overview && (r.left < c.left - 2 || r.right > c.right + 2)) scrollToPage(idxOf(sec.dataset.pid)); }
function markActive(){ $$("#canvas .pc").forEach((s, i) => s.classList.toggle("on", i === act)); }
function setActive(i){ if(i === act || i < 0) return; act = i; markActive(); if(drawer === "layouts") renderDrawer(); }
function scrollToPage(i, smooth=true){
  const cv = $("#canvas"), sec = $$("#canvas .pc")[i]; if(!cv || !sec) return;
  const left = sec.offsetLeft - (cv.clientWidth - sec.offsetWidth)/2;
  cv.scrollTo({left, behavior: smooth ? "smooth" : "auto"});
}
function pageAct(a, i){
  const pages = post.pages;
  if(a === "layout"){ setActive(i); drawer = "layouts"; renderDrawer(); $("#drawer").scrollTop = 0; return; }
  if(a === "left" && i > 0){ pages.splice(i-1, 0, pages.splice(i,1)[0]); act = i-1; }
  if(a === "right" && i < pages.length-1){ pages.splice(i+1, 0, pages.splice(i,1)[0]); act = i+1; }
  if(a === "dup"){ const c = clone(pages[i]); c.id = uid(); pages.splice(i+1, 0, c); act = i+1; }
  if(a === "del"){ pages.splice(i, 1); act = Math.min(i, pages.length-1); toast("Page deleted. Press ⌘Z to bring it back."); }
  sel = null; hideTb(); change(); renderCanvas(); if(drawer === "layouts") renderDrawer(); if(!overview) scrollToPage(act);
}

/* ---------- typing on the post ---------- */
document.addEventListener("input", e => {
  const el = e.target.closest && e.target.closest("#canvas .tx[data-k]"); if(!el) return;
  const pg = el.closest(".pg"), p = pageById(pg.dataset.pid), t = tplOf(p), k = el.dataset.k;
  let v = el.innerText.replace(/\n$/, "");
  const last = k.split(".").pop(); if(t.computed && t.computed[last]) v = t.computed[last](v);
  setP(p.d, k, v); OVER[p.id] = fit(pg); hideTip(); change(); placeTb();
  clearTimeout(markT); markT = setTimeout(() => { markIssues(); if(sel && sel.kind === "tx" && document.activeElement === el) showTb(); }, 500);
});
document.addEventListener("paste", e => {
  const el = e.target.closest && e.target.closest("#canvas .tx[data-k]"); if(!el || el.contentEditable === "plaintext-only") return;
  e.preventDefault(); document.execCommand("insertText", false, (e.clipboardData||window.clipboardData).getData("text/plain"));
});
document.addEventListener("focusin", e => {
  if(view !== "editor") return;
  const el = e.target.closest && e.target.closest("#canvas .tx[data-k]"); if(!el) return;
  const pg = el.closest(".pg"); setActive(idxOf(pg.dataset.pid));
  sel = {pid:pg.dataset.pid, kind:"tx", key:el.dataset.k}; clearSelMarks(); showTb(); markFreeSel();
});
document.addEventListener("keydown", e => {
  if(view === "preview"){ if(e.key === "Escape" && !$(".menu")) closePreview(); else if(e.key === "Escape") $(".menu").remove(); return; }
  if(view !== "editor") return;
  const typing = e.target.closest && e.target.closest("input,textarea,[contenteditable]");
  const mod = e.metaKey || e.ctrlKey;
  if(mod && e.key.toLowerCase() === "z" && !(typing && e.target.closest("input,textarea"))){ e.preventDefault(); e.shiftKey ? redoFn() : undo(); return; }
  if(e.key === "Escape"){ if($(".modal")){ $(".modal").remove(); return; } if($(".menu")){ $(".menu").remove(); return; } if(sel){ deselect(); if(typing) e.target.blur(); return; } if(overview){ setOverview(false); return; } }
  if(typing || $(".modal")) return;
  const ue = unitEl();
  if(ue && /^Arrow/.test(e.key) && (sel.kind === "im" || sel.kind === "u")){
    e.preventDefault(); const p = pageById(sel.pid);
    const t = e.key === "ArrowUp" ? ["u-up"] : e.key === "ArrowDown" ? ["u-down"] : ["u-side", e.key === "ArrowLeft" ? "l" : "r"];
    if(unitMove(p, ue, t[0], t[1])){ change(); rerender(p, true); if(drawer === "layouts") renderDrawer(); }
    return;
  }
  if(ue && (e.key === "Backspace" || e.key === "Delete") && (sel.kind === "im" || sel.kind === "u")){
    e.preventDefault(); const p = pageById(sel.pid), key = ue.dataset.u;
    if(key.startsWith("ex.")){ p.d.ex.splice(+key.split(".")[1], 1); change(); rerender(p); deselect(); if(drawer === "layouts") renderDrawer(); toast("Deleted. Press ⌘Z to bring it back."); }
    else hideUnit(p, ue);
    return;
  }
  if((e.key === "Backspace" || e.key === "Delete") && sel && sel.kind === "im"){ const p = pageById(sel.pid), f = fieldByPath(p, sel.key); if(f && f.optional){ setP(p.d, sel.key, null); change(); rerender(p); deselect(); } return; }
  if(e.key === "ArrowRight" && act < post.pages.length-1){ setActive(act+1); scrollToPage(act); e.preventDefault(); }
  if(e.key === "ArrowLeft" && act > 0){ setActive(act-1); scrollToPage(act); e.preventDefault(); }
});

/* ---------- pointer: select, pan photos, page actions ---------- */
let pan = null;
document.addEventListener("pointerdown", e => {
  if(view !== "editor") return;
  const inTb = e.target.closest("#tb"), inPg = e.target.closest("#canvas .pg");
  if(!inTb && !inPg && !e.target.closest(".e-drawer") && !e.target.closest(".menu") && !e.target.closest(".e-rail") && sel){ deselect(); }
  const sec = e.target.closest("#canvas .pc"); if(!sec) return;
  const i = idxOf(sec.dataset.pid);
  if(overview && !e.target.closest(".pc-h")){ e.preventDefault(); act = i; markActive(); setOverview(false); if(drawer === "layouts") renderDrawer(); return; }
  if(e.target.closest(".pc-h")) return;
  setActive(i); ensureVisible(sec);
  if(!inPg) return;
  const uu = e.target.closest("[data-u]");
  if(uu && !e.target.closest(".tx,.im,.cx") && !isFree(pageById(inPg.dataset.pid))){ e.preventDefault(); select({pid:inPg.dataset.pid, kind:"u", key:uu.dataset.u}); return; }
  const cx = e.target.closest(".cx[data-goto]");
  if(cx){ e.preventDefault(); select({pid:inPg.dataset.pid, kind:"cx", key:cx.dataset.goto}); return; }
  const im = e.target.closest(".im[data-i]");
  if(im){
    const p = pageById(inPg.dataset.pid), key = im.dataset.i, v = getP(p.d, key);
    pan = {im, p, key, x0:e.clientX, y0:e.clientY, moved:false, v0: v ? {x:v.x==null?50:v.x, y:v.y==null?50:v.y} : null, mode: im.dataset.fitMode};
    try{ im.setPointerCapture(e.pointerId); }catch(err){} e.preventDefault();
    if(document.activeElement && document.activeElement.isContentEditable) document.activeElement.blur();
    return;
  }
  if(!e.target.closest(".tx")){ if(sel) deselect(); if(document.activeElement && document.activeElement.isContentEditable) document.activeElement.blur(); }
});
document.addEventListener("click", e => {
  const b = e.target.closest("#canvas .pc-h [data-pa]"); if(!b) return;
  pageAct(b.dataset.pa, idxOf(b.closest(".pc").dataset.pid));
});
document.addEventListener("pointermove", e => {
  if(!pan) return; const dx = e.clientX - pan.x0, dy = e.clientY - pan.y0;
  if(Math.abs(dx)+Math.abs(dy) > 4 && !pan.moved){ pan.moved = true; pan.im.classList.add("panning"); hideTb(); }
  if(!pan.moved || !pan.v0 || pan.mode !== "cover") return;
  const img = $("img,video", pan.im); if(!img) return;
  const r = pan.im.getBoundingClientRect(), nw = img.naturalWidth||img.videoWidth||1, nh = img.naturalHeight||img.videoHeight||1, z = (getP(pan.p.d, pan.key)||{}).z||1;
  const cs = Math.max(r.width/nw, r.height/nh) * z, ow = Math.max(1, nw*cs - r.width), oh = Math.max(1, nh*cs - r.height);
  const x = Math.max(0, Math.min(100, pan.v0.x - dx/ow*100)), y = Math.max(0, Math.min(100, pan.v0.y - dy/oh*100));
  img.style.objectPosition = `${x}% ${y}%`; img.style.transformOrigin = `${x}% ${y}%`; pan.cur = {x, y};
});
document.addEventListener("pointerup", () => {
  if(!pan) return; const p = pan; pan = null; p.im.classList.remove("panning");
  if(p.moved && p.cur){ const v = getP(p.p.d, p.key); v.x = Math.round(p.cur.x*10)/10; v.y = Math.round(p.cur.y*10)/10; hideTip(); change(); }
  select({pid:p.p.id, kind:"im", key:p.key});
});
document.addEventListener("dblclick", e => {
  const im = e.target.closest && e.target.closest("#canvas .im[data-i]"); if(!im) return;
  openReplace();
});

/* ---------- selection and the floating toolbar ---------- */
function elFor(s){
  const pg = $(`#canvas .pg[data-pid="${s.pid}"]`); if(!pg) return null;
  if(s.kind === "tx") return $(`[data-k="${CSS.escape(s.key)}"]`, pg);
  if(s.kind === "im") return $(`[data-i="${CSS.escape(s.key)}"]`, pg);
  if(s.kind === "u") return $(`[data-u="${CSS.escape(s.key)}"]`, pg);
  return $$(`.cx[data-goto]`, pg).find(c => c.dataset.goto === s.key) || null;
}
function clearSelMarks(){ $$("#canvas .sel").forEach(x => x.classList.remove("sel")); }
function markFreeSel(){
  const d = $("#drawer"); if(!d || drawer !== "layouts") return; const sp = sel ? selPath() : null;
  $$(".frow", d).forEach(r => r.classList.toggle("on", !!sp && +r.dataset.r === sp.R));
  $$(".chip[data-sel]", d).forEach(c => c.classList.toggle("on", !!sp && c.dataset.sel === `${sp.R}.${sp.C}.${sp.I}`));
}
function select(s){
  sel = s; clearSelMarks(); const el = elFor(s); markFreeSel();
  if(s.kind !== "tx" && el) el.classList.add("sel");
  if(s.kind === "tx" && el){ el.focus({preventScroll:true}); caretEnd(el); }
  if(s.kind !== "tx" && document.activeElement && document.activeElement.isContentEditable) document.activeElement.blur();
  showTb();
  if(s.kind === "im" && drawer && drawer !== "layouts" && drawer !== "uploads"){ const want = drawerFor(fieldByPath(pageById(s.pid), s.key)); if(want) drawer = want; }
  if(drawer && drawer !== "layouts") renderDrawer();
}
function reselect(){ if(!sel) return hideTb(); const el = elFor(sel); if(!el){ sel = null; return hideTb(); } if(sel.kind !== "tx") el.classList.add("sel"); else { el.focus({preventScroll:true}); caretEnd(el); } showTb(); }
function deselect(){ const had = sel; sel = null; clearSelMarks(); hideTb(); markFreeSel(); if(had && drawer && drawer !== "layouts") renderDrawer(); }
function caretEnd(el){ try{ const r = document.createRange(); r.selectNodeContents(el); r.collapse(false); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }catch(e){} }
function hideTb(){ const tb = $("#tb"); if(tb){ tb.hidden = true; tb.innerHTML = ""; } placeGrip(); }
function listCtl(p, key){
  const m = key.match(/^([^.]+)\.(\d+)\./); if(!m) return "";
  const f = fieldsOf(p).find(f => f.k === m[1] && f.type === "list"); if(!f) return "";
  const arr = getP(p.d, f.k) || [], i = +m[2], nn = noun(f);
  return `<div class="tb-g"><span class="tb-l">${esc(cap(nn))} ${i+1} of ${arr.length}</span>
    <button type="button" class="tb-i" data-t="li-up" title="Move earlier" aria-label="Move ${esc(nn)} earlier" ${i===0?"disabled":""}>${ic("up")}</button>
    <button type="button" class="tb-i" data-t="li-down" title="Move later" aria-label="Move ${esc(nn)} later" ${i===arr.length-1?"disabled":""}>${ic("down")}</button>
    <button type="button" class="tb-i" data-t="li-rm" title="Remove this ${esc(nn)}" aria-label="Remove this ${esc(nn)}" ${arr.length<=(f.min||0)?"disabled":""}>${ic("trash")}</button>
    ${arr.length < (f.max||99) ? `<button type="button" class="tb-add" data-t="li-add">${ic("plus")}Add ${esc(nn)}</button>` : `<span class="tb-l">Holds ${word(f.max)} at most</span>`}</div>`;
}
function issuesFor(p, s){
  if(!p || !s) return [];
  const keys = s.kind === "cx" ? s.key.split(",") : [s.key];
  return pageIssues(p, idxOf(p.id)).filter(x => keys.includes(x.path));
}
function issueHTML(list){
  return list.map((x, k) => `<div class="tb-g tb-w">${ic("warn")}<span>${esc(x.msg)}</span>${x.fix?`<button type="button" class="tb-fix" data-fx="${k}">Fix it</button>`:""}${x.keep?`<button type="button" class="tb-fix" data-kp="${k}">They’re right</button>`:""}</div>`).join("");
}
function bindFixes(tb, p, list){
  $$("[data-fx]", tb).forEach(b => b.onclick = () => { const x = list[+b.dataset.fx]; setP(p.d, x.path, x.fix(getP(p.d, x.path))); change(); rerender(p, true); });
  $$("[data-kp]", tb).forEach(b => b.onclick = () => { list[+b.dataset.kp].keep(); change(); rerender(p, true); });
}
function showTb(){
  const tb = $("#tb"); if(!tb || !sel) return hideTb();
  const p = pageById(sel.pid); if(!p) return hideTb();
  const iss = issuesFor(p, sel);
  let h = "";
  if(sel.kind === "tx") h = freeCtl(p) + unitCtl(p) + listCtl(p, sel.key) + issueHTML(iss);
  if(sel.kind === "u") h = unitCtl(p);
  if(sel.kind === "im"){
    const f = fieldByPath(p, sel.key) || {}, v = getP(p.d, sel.key), src = window.PB_SRC(v);
    h = `<div class="tb-g"><button type="button" class="tb-main" data-t="replace">${ic("img")}${src ? "Replace" : "Choose"} ${esc((f.label||"picture").toLowerCase())}</button>
      ${src && f.fit !== "contain" ? `<label class="tb-zoom" title="Zoom">${ic("zoom")}<input type="range" min="1" max="2.5" step=".05" value="${v.z||1}" data-t="zoom" aria-label="Zoom"></label><span class="tb-l" title="Drag the photo inside its frame to choose what shows">${ic("move")}Drag to reframe</span>` : ""}
      ${src && f.optional ? `<button type="button" class="tb-i" data-t="rm" title="Remove" aria-label="Remove">${ic("trash")}</button>` : ""}</div>` + freeCtl(p) + unitCtl(p) + listCtl(p, sel.key) + issueHTML(iss);
  }
  if(sel.kind === "cx"){
    const paths = sel.key.split(",");
    h = `<div class="tb-form">`;
    paths.forEach(path => {
      const f = fieldByPath(p, path); if(!f) return;
      if(f.type === "list"){ h += `<p class="note" style="margin:0;max-width:300px">This updates by itself as you add or remove ${esc(noun(f))}s.</p>`; return; }
      const id = "cx_"+path.replace(/\W/g,"_"), val = getP(p.d, path);
      h += `<label class="tb-fld" for="${id}"><span>${esc(f.label)}</span>${f.type === "para" ? `<textarea id="${id}" rows="2" data-path="${esc(path)}">${esc(val)}</textarea>` : `<input id="${id}" type="text" data-path="${esc(path)}" value="${esc(val)}">`}${f.hint?`<small>${esc(f.hint)}</small>`:""}</label>`;
    });
    h += `</div>` + unitCtl(p) + listCtl(p, paths[0]) + issueHTML(iss);
  }
  if(!h.trim()) return hideTb();
  tb.innerHTML = h; tb.hidden = false; tb.className = "tb" + (sel.kind === "cx" ? " form" : "");
  bindTb(tb, p, iss);
  placeTb(); placeGrip();
  if(sel.kind === "cx"){ const f = $("input,textarea", tb); if(f){ f.focus({preventScroll:true}); try{ f.setSelectionRange(f.value.length, f.value.length); }catch(e){} } }
}
function bindTb(tb, p, iss){
  $$("[data-t]", tb).forEach(b => {
    const t = b.dataset.t;
    if(t.startsWith("fb-")){ b.onclick = () => freeAct(t, b, p); return; }
    if(t.startsWith("u-") || t.startsWith("x-")){ b.onclick = () => unitAct(t, b, p); return; }
    if(t === "zoom"){ b.oninput = () => { const v = getP(p.d, sel.key); v.z = +b.value; const img = $("img,video", elFor(sel)); if(img) img.style.transform = `scale(${v.z})`; change(); }; return; }
    b.onclick = () => {
      if(t === "replace") return openReplace();
      if(t === "rm"){ setP(p.d, sel.key, null); change(); rerender(p, true); return; }
      const m = sel.key.split(",")[0].match(/^([^.]+)\.(\d+)\.(.+)$/); if(!m) return;
      const f = fieldsOf(p).find(f => f.k === m[1]); const arr = getP(p.d, f.k) || []; let i = +m[2];
      if(t === "li-up" && i > 0){ arr.splice(i-1, 0, arr.splice(i,1)[0]); i--; }
      if(t === "li-down" && i < arr.length-1){ arr.splice(i+1, 0, arr.splice(i,1)[0]); i++; }
      if(t === "li-rm"){ arr.splice(i, 1); change(); rerender(p); deselect(); toast(`${cap(noun(f))} removed. Press ⌘Z to bring it back.`); return; }
      if(t === "li-add"){ const nu = arr[i] ? clone(arr[i]) : {}; f.item.forEach(sf => { if(sf.type !== "img") nu[sf.k] = sf.k === f.item[0].k ? `[${sf.label}]` : (nu[sf.k]||""); }); if(!getP(p.d, f.k)) setP(p.d, f.k, arr); arr.splice(i+1, 0, nu); i++; }
      const nk = sel.key.split(",").map(k => k.replace(/^([^.]+)\.\d+\./, `$1.${i}.`)).join(",");
      sel = Object.assign({}, sel, {key:nk}); change(); rerender(p, true);
      if(t === "li-add" && sel.kind === "tx"){ const el = elFor(sel); if(el){ const r = document.createRange(); r.selectNodeContents(el); const s = getSelection(); s.removeAllRanges(); s.addRange(r); } }
    };
  });
  $$("input[data-path],textarea[data-path]", tb).forEach(inp => inp.oninput = () => {
    setP(p.d, inp.dataset.path, inp.value); change(); hideTip();
    const sec = $(`#canvas .pc[data-pid="${p.id}"]`); fillStage(sec, p); const el = elFor(sel); if(el) el.classList.add("sel"); placeTb();
    clearTimeout(markT); markT = setTimeout(() => { markIssues(); const w = $(".tb-w-wrap", tb); const list = issuesFor(p, sel); $$(".tb-w", tb).forEach(x => x.remove()); tb.insertAdjacentHTML("beforeend", issueHTML(list)); bindFixes(tb, p, list); placeTb(); }, 600);
  });
  bindFixes(tb, p, iss);
}
// the selection bar is docked above the canvas (like Canva's quick actions), so it never sits on the post
function placeTb(){}

/* ---------- template pages: guided moves, text size, remove and add ---------- */
const T_STEPS = [["S",.85],["M",1],["L",1.15],["XL",1.3]];
function unitEl(){ if(!sel) return null; const p = pageById(sel.pid); if(!p || isFree(p)) return null; const el = elFor(sel); return el ? (el.matches("[data-u]") ? el : el.closest("[data-u]")) : null; }
function unitLabel(p, key){ if(key === "logo") return "Ferry logo"; const base = key.split("#")[0].split(",")[0]; const f = fieldByPath(p, base); return f ? (f.list ? `${f.list.label}` : f.label) : "Part of the design"; }
const isExKey = key => /^ex\.\d+$/.test(key);
const exOf = (p, key) => isExKey(key) ? (p.d.ex||[])[+key.split(".")[1]] : null;
const exMedia = it => it && (it.t === "image" || it.t === "object");
// the part of a piece people see, in page pixels (zones are taller than their words)
function urect(el, q, k){
  let rs = [el.getBoundingClientRect()];
  if(!el.matches(".im") && el.children.length){ const kids = [...el.children].map(c => c.getBoundingClientRect()).filter(r => r.width && r.height); if(kids.length) rs = kids; }
  const L = Math.min(...rs.map(r => r.left)), T = Math.min(...rs.map(r => r.top)), R = Math.max(...rs.map(r => r.right)), B = Math.max(...rs.map(r => r.bottom));
  return {l:(L - q.left)/k, t:(T - q.top)/k, r:(R - q.left)/k, b:(B - q.top)/k};
}
function pieces(u){
  const pg = u.closest(".pg"), p = pageById(pg.dataset.pid), S = sizeOf(p), q = pg.getBoundingClientRect(), k = q.width / S.w;
  const all = [...pg.querySelectorAll(":scope>[data-u]")].filter(x => x.style.display !== "none" && x.getClientRects().length).map(x => ({x, key:x.dataset.u, r:urect(x, q, k)}));
  const bg = r => (r.r - r.l) * (r.b - r.t) > .45 * S.w * S.h;
  return {p, S, all, bg};
}
// the piece directly above (dir -1) or below (dir 1) in the same column
function neighbour(u, dir){
  const {all, bg} = pieces(u), me = all.find(a => a.x === u); if(!me || bg(me.r)) return null;
  const m = me.r, my = (m.t + m.b)/2;
  const c = all.filter(a => a !== me && !bg(a.r)).filter(({r}) => {
    const ov = Math.min(r.r, m.r) - Math.max(r.l, m.l); if(ov < .3 * Math.min(r.r - r.l, m.r - m.l)) return false;
    if(r.l <= m.l && r.r >= m.r && r.t <= m.t && r.b >= m.b) return false; // it sits inside the other one
    if(m.l <= r.l && m.r >= r.r && m.t <= r.t && m.b >= r.b) return false;
    const cy = (r.t + r.b)/2; return dir < 0 ? cy < my - 4 : cy > my + 4; });
  c.sort((a, b) => Math.abs((a.r.t + a.r.b)/2 - my) - Math.abs((b.r.t + b.r.b)/2 - my));
  return c[0] ? {me, nb:c[0]} : null;
}
// the piece sharing this row in the other column: the two trade places
function sidePartner(u, side){
  const {S, all, bg} = pieces(u), me = all.find(a => a.x === u); if(!me) return null; const m = me.r;
  const c = all.filter(a => a !== me && !bg(a.r)).map(a => {
    const r = a.r, ov = Math.min(r.b, m.b) - Math.max(r.t, m.t), cx = (r.l + r.r)/2;
    return {a, ov, ok:ov > .3 * Math.min(r.b - r.t, m.b - m.t) && (side === "r" ? cx > S.w/2 + 50 : cx < S.w/2 - 50) && (r.r - r.l) < S.w * .6};
  }).filter(x => x.ok).sort((x, y) => y.ov - x.ov);
  return c[0] ? c[0].a.x : null;
}
function addDy(p, key, dy){
  dy = Math.round(dy); if(!dy) return; const it = exOf(p, key);
  if(it){ it.y = Math.round(it.y + dy); return; }
  p.tw = p.tw || {}; const w = p.tw[key] = Object.assign({}, p.tw[key]); w.dy = (w.dy||0) + dy; if(!w.dy) delete w.dy;
}
function swapWith(p, u, dir){
  const n = neighbour(u, dir); if(!n) return false;
  const [A, B] = dir < 0 ? [n.nb, n.me] : [n.me, n.nb];
  const gap = Math.max(16, B.r.t - A.r.b);
  addDy(p, B.key, A.r.t - B.r.t); addDy(p, A.key, (B.r.b - B.r.t) + gap);
  return true;
}
// width and column for a piece, as it is now and as the template made it
function unitState(p, u){
  const key = u.dataset.u, G = gridOf(p), it = exOf(p, key);
  if(it){ const g = {L:it.x, w:it.w, T:it.y, h:it.h}, media = exMedia(it), nat = nativeOf(g, G, media); return {G, g, media, nat, mode:nat.mode, side:nat.side, ex:it}; }
  // read the template's own geometry: render the piece again without the person's changes
  const tw = (p.tw||{})[key] || {}, g = rawGeo(p, key); if(!g) return null;
  const media = u.classList.contains("im"), nat = nativeOf(g, G, media);
  return {G, g, media, nat, mode:tw.w || nat.mode, side:tw.side || nat.side};
}
function rawGeo(p, key){
  const t = tplOf(p), html = unitize(t.html(p.d, p.v, Object.assign({}, GROUNDS[post.ground], {noGrid:!showGrid(p)})) + extrasHTML(p, sizeOf(p)), Object.assign({}, p, {tw:{}}));
  const box = document.createElement("div"); box.innerHTML = html; const el = [...box.children].find(x => x.dataset && x.dataset.u === key);
  return el ? geoOf(el.style, sizeOf(p)) : null;
}
function setPlace(p, u, mode, side){
  const st = unitState(p, u); if(!st) return; const key = u.dataset.u;
  if(st.ex){
    const it = st.ex, to = placeOf(st.g, st.G, st.media, st.nat, mode, side);
    if(st.media && it.h && st.nat.mode === "full" && mode !== "full"){ const v = vertOf(st.g, st.G, mode); it.y = Math.round(v.T); it.h = Math.round(v.h); }
    it.x = Math.round(to.L); it.w = Math.round(to.w); return;
  }
  p.tw = p.tw || {}; const w = p.tw[key] = Object.assign({}, p.tw[key]);
  if(mode === st.nat.mode) delete w.w; else w.w = mode;
  if(mode !== "col" || side === st.nat.side) delete w.side; else w.side = side;
  if(!Object.keys(w).length) delete p.tw[key];
}
function unitCtl(p){
  const u = unitEl(); if(!u) return ""; const key = u.dataset.u, it = exOf(p, key), w = (p.tw||{})[key] || {};
  const st = unitState(p, u), up = !!neighbour(u, -1), dn = !!neighbour(u, 1);
  const move = `<button type="button" class="tb-i" data-t="u-up" ${up ? "" : "disabled"} title="Move above the piece over it" aria-label="Move up">${ic("up")}</button>
    <button type="button" class="tb-i" data-t="u-down" ${dn ? "" : "disabled"} title="Move below the piece under it" aria-label="Move down">${ic("down")}</button>`;
  const kind = widthKind(p, u, it), seg = (v, l, tt) => `<button type="button" data-t="u-w" data-v="${v}" aria-pressed="${st.mode === v}" title="${tt}">${l}</button>`;
  const width = !st || !kind ? "" : kind === "photo"
    ? `<span class="tb-seg" role="group" aria-label="Width">${seg("full", "Edge to edge", "Run to the edges of the page")}${seg("wide", "Margins", "Sit inside the margins, lined up with the words")}${seg("col", "Half", "Take half the width, next to the words")}</span>`
    : `<span class="tb-seg" role="group" aria-label="Width">${seg("full", "Full", "Run across the whole text area")}${seg("col", "Half", "Take half the text area")}</span>`;
  const cs = (p.tw||{})[key] && (p.tw||{})[key].s || 1;
  const size = !it && isObj(u) ? `<span class="tb-seg" role="group" aria-label="Size">${OBJ_SIZES.map(([l, v]) => `<button type="button" data-t="u-s" data-v="${v}" aria-pressed="${Math.abs(cs - v) < .01}" title="${v === 1 ? "As the design has it" : "Smaller, with more room around it"}">${l}</button>`).join("")}</span>` : "";
  const sides = st && kind && st.mode === "col" ? `<button type="button" class="tb-i" data-t="u-side" data-v="l" ${st.side === "l" ? "disabled" : ""} title="Move to the left column" aria-label="Move to the left column">${ic("left")}</button>
      <button type="button" class="tb-i" data-t="u-side" data-v="r" ${st.side === "r" ? "disabled" : ""} title="Move to the right column" aria-label="Move to the right column">${ic("right")}</button>` : "";
  if(it){
    const B = FREE.BLOCKS[it.t], sizes = B.sizes ? Object.keys(B.sizes) : [];
    return `<div class="tb-g">${move}${width}${sides}
      ${sizes.length ? `<span class="tb-seg" role="group" aria-label="${it.t === "object" ? "Size" : "Text size"}">${sizes.map(z => `<button type="button" data-t="x-size" data-v="${z}" aria-pressed="${(it.size||B.def)===z}" title="${it.t === "object" ? "Size" : "Text size"} ${z}">${z}</button>`).join("")}</span>` : ""}
      <span class="sp"></span><button type="button" class="tb-i" data-t="x-dup" title="Duplicate" aria-label="Duplicate">${ic("copy")}</button>
      <button type="button" class="tb-i" data-t="x-rm" title="Delete" aria-label="Delete">${ic("trash")}</button></div>`;
  }
  const hasT = !!u.querySelector(".tx") || u.matches(".tx"), cur = w.t || 1;
  return `<div class="tb-g">${move}${width}${sides}${size}
    ${hasT ? `<span class="tb-seg" role="group" aria-label="Text size">${T_STEPS.map(([l, v]) => `<button type="button" data-t="u-t" data-v="${v}" aria-pressed="${Math.abs(cur-v) < .01}" title="Text size ${l}">${l}</button>`).join("")}</span>` : ""}
    <span class="sp"></span>
    ${(w.dx || w.dy || w.w || w.side || (w.t && w.t !== 1) || (w.s && w.s !== 1)) ? `<button type="button" data-t="u-reset" title="Put it back where the design had it">Reset</button>` : ""}
    <button type="button" class="tb-i" data-t="u-hide" title="Remove from this page" aria-label="Remove from this page">${ic("trash")}</button></div>`;
}
function widthKind(p, u, it){
  if(!u || u.dataset.u === "logo") return null;
  if(it) return it.t === "image" ? "photo" : ["title","text","quote","stat"].includes(it.t) ? "text" : null;
  if(isObj(u)) return null;
  if(/\.\d+(\.|$)/.test(u.dataset.u)) return null; // one of a set (a grid of photos, a list of roles): the set keeps its layout
  if(isPhoto(u)) return "photo";
  const tx = $$(".tx", u).concat(u.matches(".tx") ? [u] : []); if(!tx.length) return null;
  const big = Math.max(...tx.map(x => parseFloat(getComputedStyle(x).fontSize) || 0));
  return big >= 30 && !u.querySelector(".im") ? "text" : null;
}
function hideUnit(p, u){
  const key = u.dataset.u; p.tw = p.tw || {};
  const paths = $$("[data-k],[data-i],[data-goto]", u).concat(u.matches("[data-k],[data-i],[data-goto]") ? [u] : []).map(x => x.dataset.k || x.dataset.i || x.dataset.goto);
  p.tw[key] = Object.assign({}, p.tw[key], {hide:true, paths});
  change(); rerender(p); deselect(); if(drawer === "layouts") renderDrawer();
  toast("Removed from this page. Put it back from Pages, or press ⌘Z.");
}
function unitMove(p, u, t, v){
  if(t === "u-up" || t === "u-down"){ if(!swapWith(p, u, t === "u-up" ? -1 : 1)) return false; return true; }
  const st = unitState(p, u); if(!st) return false;
  if(t === "u-w"){ if(v === st.mode) return false; setPlace(p, u, v, v === "col" ? (st.nat.mode === "col" ? st.nat.side : "l") : st.nat.side); return true; }
  if(t === "u-side"){
    if(st.mode !== "col" || v === st.side) return false;
    const other = st.side !== "c" ? sidePartner(u, v) : null; setPlace(p, u, "col", v);
    if(other){ const os = unitState(p, other); if(os && os.mode === "col") setPlace(p, other, "col", st.side); }
    return true;
  }
  return false;
}
function unitAct(t, b, p){
  const u = unitEl(); if(!u) return; const key = u.dataset.u; p.tw = p.tw || {};
  if(t === "u-hide") return hideUnit(p, u);
  if(/^u-(up|down|w|side)$/.test(t)){ if(!unitMove(p, u, t, b.dataset.v)) return; }
  if(t === "u-t") p.tw[key] = Object.assign({}, p.tw[key], {t:+b.dataset.v});
  if(t === "u-s"){ const w = p.tw[key] = Object.assign({}, p.tw[key], {s:+b.dataset.v}); if(w.s === 1) delete w.s; if(!Object.keys(w).length) delete p.tw[key]; }
  if(t === "u-reset"){ const w = p.tw[key] || {}; ["dx","dy","t","w","side","s"].forEach(k => delete w[k]); if(!Object.keys(w).length) delete p.tw[key]; }
  if(t.startsWith("x-")){
    const i = +key.split(".")[1], ex = p.d.ex, it = ex[i];
    if(t === "x-size") it.size = b.dataset.v;
    if(t === "x-dup"){ const c = clone(it), r = u.getBoundingClientRect(), k = r.width / it.w; c.y = Math.round(it.y + r.height / k + 24); ex.push(c); sel = Object.assign({}, sel, {key:sel.key.replace(/^ex\.\d+/, "ex."+(ex.length-1))}); }
    if(t === "x-rm"){ ex.splice(i, 1); change(); rerender(p); deselect(); if(drawer === "layouts") renderDrawer(); toast("Deleted. Press ⌘Z to bring it back."); return; }
  }
  change(); rerender(p, true); if(drawer === "layouts") renderDrawer();
}
// a new piece goes into the biggest empty band of the page, so it doesn't land on top of anything
function freeBand(p, need){
  const pg = $(`#canvas .pg[data-pid="${p.id}"]`), {S, pad} = gridOf(p); if(!pg) return Math.round(S.h * .4);
  const first = pg.querySelector(":scope>[data-u]"); if(!first) return pad;
  const {all, bg} = pieces(first);
  const busy = all.filter(a => !bg(a.r)).map(a => [a.r.t, a.r.b]).sort((a, b) => a[0] - b[0]);
  let y = pad, best = null;
  for(const [t, b] of busy.concat([[S.h - pad, S.h]])){ if(t - y >= need && (!best || t - y > best[1] - best[0])) best = [y, t]; y = Math.max(y, b); }
  return best ? Math.round(best[0] + Math.max(16, (best[1] - best[0] - need)/2)) : Math.round(S.h * .4);
}
function addExtra(p, type){
  const {S, pad, span} = gridOf(p), it = FREE.BLOCK_NEW[type](), media = type === "image" || type === "object";
  it.w = media ? Math.round(S.w * .42) : type === "button" ? Math.round(S.w * .5) : span;
  if(media) it.h = Math.round(it.w * (type === "object" ? 1 : .75));
  it.x = media ? Math.round((S.w - it.w) / 2) : pad; it.y = freeBand(p, media ? it.h : type === "title" ? 140 : 80);
  p.d.ex = p.d.ex || []; p.d.ex.push(it); const i = p.d.ex.length - 1;
  change(); rerender(p);
  const f = FREE.itemFields(it, "ex."+i)[0]; select({pid:p.id, kind:f.type === "img" ? "im" : "tx", key:f.k});
  if(f.type !== "img"){ const el = elFor(sel); if(el){ const r = document.createRange(); r.selectNodeContents(el); const g = getSelection(); g.removeAllRanges(); g.addRange(r); } if(drawer === "layouts") renderDrawer(); }
  else openReplace();
}


/* ---------- drawer: pages and layouts, photos, objects, icons, uploads ---------- */
const CATS = {photos:["photos","product","portraits"], objects:["objects"], icons:["icons"]};
const CATNAME = {photos:"Photos", product:"Product screens", portraits:"Stand-in portraits", objects:"Objects", icons:"Icons", upload:"Uploads"};
function drawerFor(f){ if(!f || !f.cats) return null; const c = f.cats[0]; return c === "objects" ? "objects" : c === "icons" ? "icons" : "photos"; }
function selField(){ if(!sel || sel.kind !== "im") return null; const p = pageById(sel.pid); return p ? fieldByPath(p, sel.key) : null; }
function renderDrawer(){
  const ed = $("#editor"), d = $("#drawer"); if(!ed || !d) return;
  ed.classList.toggle("closed", !drawer);
  $$(".e-rail button").forEach(b => b.setAttribute("aria-pressed", b.dataset.d === drawer));
  layoutCanvas();
  if(!drawer){ d.innerHTML = ""; d.dataset.d = ""; return; }
  const keep = d.dataset.d === drawer ? d.scrollTop : 0; d.dataset.d = drawer;
  if(drawer === "layouts") drawLayouts(d); else drawLibrary(d);
  d.scrollTop = keep;
}
const groundPick = () => `<div class="dr-sec"><h3>Colour${post.pages.length > 1 ? " <small>every page</small>" : ""}</h3><div class="swatches wide" id="dG" role="group" aria-label="Colour">${Object.entries(GROUNDS).map(([k,g]) => `<button type="button" data-g="${k}" aria-pressed="${k===post.ground}"><i class="sw" style="background:${g.bg}"></i><span>${g.name}</span></button>`).join("")}</div></div>`;
function bindGround(d){ $$("#dG button", d).forEach(b => b.onclick = () => { if(post.ground === b.dataset.g) return; post.ground = b.dataset.g; change(); renderCanvas(); renderDrawer(); }); }
function drawLayouts(d){
  const p = post.pages[act], t = tplOf(p);
  if(t.free) return drawFree(d, p);
  const gAuto = (typeof t.grid === "function" ? t.grid(p.v) : !!t.grid);
  d.innerHTML = `<div class="dr-h"><h2>${post.pages.length > 1 ? `Page ${act+1}` : "Design"}</h2></div>
    ${groundPick()}
    ${t.variants.length > 1 ? `<div class="dr-sec"><h3>Layout</h3><div class="vgrid" id="dVar"></div></div>` : ""}
    <div class="dr-sec"><label class="switch"><input type="checkbox" id="dGrid" ${showGrid(p)?"checked":""}><span><b>Background pattern</b><small>${p.grid==null ? (gAuto ? "On for this layout" : "Off for this layout") : "Changed for this page"}</small></span></label></div>
    ${t.motion ? `<div class="dr-sec"><label class="switch"><input type="checkbox" id="dMove" ${p.motion?"checked":""}><span><b>Make it move</b><small>${p.motion ? "It downloads as an MP4 video for LinkedIn" : "Gentle motion, downloaded as an MP4 video"}</small></span></label></div>` : ""}
    <div class="dr-sec"><h3>Add to this page</h3><div class="addgrid" id="dEx">${ADD_ORDER.map(([k]) => `<button type="button" data-add="${k}">${ic(BLOCK_ICON[k])}<span>${esc(FREE.BLOCKS[k].name)}</span></button>`).join("")}</div></div>
    ${hiddenSec(p)}
    ${pageHasVideo(p) ? videoHint(p) : ""}
    ${canPage() ? `<div class="dr-sec" id="dAdd"><h3>Add a page after this one</h3><div id="dAddL"></div></div>` : `<p class="note dr-sec">${esc(sizeOf(p).label)} posts are a single image.</p>`}`;
  if(t.variants.length > 1){
    const vb = $("#dVar", d);
    t.variants.forEach(([vk, vl]) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "vcard"; b.setAttribute("aria-pressed", vk === p.v);
      b.appendChild(thumb(Object.assign({}, p, {v:vk}), 128)); b.insertAdjacentHTML("beforeend", `<span>${esc(vl)}</span>`);
      b.onclick = () => { p.v = vk; sel = null; hideTb(); change(); rerender(p); drawLayouts(d); };
      vb.appendChild(b);
    });
  }
  $("#dGrid", d).onchange = e => { p.grid = e.target.checked; change(); rerender(p); drawLayouts(d); };
  bindGround(d);
  $$("#dEx [data-add]", d).forEach(b => b.onclick = () => addExtra(p, b.dataset.add));
  $$("[data-back]", d).forEach(b => b.onclick = () => { const w = p.tw[b.dataset.back]; delete w.hide; delete w.paths; if(!Object.keys(w).length) delete p.tw[b.dataset.back]; change(); rerender(p); drawLayouts(d); });
  const rs = $("#dReset", d); if(rs) rs.onclick = () => { p.tw = {}; change(); rerender(p); drawLayouts(d); toast("Everything is back where it was. Press ⌘Z to undo."); };
  const mv = $("#dMove", d); if(mv) mv.onchange = e => { p.motion = e.target.checked; change(); rerender(p); drawLayouts(d); };
  addPageList($("#dAddL", d), t);
}
function hiddenSec(p){
  const tw = p.tw || {}, gone = Object.entries(tw).filter(([, w]) => w.hide), moved = Object.values(tw).some(w => w.dx || w.dy || (w.t && w.t !== 1));
  if(!gone.length && !moved) return "";
  return `<div class="dr-sec">${gone.length ? `<h3>Removed from this page</h3>${gone.map(([k]) => `<div class="hid-row"><span>${esc(unitLabel(p, k))}</span><button type="button" class="btn sm" data-back="${esc(k)}">Put back</button></div>`).join("")}` : ""}
    <button type="button" class="btn sm" id="dReset" style="margin-top:${gone.length ? 10 : 0}px">Put everything back where it was</button></div>`;
}
function videoHint(p){
  return pageHasVideo(p) ? `<p class="note dr-sec vhint">${ic("video")}<span>This page has a video in it. Download gives you an MP4 for LinkedIn.</span></p>`
    : `<p class="note dr-sec vhint">${ic("video")}<span>Got a clip? Click a picture, open Uploads and drop an MP4 or MOV in. It plays on the post and downloads as a video.</span></p>`;
}
function addPageList(L, t){
  if(!L) return; const size = t.size;
  const free = Object.entries(FREE_TPL).find(([z]) => z === size);
  if(free){
    L.insertAdjacentHTML("beforeend", `<h4>Your own layout</h4>`);
    const g = document.createElement("div"); g.className = "vgrid"; L.appendChild(g);
    FREE.PRESETS.forEach(pr => { const np = freePage(size, pr.id);
      const b = document.createElement("button"); b.type = "button"; b.className = "vcard";
      b.appendChild(thumb(np, 128)); b.insertAdjacentHTML("beforeend", `<span>${esc(pr.name)}</span>`);
      b.onclick = () => { post.pages.splice(act+1, 0, freePage(size, pr.id)); act++; sel = null; hideTb(); change(); renderCanvas(); renderDrawer(); scrollToPage(act); };
      g.appendChild(b); });
  }
  const fams = [t.fam, ...FAMILIES.map(f => f[0]).filter(k => k !== t.fam)].filter(k => FAMILIES.some(f => f[0] === k));
  fams.forEach(fk => {
    const ts = T.filter(x => x.fam === fk && x.size === size); if(!ts.length) return;
    L.insertAdjacentHTML("beforeend", `<h4>${esc(FAMILIES.find(f => f[0] === fk)[1])}</h4>`);
    const g = document.createElement("div"); g.className = "vgrid"; L.appendChild(g);
    ts.forEach(x => {
      const b = document.createElement("button"); b.type = "button"; b.className = "vcard";
      b.appendChild(thumb(newPage(x.id), 128)); b.insertAdjacentHTML("beforeend", `<span>${esc(x.name)}</span>`);
      b.onclick = () => { post.pages.splice(act+1, 0, newPage(x.id)); act++; sel = null; hideTb(); change(); renderCanvas(); renderDrawer(); scrollToPage(act); };
      g.appendChild(b);
    });
  });
}
/* ---------- build your own: the page panel ---------- */
const COL_OPTS = [["1","One column"],["2","Two columns"],["3","Three columns"],["4","Four columns"],["1-2","Narrow and wide"],["2-1","Wide and narrow"]];
const colIcon = c => { const w = {"1":[1],"2":[1,1],"3":[1,1,1],"4":[1,1,1,1],"1-2":[1,2],"2-1":[2,1]}[c]; const tot = w.reduce((a,b)=>a+b,0); let x = 2; return `<svg class="colic" viewBox="0 0 40 24" aria-hidden="true">${w.map(v => { const ww = (36 - (w.length-1)*2) * v / tot; const r = `<rect x="${x.toFixed(1)}" y="3" width="${ww.toFixed(1)}" height="18" rx="2"/>`; x += ww + 2; return r; }).join("")}</svg>`; };
const LOGO_POS = [["tl","Top left"],["tc","Top centre"],["tr","Top right"],["bl","Bottom left"],["bc","Bottom centre"],["br","Bottom right"]];
const BLOCK_ICON = {title:"type", text:"type", label:"type", image:"img", object:"cube", stat:"type", quote:"comment", button:"right"};
const selPath = () => { if(!sel) return null; const m = sel.key.split(",")[0].match(/^rows\.(\d+)\.cells\.(\d+)\.items\.(\d+)\.(\w+)$/); return m ? {R:+m[1], C:+m[2], I:+m[3], f:m[4]} : null; };
let dragRow = null;
/* ---------- build your own: drag a block anywhere on the page ----------
   A handle sits beside the selected block. Drag it into a column (above or below another block),
   or between rows, above the first or below the last, where it becomes a row of its own. */
let fdrag = null;
function gripEl(){
  let g = $("#fGrip"); if(g) return g;
  g = document.createElement("button"); g.type = "button"; g.id = "fGrip"; g.hidden = true;
  g.title = "Drag to move it anywhere on the page"; g.setAttribute("aria-label", "Drag to move this block"); g.innerHTML = ic("drag");
  document.body.appendChild(g);
  g.addEventListener("pointerdown", e => { e.stopPropagation(); e.preventDefault(); startFDrag(e, g); });
  return g;
}
function selBlockEl(){
  if(!sel || view !== "editor") return null; const p = pageById(sel.pid); if(!isFree(p) || !selPath()) return null;
  const el = elFor(sel); return el ? el.closest(".fb") : null;
}
function placeGrip(){
  const g = gripEl(), fb = fdrag ? null : selBlockEl();
  if(!fb){ g.hidden = true; return; }
  const r = fb.getBoundingClientRect(), cv = $("#canvas").getBoundingClientRect();
  if(r.bottom < cv.top || r.top > cv.bottom){ g.hidden = true; return; }
  const out = r.left - 36 > cv.left + 4;
  g.style.left = Math.round(out ? r.left - 36 : r.left + 6) + "px"; g.style.top = Math.round(Math.max(cv.top + 4, r.top + (out ? 0 : 6))) + "px"; g.hidden = false;
}
addEventListener("scroll", () => { if(!fdrag) placeGrip(); }, true);
addEventListener("resize", () => placeGrip());
function startFDrag(e, g){
  const sp = selPath(), p = pageById(sel.pid), fb = selBlockEl(); if(!sp || !p || !fb) return;
  const pg = fb.closest(".pg"), it = p.d.rows[sp.R].cells[sp.C].items[sp.I];
  fdrag = {p, pg, fb, sp, it, x0:e.clientX, y0:e.clientY, moved:false, to:null};
  try{ g.setPointerCapture(e.pointerId); }catch(err){}
  if(document.activeElement && document.activeElement.isContentEditable) document.activeElement.blur();
}
function fDropAt(x, y){
  const {pg, sp} = fdrag, rows = [...pg.querySelectorAll(".fr[data-r]")]; if(!rows.length) return null;
  const rr = rows.map(r => r.getBoundingClientRect()), zone = pg.querySelector(".zone").getBoundingClientRect();
  const line = (top, l, w) => ({top, l, w});
  const newRow = (i, top) => ({kind:"row", R:i, line:line(top, zone.left, zone.width)});
  if(y < rr[0].top) return newRow(0, rr[0].top - 6);
  const last = rr.length - 1; if(y > rr[last].bottom) return newRow(rows.length, rr[last].bottom + 6);
  for(let R = 0; R < rows.length; R++){
    const r = rr[R];
    if(y < r.top) return newRow(R, (rr[R-1].bottom + r.top) / 2);
    if(y > r.bottom) continue;
    const band = Math.min(40, r.height * .22);
    if(y < r.top + band) return newRow(R, r.top - 6);
    if(y > r.bottom - band) return newRow(R + 1, r.bottom + 6);
    const cells = [...rows[R].querySelectorAll(":scope>.fc")]; if(!cells.length) return null;
    let C = cells.findIndex(c => { const q = c.getBoundingClientRect(); return x >= q.left && x <= q.right; });
    if(C < 0) C = x < cells[0].getBoundingClientRect().left ? 0 : cells.length - 1;
    const cr = cells[C].getBoundingClientRect(), blocks = [...cells[C].querySelectorAll(":scope>.fb")];
    if(!blocks.length) return {kind:"cell", R, C, I:0, line:line(cr.top + cr.height/2, cr.left, cr.width)};
    const br = blocks.map(b => b.getBoundingClientRect());
    let I = br.filter(b => (b.top + b.bottom)/2 < y).length;
    const top = I === 0 ? br[0].top - 4 : I === br.length ? br[br.length-1].bottom + 4 : (br[I-1].bottom + br[I].top) / 2;
    return {kind:"cell", R, C, I, line:line(top, cr.left, cr.width)};
  }
  return null;
}
function fDropMark(to){
  let d = $("#fDrop"); if(!d){ d = document.createElement("div"); d.id = "fDrop"; document.body.appendChild(d); }
  if(!to){ d.hidden = true; return; }
  d.hidden = false; d.style.top = Math.round(to.line.top - 2) + "px"; d.style.left = Math.round(to.line.l) + "px"; d.style.width = Math.round(to.line.w) + "px";
  d.classList.toggle("row", to.kind === "row");
}
function sameSpot(to, sp, cellLen){
  if(!to || to.kind !== "cell" || to.R !== sp.R || to.C !== sp.C) return false;
  return to.I === sp.I || to.I === sp.I + 1;
}
document.addEventListener("pointermove", e => {
  if(!fdrag) return;
  if(!fdrag.moved){ if(Math.abs(e.clientX - fdrag.x0) + Math.abs(e.clientY - fdrag.y0) < 4) return;
    fdrag.moved = true; fdrag.fb.classList.add("lift"); fdrag.pg.classList.add("fdrag"); document.body.classList.add("fdragging"); $("#fGrip").hidden = true;
    const gh = document.createElement("div"); gh.id = "fGhost"; gh.innerHTML = `${ic(BLOCK_ICON[fdrag.it.t])}<span>${esc(FREE.BLOCKS[fdrag.it.t].name)}</span>`; document.body.appendChild(gh); }
  const gh = $("#fGhost"); if(gh){ gh.style.left = (e.clientX + 14) + "px"; gh.style.top = (e.clientY + 12) + "px"; }
  const to = fDropAt(e.clientX, e.clientY); fdrag.to = sameSpot(to, fdrag.sp) ? null : to; fDropMark(fdrag.to);
});
function endFDrag(apply){
  const f = fdrag; fdrag = null; if(!f) return;
  f.fb.classList.remove("lift"); f.pg.classList.remove("fdrag"); document.body.classList.remove("fdragging"); fDropMark(null); const gh = $("#fGhost"); if(gh) gh.remove();
  if(!apply || !f.moved || !f.to){ placeGrip(); return; }
  const {p, sp, it, to} = f, rows = p.d.rows, srcRow = rows[sp.R], src = srcRow.cells[sp.C].items, HOLE = {};
  src[sp.I] = HOLE;
  if(to.kind === "row"){
    const alone = (srcRow.cells||[]).slice(0, FREE.NCOL[srcRow.cols]||1).every((c, C) => C === sp.C ? c.items.length === 1 : !(c.items||[]).length);
    const nr = {cols:"1", cells:[{items:[it]}]}; if(alone && srcRow.bleed) nr.bleed = true; if(alone && srcRow.grow) nr.grow = srcRow.grow;
    rows.splice(to.R, 0, nr);
  } else rows[to.R].cells[to.C].items.splice(to.I, 0, it);
  src.splice(src.indexOf(HOLE), 1);
  if(rows.length > 1 && srcRow.cells.every(c => !(c.items||[]).length)) rows.splice(rows.indexOf(srcRow), 1);
  let R = 0, C = 0, I = 0; rows.forEach((row, r) => row.cells.forEach((c, cc) => { const i = (c.items||[]).indexOf(it); if(i >= 0){ R = r; C = cc; I = i; } }));
  change(); rerender(p); selectBlock(p, R, C, I); if(drawer === "layouts") renderDrawer();
}
document.addEventListener("pointerup", () => endFDrag(true));
document.addEventListener("pointercancel", () => endFDrag(false));
document.addEventListener("keydown", e => { if(fdrag && e.key === "Escape"){ e.stopPropagation(); endFDrag(false); } }, true);
function drawFree(d, p){
  const D = p.d, rows = D.rows || (D.rows = []), sp = sel && sel.pid === p.id ? selPath() : null;
  d.innerHTML = `<div class="dr-h"><h2>${post.pages.length > 1 ? `Page ${act+1}` : "Design"}</h2></div>
    ${groundPick()}
    <div class="dr-sec"><h3>Rows</h3><div class="frows" id="fRows"></div>
      <p class="note" style="margin:12px 0 8px">Add a row</p><div class="fadd-row" id="fAddRow">${COL_OPTS.map(([c,l]) => `<button type="button" data-c="${c}" title="${l}" aria-label="Add a row: ${l}">${colIcon(c)}</button>`).join("")}</div></div>
    <div class="dr-sec"><h3>Logo</h3><div class="logo-pick" id="fLogo">${LOGO_POS.map(([k,l]) => `<button type="button" data-l="${k}" aria-pressed="${(D.logo||"tl")===k}" title="${l}" aria-label="Logo ${l.toLowerCase()}"><i></i></button>`).join("")}</div></div>
    <div class="dr-sec"><h3>Text lines up</h3><div class="seg" id="fAlign">${[["left","On the left"],["center","In the centre"]].map(([k,l]) => `<button type="button" data-v="${k}" aria-pressed="${(D.align||"left")===k}">${l}</button>`).join("")}</div></div>
    <div class="dr-sec"><h3>Content sits</h3><div class="seg" id="fV">${[["top","At the top"],["middle","In the middle"],["bottom","At the bottom"]].map(([k,l]) => `<button type="button" data-v="${k}" aria-pressed="${(D.valign||"top")===k}">${l}</button>`).join("")}</div></div>
    <div class="dr-sec"><label class="switch"><input type="checkbox" id="dGrid" ${showGrid(p)?"checked":""}><span><b>Background pattern</b><small>The Ferry lattice behind everything</small></span></label></div>
    <div class="dr-sec"><h3>Start this page again from a layout</h3><div class="vgrid" id="fPre"></div></div>
    ${canPage() ? `<div class="dr-sec" id="dAdd"><h3>Add a page after this one</h3><div id="dAddL"></div></div>` : `<p class="note dr-sec">${esc(sizeOf(p).label)} posts are a single image.</p>`}`;
  const redraw = () => { change(); rerender(p); drawFree(d, p); };
  const box = $("#fRows", d);
  rows.forEach((row, R) => {
    const n = FREE.NCOL[row.cols] || 1, media = FREE.hasMedia(row), fill = media || row.fill;
    const el = document.createElement("div"); el.className = "frow" + (sp && sp.R === R ? " on" : ""); el.dataset.r = R;
    el.innerHTML = `<div class="frow-h"><span class="grip" draggable="true" title="Drag to move this row" aria-hidden="true">${ic("drag")}</span><b>Row ${R+1}</b><span class="sp"></span>
        <button type="button" class="ib" data-a="up" ${R===0?"disabled":""} title="Move up" aria-label="Move row ${R+1} up">${ic("up")}</button>
        <button type="button" class="ib" data-a="down" ${R===rows.length-1?"disabled":""} title="Move down" aria-label="Move row ${R+1} down">${ic("down")}</button>
        <button type="button" class="ib" data-a="dup" title="Duplicate row" aria-label="Duplicate row ${R+1}">${ic("copy")}</button>
        <button type="button" class="ib" data-a="del" ${rows.length<2?"disabled":""} title="Delete row" aria-label="Delete row ${R+1}">${ic("trash")}</button></div>
      <div class="fmini" style="grid-template-columns:${FREE.COLS[row.cols]||"1fr"}">${Array.from({length:n}, (_, C) => { const c = (row.cells||[])[C] || {items:[]};
        return `<div class="fcol${c.box?" boxed":""}">${(c.items||[]).map((it, I) => `<button type="button" class="chip${sp && sp.R===R && sp.C===C && sp.I===I ? " on":""}" data-sel="${R}.${C}.${I}">${esc(FREE.BLOCKS[it.t].name)}</button>`).join("")}<button type="button" class="chip add" data-add="${R}.${C}" aria-label="Add to column ${C+1}">+</button></div>`; }).join("")}</div>
      <div class="frow-o"><div class="colpick">${COL_OPTS.map(([c,l]) => `<button type="button" data-c="${c}" aria-pressed="${row.cols===c}" title="${l}" aria-label="${l}">${colIcon(c)}</button>`).join("")}</div>
        ${fill ? `<label class="mini-sel">Height <select data-a="grow">${[[1,"Normal"],[2,"Taller"],[3,"Tallest"]].map(([v,l]) => `<option value="${v}" ${(row.grow||1)==v?"selected":""}>${l}</option>`).join("")}</select></label>` : ""}
        ${media ? `<label class="mini-chk"><input type="checkbox" data-a="bleed" ${row.bleed?"checked":""}> Edge to edge</label>` : `<label class="mini-chk"><input type="checkbox" data-a="fill" ${row.fill?"checked":""}> Fill spare space</label>`}</div>`;
    box.appendChild(el);
    $$("[data-a]", el).forEach(b => {
      const a = b.dataset.a;
      if(b.tagName === "SELECT") return b.onchange = () => { row.grow = +b.value; redraw(); };
      if(b.tagName === "INPUT") return b.onchange = () => { row[a] = b.checked; redraw(); };
      b.onclick = () => {
        if(a === "up" && R > 0) rows.splice(R-1, 0, rows.splice(R,1)[0]);
        if(a === "down" && R < rows.length-1) rows.splice(R+1, 0, rows.splice(R,1)[0]);
        if(a === "dup") rows.splice(R+1, 0, clone(row));
        if(a === "del"){ rows.splice(R, 1); toast("Row deleted. Press ⌘Z to bring it back."); }
        sel = null; hideTb(); redraw();
      };
    });
    $$(".colpick button", el).forEach(b => b.onclick = () => { setCols(row, b.dataset.c); sel = null; hideTb(); redraw(); });
    $$("[data-sel]", el).forEach(b => b.onclick = () => { const [r,c,i] = b.dataset.sel.split(".").map(Number); selectBlock(p, r, c, i); drawFree(d, p); });
    $$(".chip.add", el).forEach(b => b.onclick = () => { const [r,c] = b.dataset.add.split(".").map(Number); openAddMenu(b, p, r, c, ((rows[r].cells||[])[c]||{items:[]}).items.length); });
    const grip = $(".grip", el);
    grip.ondragstart = e => { dragRow = R; e.dataTransfer.setData("text/plain", "row"); e.dataTransfer.effectAllowed = "move"; el.classList.add("lift"); };
    grip.ondragend = () => { dragRow = null; $$(".frow", box).forEach(x => x.classList.remove("lift","dropb","dropa")); };
    el.ondragover = e => { if(dragRow == null) return; e.preventDefault(); const r = el.getBoundingClientRect(), after = e.clientY > r.top + r.height/2; $$(".frow", box).forEach(x => x.classList.remove("dropb","dropa")); el.classList.add(after ? "dropa" : "dropb"); };
    el.ondrop = e => { if(dragRow == null) return; e.preventDefault(); const r = el.getBoundingClientRect(); let to = R + (e.clientY > r.top + r.height/2 ? 1 : 0); const from = dragRow; dragRow = null; if(from < to) to--; if(from !== to){ rows.splice(to, 0, rows.splice(from,1)[0]); sel = null; hideTb(); redraw(); } else drawFree(d, p); };
  });
  $$("#fAddRow button", d).forEach(b => b.onclick = () => { const c = b.dataset.c; rows.push({cols:c, cells:Array.from({length:FREE.NCOL[c]}, () => ({items:[]}))}); redraw(); $("#fRows", d).lastElementChild.scrollIntoView({block:"nearest"}); });
  $$("#fLogo button", d).forEach(b => b.onclick = () => { D.logo = b.dataset.l; redraw(); });
  $$("#fAlign button", d).forEach(b => b.onclick = () => { D.align = b.dataset.v; redraw(); });
  $$("#fV button", d).forEach(b => b.onclick = () => { D.valign = b.dataset.v; redraw(); });
  $("#dGrid", d).onchange = e => { p.grid = e.target.checked; redraw(); };
  bindGround(d);
  const pre = $("#fPre", d), size = tplOf(p).size;
  FREE.PRESETS.forEach(pr => { const np = freePage(size, pr.id);
    const b = document.createElement("button"); b.type = "button"; b.className = "vcard"; b.appendChild(thumb(np, 128)); b.insertAdjacentHTML("beforeend", `<span>${esc(pr.name)}</span>`);
    b.onclick = () => { p.d = freePage(size, pr.id).d; sel = null; hideTb(); change(); rerender(p); drawFree(d, p); toast("Layout changed. Press ⌘Z to go back."); };
    pre.appendChild(b); });
  addPageList($("#dAddL", d), tplOf(p));
}
function setCols(row, c){
  const n = FREE.NCOL[c], cells = row.cells || (row.cells = []);
  while(cells.length < n) cells.push({items:[]});
  if(cells.length > n){ const extra = cells.splice(n); const keep = cells[n-1]; extra.forEach(x => keep.items.push(...(x.items||[]))); }
  row.cols = c;
}
function blockKey(it){ return it.t === "image" || it.t === "object" ? "img" : it.t === "stat" ? "num" : "text"; }
function selectBlock(p, R, C, I){
  const it = p.d.rows[R].cells[C].items[I], f = blockKey(it), key = `rows.${R}.cells.${C}.items.${I}.${f}`;
  setActive(idxOf(p.id)); select({pid:p.id, kind: f === "img" ? "im" : "tx", key});
}
/* the block part of the floating toolbar: size, move, card, add, delete */
function freeCtl(p){
  const sp = selPath(); if(!isFree(p) || !sp) return "";
  const row = p.d.rows[sp.R], cell = row.cells[sp.C], it = cell.items[sp.I], B = FREE.BLOCKS[it.t], n = FREE.NCOL[row.cols] || 1;
  const sizes = B.sizes ? Object.keys(B.sizes) : [];
  return `<div class="tb-g"><span class="tb-l">${ic(BLOCK_ICON[it.t])}${esc(B.name)}</span>
      ${sizes.length ? `<span class="tb-seg" role="group" aria-label="${it.t === "object" ? "Size" : "Text size"}">${sizes.map(z => `<button type="button" data-t="fb-size" data-v="${z}" aria-pressed="${(it.size||B.def)===z}" title="${it.t === "object" ? (z === "XL" ? "Fill its space" : "Smaller, with room around it") : "Text size " + z}">${z}</button>`).join("")}</span>` : ""}
      <span class="sp"></span>
      <button type="button" class="tb-i" data-t="fb-up" ${sp.I===0?"disabled":""} title="Move up" aria-label="Move up">${ic("up")}</button>
      <button type="button" class="tb-i" data-t="fb-down" ${sp.I===cell.items.length-1?"disabled":""} title="Move down" aria-label="Move down">${ic("down")}</button>
      ${n > 1 ? `<button type="button" class="tb-i" data-t="fb-left" ${sp.C===0?"disabled":""} title="Move to the column on the left" aria-label="Move left">${ic("left")}</button><button type="button" class="tb-i" data-t="fb-right" ${sp.C===n-1?"disabled":""} title="Move to the column on the right" aria-label="Move right">${ic("right")}</button>` : ""}
      <button type="button" data-t="fb-box" aria-pressed="${!!cell.box}" title="Put this column in a card">${ic("box")}Card</button>
      <button type="button" class="tb-add" data-t="fb-add">${ic("plus")}Add</button>
      <button type="button" class="tb-i" data-t="fb-rm" title="Delete" aria-label="Delete this ${esc(B.name.toLowerCase())}">${ic("trash")}</button></div>`;
}
function freeAct(t, b, p){
  const sp = selPath(); if(!sp) return;
  const row = p.d.rows[sp.R], cells = row.cells, it = cells[sp.C].items[sp.I];
  let {R, C, I} = sp;
  if(t === "fb-size") it.size = b.dataset.v;
  if(t === "fb-up" && I > 0){ const a = cells[C].items; a.splice(I-1, 0, a.splice(I,1)[0]); I--; }
  if(t === "fb-down" && I < cells[C].items.length-1){ const a = cells[C].items; a.splice(I+1, 0, a.splice(I,1)[0]); I++; }
  if((t === "fb-left" && C > 0) || (t === "fb-right")){ const to = t === "fb-left" ? C-1 : C+1; if(to >= (FREE.NCOL[row.cols]||1)) return; while(cells.length <= to) cells.push({items:[]}); cells[C].items.splice(I,1); cells[to].items.push(it); C = to; I = cells[to].items.length-1; }
  if(t === "fb-box") cells[C].box = !cells[C].box;
  if(t === "fb-add") return openAddMenu(b, p, R, C, I+1);
  if(t === "fb-rm"){ cells[C].items.splice(I,1); change(); rerender(p); deselect(); if(drawer === "layouts") renderDrawer(); toast(`${FREE.BLOCKS[it.t].name} deleted. Press ⌘Z to bring it back.`); return; }
  sel = Object.assign({}, sel, {key:`rows.${R}.cells.${C}.items.${I}.${sp.f}`});
  change(); rerender(p, true); if(drawer === "layouts") renderDrawer();
}
const ADD_ORDER = [["title","A headline"],["text","A sentence or two"],["label","Small capitals, for a tag or a date"],["image","From the library or your uploads"],["object","A Ferry drawing"],["stat","A big figure and what it counts"],["quote","Someone’s words and their name"],["button","A link people should visit"]];
function openAddMenu(anchor, p, R, C, at){
  $$(".menu").forEach(m => m.remove());
  const m = document.createElement("div"); m.className = "menu add-menu"; m.setAttribute("role", "menu");
  m.innerHTML = `<p class="menu-t">Add to this column</p>` + ADD_ORDER.map(([k, dsc]) => `<button type="button" role="menuitem" data-k="${k}">${ic(BLOCK_ICON[k])}<span><b>${esc(FREE.BLOCKS[k].name)}</b><span>${esc(dsc)}</span></span></button>`).join("");
  document.body.appendChild(m);
  const r = anchor.getBoundingClientRect(), mh = m.offsetHeight, mw = m.offsetWidth;
  m.style.top = Math.max(8, Math.min(r.bottom + 6, innerHeight - mh - 8)) + "px"; m.style.left = Math.max(8, Math.min(r.left, innerWidth - mw - 8)) + "px";
  setTimeout(() => document.addEventListener("pointerdown", function h(ev){ if(!m.isConnected){ document.removeEventListener("pointerdown", h); return; } if(!m.contains(ev.target)){ m.remove(); document.removeEventListener("pointerdown", h); } }), 0);
  $$("[data-k]", m).forEach(b => b.onclick = () => {
    m.remove(); const row = p.d.rows[R]; while(row.cells.length <= C) row.cells.push({items:[]});
    row.cells[C].items.splice(at, 0, FREE.BLOCK_NEW[b.dataset.k]()); change(); rerender(p);
    selectBlock(p, R, C, at);
    if(b.dataset.k === "image" || b.dataset.k === "object") openReplace();
    else { const el = elFor(sel); if(el){ const rg = document.createRange(); rg.selectNodeContents(el); const s = getSelection(); s.removeAllRanges(); s.addRange(rg); } }
    if(drawer === "layouts") renderDrawer();
  });
  const f = $("[data-k]", m); if(f) f.focus({preventScroll:true});
}
document.addEventListener("click", e => {
  const fa = e.target.closest && e.target.closest("#canvas .fadd[data-add]"); if(!fa || view !== "editor") return;
  const p = pageById(fa.closest(".pg").dataset.pid), [R, C] = fa.dataset.add.split(".").map(Number);
  setActive(idxOf(p.id)); openAddMenu(fa, p, R, C, 0);
});

/* ================= make an image: a Ferry prompt for Gemini ================= */
const GEN_EX = {
  photo:{who:["One engineer","Two maintenance engineers","A shift supervisor"], where:["a bottling hall, between a filler and the labeller","a steel mill control room at night","a packaging line during a shift change"]},
  cutaway:{object:["an industrial label printer","a variable speed drive","a filling machine"]},
  exploded:{object:["an operator control desk","an edge computer","a sensor gateway"]},
  object:{object:["a vibration sensor on a pump housing","a technician's field case","a control cabinet with its door open"]},
  icon:{object:["a shift handover","a maintenance alert","a supply plan"]}
};
const GEN_CROP = [["4:5 portrait","4:5 post"],["1:1 square","Square"],["16:9 landscape","16:9"],["1.91:1 landscape, 1200 × 627 pixels","Link preview"]];
const genState = {kind:null, vals:{}, crop:GEN_CROP[0][0], cut:true};
function genPrompt(g){
  const v = Object.assign({crop:genState.crop}, genState.vals);
  const txt = g.prompt.replace(/\[\[(\w+)\|([^\]]+)\]\]/g, (m, id, def) => (v[id] || "").trim() || (id === "who" ? def : `[${def}]`));
  return [txt, g.after].filter(Boolean).join("\n\n");
}
function renderGen(root, opts){
  const P = window.PB_PROMPTS || [], g = P.find(x => x.key === genState.kind);
  root.innerHTML = `<section class="gen ${opts.modal?"in-modal":"h-sec"}">
    ${opts.modal ? "" : `<div class="h-bar"><h2>Make an image</h2></div>`}
    <p class="note gen-lead">Pick what you need and say what it should show. We write the full prompt in Ferry’s style; you paste it into Gemini and bring the picture back here.</p>
    <h3 class="gen-step"><i>1</i>What do you need?</h3>
    <div class="gen-kinds">${P.map(x => { const it = LIBMAP[x.example]; return `<button type="button" class="gen-k" data-k="${x.key}" aria-pressed="${x.key===genState.kind}"><span class="gk-im ${x.key==="photo"?"":"obj"}" style="background-image:url('${it?esc(it.thumb):""}')"></span><b>${esc(x.title)}</b><span>${esc(x.makes)}</span></button>`; }).join("")}</div>
    <div id="gForm"></div></section>`;
  $$(".gen-k", root).forEach(b => b.onclick = () => { if(genState.kind !== b.dataset.k){ genState.kind = b.dataset.k; genState.vals = {}; } renderGen(root, opts); const f = $("#gForm input,#gForm textarea", root); if(f) f.focus({preventScroll:true}); $("#gForm", root).scrollIntoView({block:"nearest", behavior:"smooth"}); });
  if(!g) return;
  const F = $("#gForm", root), ex = GEN_EX[g.key] || {}, photo = g.key === "photo";
  const slots = g.slots.filter(([id]) => id !== "crop");
  F.innerHTML = `<h3 class="gen-step"><i>2</i>What should it show?</h3>
    <div class="gen-fields">${slots.map(([id, label, eg]) => `<label class="gen-f"><span>${photo ? (id === "who" ? "Who is in it" : "Where are they") : "Describe it in a few words"}</span>
        <input type="text" data-s="${id}" value="${esc(genState.vals[id]||"")}" placeholder="For example: ${esc(eg)}" autocomplete="off">
        <span class="gen-try">${(ex[id]||[]).map(t => `<button type="button" data-s="${id}" data-v="${esc(t)}">${esc(t)}</button>`).join("")}</span></label>`).join("")}
      ${photo ? `<div class="gen-f"><span>Shape</span><div class="seg" id="gCrop">${GEN_CROP.map(([v,l]) => `<button type="button" data-v="${esc(v)}" aria-pressed="${genState.crop===v}">${l}</button>`).join("")}</div></div>` : ""}</div>
    <h3 class="gen-step"><i>3</i>Copy the prompt and paste it into Gemini</h3>
    <div class="gen-go"><button type="button" class="btn primary big" id="gCopy">${ic("copy")}<span>Copy prompt</span></button>
      <a class="btn big" href="https://gemini.google.com/app" target="_blank" rel="noopener">${ic("ext")}<span>Open Gemini</span></a>
      <span class="note" id="gMsg"></span></div>
    <details class="gen-see"><summary>See the prompt</summary><pre id="gPre"></pre></details>
    <h3 class="gen-step"><i>4</i>Bring the picture back</h3>
    <label class="drop gen-drop" id="gDrop">${ic("upload")}<b>Drop what Gemini made here, or choose the file</b><span class="note">It goes into Uploads, ready to use in any post${opts.onPick ? ", and into the picture you selected" : ""}.</span><input type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif" id="gFile"></label>
    ${photo ? "" : `<label class="mini-chk gen-cut"><input type="checkbox" id="gCut" ${genState.cut?"checked":""}> Take out the beige background, so the drawing sits on any colour</label>`}
    <div id="gDone"></div>`;
  const need = () => slots.filter(([id]) => id !== "who").every(([id]) => (genState.vals[id]||"").trim());
  const sync = () => { $("#gPre", F).textContent = genPrompt(g); const ok = need(); $("#gCopy", F).disabled = !ok; $("#gMsg", F).textContent = ok ? "" : (photo ? "Say where they are first." : "Say what it shows first."); };
  $$("input[data-s]", F).forEach(i => i.oninput = () => { genState.vals[i.dataset.s] = i.value; sync(); });
  $$(".gen-try button", F).forEach(b => b.onclick = () => { genState.vals[b.dataset.s] = b.dataset.v; const i = $(`input[data-s="${b.dataset.s}"]`, F); i.value = b.dataset.v; sync(); });
  $$("#gCrop button", F).forEach(b => b.onclick = () => { genState.crop = b.dataset.v; $$("#gCrop button", F).forEach(x => x.setAttribute("aria-pressed", x === b)); sync(); });
  const cut = $("#gCut", F); if(cut) cut.onchange = () => { genState.cut = cut.checked; };
  $("#gCopy", F).onclick = async () => {
    const t = genPrompt(g); let ok = false;
    try{ await navigator.clipboard.writeText(t); ok = true; }catch(e){ const ta = document.createElement("textarea"); ta.value = t; ta.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(ta); ta.select(); try{ ok = document.execCommand("copy"); }catch(_){} ta.remove(); }
    $("#gMsg", F).textContent = ok ? "Copied. Paste it into a new Gemini chat and send." : "Copy didn’t work here. Open “See the prompt” and copy it from there.";
    if(!ok) $(".gen-see", F).open = true;
  };
  const take = async file => {
    let url = await readAnyImage(file); if(!url){ toast("That file couldn’t be read. Try a JPG, PNG or iPhone photo."); return; }
    if(!photo && genState.cut) url = await cutBeige(url);
    const id = "u"+uid(); UPL[id] = url; await idbPut(id, url);
    $("#gDone", F).innerHTML = `<div class="gen-ok"><span class="gk-im ${photo?"":"obj"}" style="background-image:url('${url}')"></span><div><b>Saved to Uploads</b><span class="note">${opts.onPick ? "It’s in your post now." : "Open any post and find it under Uploads on the left."}</span></div></div>`;
    if(opts.onPick) opts.onPick(id);
  };
  const fi = $("#gFile", F), dz = $("#gDrop", F);
  fi.onchange = () => { if(fi.files[0]) take(fi.files[0]); };
  dz.ondragover = e => { e.preventDefault(); dz.classList.add("on"); }; dz.ondragleave = () => dz.classList.remove("on");
  dz.ondrop = e => { e.preventDefault(); dz.classList.remove("on"); if(e.dataTransfer.files[0]) take(e.dataTransfer.files[0]); };
  sync();
}
/* Gemini draws Ferry objects on flat #ECE9E4; flood-fill it away from the edges so the drawing sits on Ink, Sage or Stone */
function cutBeige(url){
  return new Promise(res => { const im = new Image(); im.onerror = () => res(url); im.onload = () => {
    const c = document.createElement("canvas"); c.width = im.width; c.height = im.height; const x = c.getContext("2d"); x.drawImage(im, 0, 0);
    const D = x.getImageData(0, 0, c.width, c.height), a = D.data, W = c.width, H = c.height, seen = new Uint8Array(W*H), st = [];
    const near = i => { const r = a[i*4], g = a[i*4+1], b = a[i*4+2]; return Math.abs(r-236) + Math.abs(g-233) + Math.abs(b-228) < 42; };
    for(let i = 0; i < W; i++){ st.push(i, (H-1)*W + i); } for(let j = 0; j < H; j++){ st.push(j*W, j*W + W-1); }
    let n = 0;
    while(st.length){ const i = st.pop(); if(seen[i]) continue; seen[i] = 1; if(!near(i)) continue; a[i*4+3] = 0; n++; const px = i % W, py = (i / W) | 0;
      if(px > 0) st.push(i-1); if(px < W-1) st.push(i+1); if(py > 0) st.push(i-W); if(py < H-1) st.push(i+W); }
    if(n < W*H*.15) return res(url); // not a flat beige ground: leave it alone
    x.putImageData(D, 0, 0); res(c.toDataURL("image/png")); }; im.src = url; });
}
function openGenModal(){
  const f = selField(), target = sel && sel.kind === "im" ? Object.assign({}, sel) : null;
  if(f && !genState.kind) genState.kind = (f.cats||[]).includes("photos") ? "photo" : (f.cats||[]).includes("icons") && !(f.cats||[]).includes("objects") ? "icon" : "object";
  const m = modal(`<div class="m-head"><h2>Make an image</h2><button class="btn ghost iconbtn" data-close type="button" aria-label="Close">${ic("x")}</button></div><div class="m-body" id="gm"></div>`);
  m.querySelector(".m-box").classList.add("wide");
  renderGen($("#gm", m), {modal:true, onPick: target ? id => { const p = pageById(target.pid); if(!p) return; setP(p.d, target.key, {up:id, x:50, y:45, z:1}); change(); rerender(p); sel = target; reselect(); if(drawer && drawer !== "layouts") renderDrawer(); } : null});
}

function drawLibrary(d){
  const f = selField(), target = f ? `<div class="dr-target">${ic("img")}<span>Click one to put it in the selected ${esc((f.label||"spot").toLowerCase())}</span></div>`
    : `<p class="note dr-hint">Drag one onto your post, or click a picture on the post first.</p>`;
  if(drawer === "uploads"){
    const ups = Object.keys(UPL);
    d.innerHTML = `<div class="dr-h"><h2>Uploads</h2><p class="note">Your own photos and logos. They’re saved in this browser only.</p></div>${target}
      <label class="drop" id="dDrop">${ic("upload")}<b>Drop images or videos here, or choose files</b><span class="note">JPG, PNG, WebP or iPhone photos. MP4 or MOV videos play on the post and download as a video. Approved material only. Logos as PNG with a clear background.</span><input type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif,video/mp4,video/quicktime,video/webm" id="dFile" multiple></label>
      <div class="lgrid">${ups.map(k => `<button type="button" class="litem${UPK[k]?" isvid":""}" draggable="true" data-up="${k}" ${UPK[k]?`title="Video, ${Math.round(UPK[k].dur||0)} s"`:""}><span class="li-im" style="background-image:url('${upThumb(k)}')"></span>${UPK[k]?`<i class="li-vid">${ic("video")}${fmtDur(UPK[k].dur)}</i>`:""}</button>`).join("")}</div>`;
    const dz = $("#dDrop", d), fi = $("#dFile", d);
    fi.onchange = () => [...fi.files].forEach(upload);
    dz.ondragover = e => { e.preventDefault(); dz.classList.add("on"); }; dz.ondragleave = () => dz.classList.remove("on");
    dz.ondrop = e => { e.preventDefault(); dz.classList.remove("on"); [...e.dataTransfer.files].forEach(upload); };
  } else {
    const cats = CATS[drawer], ql = q.toLowerCase();
    const title = {photos:"Photos", objects:"Objects", icons:"Icons"}[drawer];
    d.innerHTML = `<div class="dr-h"><h2>${title}</h2><input type="search" id="dQ" placeholder="Search ${title.toLowerCase()}" value="${esc(q)}" aria-label="Search"></div>${target}` +
      cats.map(c => { const items = LIB.filter(it => it.cat === c && (!ql || it.name.toLowerCase().includes(ql))); if(!items.length) return "";
        const ok = !f || (f.cats||[]).includes(c);
        return `<div class="dr-sec ${ok?"":"dim"}"><h3>${CATNAME[c]}</h3><div class="lgrid ${c==="photos"||c==="product"||c==="portraits"?"":"obj"}">${items.map(it => `<button type="button" class="litem" draggable="true" data-id="${esc(it.id)}" title="${esc(it.name)}"><span class="li-im" style="background-image:url('${esc(it.thumb)}')"></span></button>`).join("")}</div></div>`; }).join("")
      + `${ql && !cats.some(c => LIB.some(it => it.cat === c && it.name.toLowerCase().includes(ql))) ? `<p class="note dr-hint">Nothing called “${esc(q)}” yet.</p>` : ""}<button type="button" class="gen-cta" id="dGen">${ic("spark")}<span><b>Not here? Make one with Gemini</b><small>We write the prompt in Ferry’s style</small></span></button>`;
    $("#dGen", d).onclick = openGenModal;
    const qi = $("#dQ", d); qi.oninput = () => { q = qi.value; const pos = qi.selectionStart; drawLibrary(d); const n = $("#dQ", d); n.focus(); n.setSelectionRange(pos, pos); };
  }
  $$(".litem", d).forEach(b => {
    const val = () => b.dataset.up ? {up:b.dataset.up, x:50, y:45, z:1} : {id:b.dataset.id, x:50, y:LIBMAP[b.dataset.id].cat === "portraits" ? 30 : 45, z:1};
    const cat = () => b.dataset.up ? "upload" : LIBMAP[b.dataset.id].cat;
    b.onclick = () => {
      if(!sel || sel.kind !== "im"){ toast("Click a picture on your post first, or drag this onto one."); return; }
      const p = pageById(sel.pid), fl = fieldByPath(p, sel.key);
      if(!accepts(fl, cat())){ toast(`That spot takes ${fl.cats.map(c => CATNAME[c]||c).join(" or ").toLowerCase()}.`); return; }
      setP(p.d, sel.key, val()); hideTip(); change(); rerender(p, true);
    };
    b.ondragstart = e => { dragItem = {val:val(), cat:cat()}; e.dataTransfer.setData("text/plain", "ferry"); e.dataTransfer.effectAllowed = "copy"; markDrop(true); };
    b.ondragend = () => { dragItem = null; markDrop(false); };
  });
}
const accepts = (f, cat) => !!f && f.type === "img" && (cat === "upload" || (f.cats||[]).includes(cat));
function markDrop(on){
  $$("#canvas .im[data-i]").forEach(el => {
    el.classList.remove("drop-ok","drop-no","drop-hot");
    if(!on || !dragItem) return; const p = pageById(el.closest(".pg").dataset.pid);
    el.classList.add(accepts(fieldByPath(p, el.dataset.i), dragItem.cat) ? "drop-ok" : "drop-no");
  });
  const cv = $("#canvas"); if(cv) cv.classList.toggle("dragging", !!on);
}
document.addEventListener("dragover", e => {
  if(!dragItem) return;
  const im = e.target.closest && e.target.closest("#canvas .im.drop-ok"); $$("#canvas .drop-hot").forEach(x => x !== im && x.classList.remove("drop-hot"));
  if(im){ e.preventDefault(); e.dataTransfer.dropEffect = "copy"; im.classList.add("drop-hot"); }
});
document.addEventListener("drop", e => {
  const im = e.target.closest && e.target.closest("#canvas .im.drop-ok"); if(!im || !dragItem) return;
  e.preventDefault(); const pg = im.closest(".pg"), p = pageById(pg.dataset.pid), key = im.dataset.i;
  setP(p.d, key, clone(dragItem.val)); dragItem = null; markDrop(false); hideTip(); change();
  setActive(idxOf(p.id)); sel = {pid:p.id, kind:"im", key}; rerender(p, true); if(drawer && drawer !== "layouts") renderDrawer();
});
function openReplace(){
  const f = selField(); if(!f) return; drawer = drawerFor(f) || "photos"; q = ""; renderDrawer();
  const d = $("#drawer"); d.classList.remove("pulse"); void d.offsetWidth; d.classList.add("pulse");
}
const fmtDur = s => { s = Math.round(s||0); return `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`; };
async function upload(file){
  const id = "u"+uid();
  if(/^video\//.test(file.type) || /\.(mp4|mov|m4v|webm)$/i.test(file.name)){
    if(file.size > 1024*1024*1024){ toast("That video is over 1 GB. Trim it and try again."); return; }
    toast("Reading the video…");
    const v = await readVideo(file); if(!v){ toast("That video couldn’t be played in this browser. Try an MP4 (H.264)."); return; }
    UPL[id] = v.url; UPK[id] = {kind:"video", poster:v.poster, dur:v.dur, w:v.w, h:v.h};
    await idbPut(id, {kind:"video", blob:file, poster:v.poster, dur:v.dur, w:v.w, h:v.h});
  } else {
    const url = await readAnyImage(file); if(!url){ toast("That file couldn’t be read. Try a JPG, PNG or iPhone photo."); return; }
    UPL[id] = url; await idbPut(id, url);
  }
  if(sel && sel.kind === "im"){ const p = pageById(sel.pid); setP(p.d, sel.key, {up:id, x:50, y:45, z:1}); change(); rerender(p, true); }
  renderDrawer();
}
function readVideo(file){
  return new Promise(res => {
    const u = URL.createObjectURL(file), v = document.createElement("video"); let done = false;
    const fail = () => { if(done) return; done = true; URL.revokeObjectURL(u); res(null); };
    v.muted = true; v.playsInline = true; v.preload = "auto"; v.onerror = fail; setTimeout(fail, 30000);
    v.onloadedmetadata = () => { if(!v.videoWidth) return fail(); v.currentTime = Math.min(.5, (v.duration||1)/3); };
    v.onseeked = () => { if(done) return; done = true;
      const s = Math.min(1, 1200/Math.max(v.videoWidth, v.videoHeight)), c = document.createElement("canvas");
      c.width = Math.round(v.videoWidth*s); c.height = Math.round(v.videoHeight*s); c.getContext("2d").drawImage(v, 0, 0, c.width, c.height);
      res({url:u, poster:c.toDataURL("image/jpeg", .85), dur:v.duration, w:v.videoWidth, h:v.videoHeight}); };
    v.src = u;
  });
}
const isHeic = f => /image\/hei[cf]/i.test(f.type) || /\.hei[cf]$/i.test(f.name||"");
const HEIC_JS = "https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js";
// iPhone photos (HEIC): Safari reads them as they are; elsewhere convert to JPG in the browser first
async function readAnyImage(file){
  if(!isHeic(file)) return readImage(file);
  const direct = await readImage(file); if(direct) return direct;
  toast("Converting the iPhone photo…");
  try{
    if(!window.heic2any) await loadScript(HEIC_JS);
    const out = await window.heic2any({blob:file, toType:"image/jpeg", quality:.9});
    return await readImage(new File([Array.isArray(out) ? out[0] : out], "photo.jpg", {type:"image/jpeg"}));
  }catch(e){ return null; }
}
function readImage(file){
  return new Promise(res => {
    const r = new FileReader(); r.onerror = () => res(null);
    r.onload = () => { const im = new Image(); im.onerror = () => res(null); im.onload = () => {
      const max = 2400, s = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement("canvas");
      c.width = Math.round(im.width*s); c.height = Math.round(im.height*s); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      res(file.type === "image/png" ? c.toDataURL("image/png") : c.toDataURL("image/jpeg", .9)); }; im.src = r.result; };
    r.readAsDataURL(file);
  });
}

/* ---------- Mike's rules and placeholders ---------- */
function lintText(s){
  const out = []; s = String(s||"");
  if(/—|–/.test(s)) out.push({msg:"Ferry copy doesn’t use long dashes", fix:x => x.replace(/\s*[—–]\s*/g, ", ").replace(/,\s*,/g, ",")});
  if(/(^|[^\d.,£$€])0\d\b/.test(s)) out.push({msg:"Write numbers without a leading zero", fix:x => x.replace(/(^|[^\d.,£$€])0(\d)\b/g, "$1$2")});
  if(/\[[^\]]+\]/.test(s)) out.push({msg:"Replace the words in [brackets]", soft:true});
  return out;
}
// the words a template starts with, in every form a starter can give them
function samplesFor(p){
  const t = tplOf(p); if(!t || !t.sample) return [];
  const vs = t.vsample || {}, out = [Object.assign(clone(t.sample), vs[p.v] ? clone(vs[p.v]) : {})];
  STARTERS.forEach(s => s.pages.forEach(x => { if(x.tpl === t.id && x.d) out.push(Object.assign(clone(t.sample), vs[x.v] ? clone(vs[x.v]) : {}, clone(x.d))); }));
  return out;
}
function untouched(p){
  if(isFree(p) || p.kept) return null;
  const texts = [];
  const walk = (f, path, val) => {
    if(f.type === "list"){ (val||[]).forEach((it, j) => f.item.forEach(sf => walk(sf, `${path}.${j}.${sf.k}`, it[sf.k]))); return; }
    if(f.type !== "img" && typeof val === "string" && val.trim()) texts.push([path, val]);
  };
  fieldsOf(p).forEach(f => walk(f, f.k, getP(p.d, f.k)));
  if(!texts.length) return null;
  return samplesFor(p).some(sm => texts.every(([path, val]) => getP(sm, path) === val)) ? texts[0][0] : null;
}
function pageIssues(p, i){
  const out = [];

  const walk = (f, path, val) => {
    if(f.type === "list"){ (val||[]).forEach((it, j) => f.item.forEach(sf => walk(sf, `${path}.${j}.${sf.k}`, it[sf.k]))); return; }
    if(f.type === "img"){
      if(!val){ if(!f.optional){ const l = f.label.toLowerCase(); out.push({i, path, msg:`Add ${/^[aeiou]/.test(l) ? "an" : "a"} ${l}`}); } return; }
      const it = val.id && LIBMAP[val.id]; if(it && it.sample) out.push({i, path, msg:"Stand-in portrait. Replace it with the real photo"});
      return;
    }
    lintText(val).forEach(l => out.push({i, path, msg: l.soft ? `Replace ${(String(val).match(/\[[^\]]+\]/)||[""])[0]} with the real words` : l.msg, fix:l.fix}));
  };
  fieldsOf(p).forEach(f => walk(f, f.k, getP(p.d, f.k)));
  (OVER[p.id]||[]).forEach(k => out.push({i, path:k, msg:"Too long to fit. Try fewer words"}));
  // brackets already say "write your own"; otherwise warn when nothing on the page has changed
  const u = !out.some(x => /^Replace \[/.test(x.msg)) && untouched(p); if(u) out.unshift({i, path:u, msg:"Still the sample words", keep:() => { p.kept = true; }});
  const gone = Object.values(p.tw||{}).filter(w => w.hide).flatMap(w => (w.paths||[]).flatMap(x => x.split(",")));
  return gone.length ? out.filter(x => !gone.includes(x.path)) : out;
}
function allIssues(){ const out = []; post.pages.forEach((p,i) => out.push(...pageIssues(p,i))); lintText(post.caption).filter(l => !l.soft).forEach(l => out.push({i:-1, path:"caption", msg:"Caption: "+l.msg, fix:l.fix})); return out; }
function scheduleChecks(){ clearTimeout(checkT); checkT = setTimeout(markIssues, 350); }
function updatePill(){
  const b = $("#eChk"); if(!b) return; const n = allIssues().length;
  b.className = "pill " + (n ? "warn" : "ok"); b.innerHTML = n ? `${ic("warn")}${n} to finish` : `${ic("check")}Ready to post`;
  b.title = n ? "Take me to the next thing to finish" : "Everything is filled in and on brand";
}
function markIssues(){
  if(!post || view !== "editor") return;
  $$("#canvas .flag").forEach(x => x.classList.remove("flag"));
  post.pages.forEach((p, i) => { const pg = $(`#canvas .pg[data-pid="${p.id}"]`); if(!pg) return;
    pageIssues(p, i).forEach(x => { const el = $(`[data-k="${CSS.escape(x.path)}"],[data-i="${CSS.escape(x.path)}"]`, pg) || $$(".cx[data-goto]", pg).find(c => c.dataset.goto.split(",").includes(x.path)); if(el) el.classList.add("flag"); }); });
  updatePill();
}
function nextIssue(){
  const list = allIssues(); if(!list.length){ toast("Everything is filled in and on brand. Preview it, then download."); return; }
  const x = list[chkI++ % list.length];
  if(x.i < 0){ openPreview(); return; }
  if(overview) setOverview(false);
  setActive(x.i); scrollToPage(x.i);
  const p = post.pages[x.i], pg = $(`#canvas .pg[data-pid="${p.id}"]`);
  const k = $(`[data-k="${CSS.escape(x.path)}"]`, pg) ? "tx" : $(`[data-i="${CSS.escape(x.path)}"]`, pg) ? "im" : "cx";
  const key = k === "cx" ? ($$(".cx[data-goto]", pg).find(c => c.dataset.goto.split(",").includes(x.path))||{dataset:{goto:x.path}}).dataset.goto : x.path;
  setTimeout(() => select({pid:p.id, kind:k, key}), 350);
}

/* ================= preview: the post as LinkedIn shows it ================= */
let pvI = 0;
function openPreview(){
  flush(); deselect(); view = "preview"; pvI = 0;
  const m = document.createElement("div"); m.className = "pv"; m.id = "pv";
  const n = post.pages.length, S = sizeOf(post.pages[0]);
  m.innerHTML = `<div class="pv-top"><button class="btn ghost" id="pvX" type="button">${ic("back")}<span>Back to editing</span></button><span class="sp"></span>
      <div class="seg" id="pvW" role="group" aria-label="Screen"><button type="button" data-w="desktop" aria-pressed="true">Desktop</button><button type="button" data-w="phone" aria-pressed="false">Phone</button></div>
      <button class="btn" id="pvDl" type="button">${ic("export")}<span>Download</span></button>
      <button class="btn primary" id="pvCopyImg" type="button" title="Copy the picture, then paste it into Slack or anywhere else">${ic("copy")}<span>Copy image</span></button></div>
    <div class="pv-body"><article class="lip" id="pvLi">
      <header class="lip-h"><span class="lip-av">${window.PB_LOGO_UI||""}</span><div><b>Ferry</b><span>Company page</span><span>Now · ${ic("globe")}</span></div><span class="sp"></span>${ic("dots")}</header>
      <div class="lip-cap"><textarea id="pvCap" rows="1" placeholder="Write what you want to say above the post…">${esc(post.caption||"")}</textarea><div class="lip-lint" id="pvLint"></div></div>
      ${n>1?`<div class="lip-doc-t"><b>${esc(post.name||"Untitled")}</b><span>${n} pages</span></div>`:""}
      <div class="lip-media ${n>1?"doc":""}" id="pvM" style="aspect-ratio:${S.w}/${S.h}">
        <div class="lip-track" id="pvT"></div>
        ${n>1?`<button class="lip-nav l" id="pvL" type="button" aria-label="Previous page">${ic("left")}</button><button class="lip-nav r" id="pvR" type="button" aria-label="Next page">${ic("right")}</button><div class="lip-doc-b"><span id="pvN">1 / ${n}</span></div>`:""}
      </div>
      <footer class="lip-f">${[["like","Like"],["comment","Comment"],["repost","Repost"],["send","Send"]].map(([i,l]) => `<span>${ic(i)}${l}</span>`).join("")}</footer>
    </article>
    <aside class="pv-side"><h3>Before you post</h3><div id="pvIss"></div>
      <p class="note">${n>1 ? `On LinkedIn, start a post, choose <b>Add a document</b>, upload the PDF and call it “${esc(post.name||"")}”.` : "On LinkedIn, start a post and add the image."} Paste your caption above it.</p>
      <button class="btn" id="pvCopy" type="button">${ic("copy")}<span>Copy caption</span></button></aside></div>`;
  document.body.appendChild(m);
  const track = $("#pvT", m);
  post.pages.forEach(p => { const w = document.createElement("div"); w.className = "lip-pg"; w.innerHTML = pageHTML(p); dropEmptyOptional(p, w); track.appendChild(w); });
  const go = i => { pvI = Math.max(0, Math.min(n-1, i)); track.style.transform = `translateX(${-pvI*100}%)`; const N = $("#pvN", m); if(N) N.textContent = `${pvI+1} / ${n}`; const L = $("#pvL", m), R = $("#pvR", m); if(L){ L.hidden = pvI === 0; R.hidden = pvI === n-1; } };
  const size = () => { const w = $("#pvM", m).clientWidth; $$(".lip-pg", track).forEach((el, i) => { const p = post.pages[i], s = w / sizeOf(p).w, pg = el.firstElementChild; pg.style.transform = `scale(${s})`; el.style.width = w+"px"; el.style.height = Math.round(sizeOf(p).h*s)+"px"; fit(pg); }); go(pvI); };
  if(n > 1){ $("#pvL", m).onclick = () => go(pvI-1); $("#pvR", m).onclick = () => go(pvI+1); }
  m.addEventListener("keydown", e => { if(e.target.closest("textarea")) return; if(e.key === "ArrowRight") go(pvI+1); if(e.key === "ArrowLeft") go(pvI-1); });
  const ro = new ResizeObserver(size); ro.observe($("#pvM", m)); m._ro = ro;
  $$("#pvW button", m).forEach(b => b.onclick = () => { $$("#pvW button", m).forEach(x => x.setAttribute("aria-pressed", x === b)); $("#pvLi", m).classList.toggle("phone", b.dataset.w === "phone"); });
  const capEl = $("#pvCap", m);
  const grow = () => { capEl.style.height = "auto"; capEl.style.height = capEl.scrollHeight + "px"; };
  const lint = () => { const ls = lintText(capEl.value).filter(l => !l.soft); $("#pvLint", m).innerHTML = ls.map((l,k) => `<span>${ic("warn")}${esc(l.msg)}<button type="button" data-k="${k}">Fix it</button></span>`).join("") + (capEl.value.length > 210 ? `<span class="ok">People see about the first 210 characters, then “…more”.</span>` : "");
    $$("#pvLint button", m).forEach(b => b.onclick = () => { capEl.value = ls[+b.dataset.k].fix(capEl.value); capEl.dispatchEvent(new Event("input")); }); };
  const sideIssues = () => { const list = allIssues(); $("#pvIss", m).innerHTML = list.length ? `<ul class="issues">${list.slice(0,6).map(x => `<li>${ic("warn")}<span>${x.i>=0&&n>1?`Page ${x.i+1}: `:""}${esc(x.msg)}</span></li>`).join("")}${list.length>6?`<li><span>and ${list.length-6} more</span></li>`:""}</ul><button class="btn sm" id="pvFix" type="button" style="margin-top:10px">Take me to them</button>` : `<ul class="issues"><li class="ok">${ic("check")}<span>Everything is filled in and on brand.</span></li></ul>`;
    const fx = $("#pvFix", m); if(fx) fx.onclick = () => { closePreview(); chkI = 0; nextIssue(); }; };
  capEl.oninput = () => { post.caption = capEl.value; touch(); grow(); lint(); sideIssues(); };
  grow(); lint(); sideIssues();
  $("#pvX", m).onclick = closePreview; $("#pvCopyImg", m).onclick = () => { act = n > 1 ? pvI : 0; copyImage($("#pvCopyImg", m)); }; $("#pvDl", m).onclick = e => openDownload(e, $("#pvDl", m));
  $("#pvCopy", m).onclick = async () => { try{ await navigator.clipboard.writeText(capEl.value); toast("Caption copied"); }catch(e){ capEl.select(); toast("Select the caption and copy it"); } };
  $("#pvX", m).focus({preventScroll:true});
}
function closePreview(){ const m = $("#pv"); if(m){ if(m._ro) m._ro.disconnect(); m.remove(); } const mn = $(".menu"); if(mn) mn.remove(); if(view === "preview") view = "editor"; scheduleChecks(); }

/* ================= download ================= */
function slug(s){ return String(s||"post").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"") || "post"; }
function today(){ const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; }
function openDownload(e, anchor){
  const old = $(".menu"); if(old){ old.remove(); return; }
  flush(); anchor = anchor || $("#eDl");
  const n = post.pages.length, iss = allIssues().length;
  let opts = n > 1
    ? [["pdf","PDF carousel","For LinkedIn. Each page becomes a slide people swipe through.", true], ["zip","Every page as an image",`${n} PNG files in a .zip`], ["png",`Just page ${act+1}`,"One PNG image"]]
    : [["png","Image","PNG, ready to post", true], ["pdf","PDF","If you need a document instead"]];
  const vp = n > 1 ? post.pages[act] : post.pages[0];
  if(videoable(vp)){
    if(n > 1) opts.push(["mp4",`Page ${act+1} as a video`,"MP4. LinkedIn carousels can’t play video, so post it on its own."]);
    else { opts = opts.map(o => [o[0], o[1], o[2]]); opts.unshift(["mp4","Video","MP4, ready to post on LinkedIn", true]); opts[1][1] = "Still image"; }
  }
  const m = document.createElement("div"); m.className = "menu"; m.setAttribute("role", "menu");
  m.innerHTML = (iss ? `<div class="menu-w">${ic("warn")}<span>${iss} thing${iss>1?"s":""} still to finish. You can download anyway.</span></div>` : "")
    + opts.map(([k,l,dsc,rec]) => `<button type="button" role="menuitem" data-f="${k}"><b>${esc(l)}${rec?` <em>Best for LinkedIn</em>`:""}</b><span>${esc(dsc)}</span></button>`).join("")
    + `<div class="menu-p" hidden><span id="dlMsg">Getting it ready…</span><div class="bar"><i id="dlBar"></i></div></div>`;
  document.body.appendChild(m);
  const r = anchor.getBoundingClientRect(); m.style.top = (r.bottom + 8) + "px"; m.style.right = Math.max(8, innerWidth - r.right) + "px";
  setTimeout(() => document.addEventListener("pointerdown", function h(ev){ if(!m.isConnected){ document.removeEventListener("pointerdown", h); return; } if(!m.contains(ev.target) && !anchor.contains(ev.target)){ m.remove(); document.removeEventListener("pointerdown", h); } }), 0);
  $$("[data-f]", m).forEach(b => b.onclick = () => runExport(b.dataset.f, m));
  const f = $("[data-f]", m); if(f) f.focus({preventScroll:true});
}
async function runExport(fmt, m){
  $$("[data-f]", m).forEach(b => b.disabled = true); $(".menu-p", m).hidden = false;
  const step = (t, f) => { $("#dlMsg", m).textContent = t; $("#dlBar", m).style.width = Math.round(f*100)+"%"; };
  const n = post.pages.length, S = sizeOf(post.pages[0]), name = `ferry-${slug(post.name).replace(/^ferry-/, "")}-${today()}`;
  try{
    if(fmt === "mp4"){ const p = n > 1 ? post.pages[act] : post.pages[0]; const out = await exportVideo(p, step); await offer(`${n > 1 ? `${name}-${act+1}` : name}.${out.ext}`, out.blob); }
    if(fmt === "png"){ const p = n > 1 ? post.pages[act] : post.pages[0]; step("Drawing the page…", .4); const c = await pageCanvas(p, 2); await offer(n > 1 ? `${name}-${act+1}.png` : `${name}.png`, await toBlob(c, "image/png")); }
    if(fmt === "zip"){ const z = new JSZip(); for(let i=0;i<n;i++){ step(`Page ${i+1} of ${n}…`, i/n); const c = await pageCanvas(post.pages[i], 2); z.file(`${name}-${i+1}.png`, await toBlob(c, "image/png")); } step("Packing…", .96); await offer(`${name}.zip`, await z.generateAsync({type:"blob"})); }
    if(fmt === "pdf"){ const W = S.w, H = S.h, o = H >= W ? "portrait" : "landscape";
      const doc = new jspdf.jsPDF({unit:"px", format:[W,H], orientation:o, hotfixes:["px_scaling"], compress:true});
      for(let i=0;i<n;i++){ step(`Page ${i+1} of ${n}…`, i/n); const c = await pageCanvas(post.pages[i], 2); if(i) doc.addPage([W,H], o); doc.addImage(c.toDataURL("image/jpeg", .93), "JPEG", 0, 0, W, H); }
      step("Finishing…", .97); await offer(`${name}.pdf`, doc.output("blob")); }
    step("Done", 1); setTimeout(() => m.remove(), 700);
  }catch(err){ console.error(err); step("That didn’t work: " + (err && err.message || err) + ". Try again.", 0); $$("[data-f]", m).forEach(b => b.disabled = false); }
}
let fontCSS = null;
async function pageCanvas(p, ratio){
  const off = $("#off"); window.PB_STATIC = true; try{ off.innerHTML = pageHTML(p); } finally { window.PB_STATIC = false; } dropEmptyOptional(p, off); const node = off.firstElementChild; const S = sizeOf(p);
  await document.fonts.ready;
  await Promise.all($$("img", node).map(i => i.decode ? i.decode().catch(()=>{}) : null));
  fit(node);
  if(fontCSS == null){ try{ fontCSS = await htmlToImage.getFontEmbedCSS(node); }catch(e){ fontCSS = ""; } }
  const o = {width:S.w, height:S.h, pixelRatio:ratio, fontEmbedCSS:fontCSS||undefined, backgroundColor:GROUNDS[post.ground].bg, style:{transform:"none"}};
  let c = await htmlToImage.toCanvas(node, o);
  if(/^((?!chrome|android).)*safari/i.test(navigator.userAgent)) c = await htmlToImage.toCanvas(node, o);
  off.innerHTML = ""; return c;
}
/* ---------- video: the page is cut into layers once (html-to-image), then every frame is drawn on a canvas:
   still layers as they are, videos frame by frame, rings and floating objects from the same curves the CSS uses */
const RING_T = 3.2, FLOAT_T = 3.2, FLOAT_PX = 16;
function ringOp(t, i){ const u = (((t + RING_T - i*.3) % RING_T) + RING_T) % RING_T / RING_T; return u < .12 ? .4 + .6*(u/.12) : u < .45 ? 1 - .6*((u-.12)/.33) : .4; }
function floatY(t){ let u = (t % (2*FLOAT_T)) / FLOAT_T; if(u > 1) u = 2 - u; return -FLOAT_PX * (1 - Math.cos(Math.PI*u)) / 2; }
function loadScript(src){ return new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = () => rej(new Error("a tool couldn’t load")); document.head.appendChild(s); }); }
function relRect(el, node){ const a = el.getBoundingClientRect(), b = node.getBoundingClientRect(); return {x:a.left-b.left, y:a.top-b.top, w:a.width, h:a.height}; }
function clipOf(el, node){ // the box an element is cut to by its clipping parents, and their corner radius
  let r = relRect(el, node), rad = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
  for(let a = el.parentElement; a && a !== node; a = a.parentElement){
    const cs = getComputedStyle(a); if(cs.overflow === "visible") continue;
    const q = relRect(a, node), x = Math.max(r.x, q.x), y = Math.max(r.y, q.y);
    r = {x, y, w:Math.min(r.x+r.w, q.x+q.w) - x, h:Math.min(r.y+r.h, q.y+q.h) - y}; rad = Math.max(rad, parseFloat(cs.borderTopLeftRadius) || 0);
  }
  return {r, rad};
}
function rrPath(ctx, r, rad){ ctx.beginPath(); if(ctx.roundRect && rad) ctx.roundRect(r.x, r.y, r.w, r.h, rad); else ctx.rect(r.x, r.y, r.w, r.h); }
async function exportVideo(p, step){
  const S = sizeOf(p), W = S.w, H = S.h, FPS = 30, mv = moving(p);
  step("Getting the page ready…", .02);
  const off = $("#off"); window.PB_STATIC = true; try{ off.innerHTML = pageHTML(p); } finally { window.PB_STATIC = false; } dropEmptyOptional(p, off);
  const node = off.firstElementChild;
  await document.fonts.ready; await Promise.all($$("img", node).map(i => i.decode ? i.decode().catch(()=>{}) : null)); fit(node);
  if(fontCSS == null){ try{ fontCSS = await htmlToImage.getFontEmbedCSS(node); }catch(e){ fontCSS = ""; } }
  // what moves
  const isDyn = el => el.matches(".im.vid") || (mv && (el.matches(".rings") || el.matches(".im.fl")));
  const tops = [...node.children].map((el, i) => ({el, i, z:parseInt(getComputedStyle(el).zIndex) || 0})).sort((a, b) => a.z - b.z || a.i - b.i).map(o => o.el);
  const layers = []; let cur = null;
  tops.forEach(top => {
    if(isDyn(top)){ cur = null; layers.push({kind:"dyn", el:top}); return; }
    const inner = $$(".im.vid" + (mv ? ",.rings" : ""), top);
    if(!cur){ cur = {kind:"still", els:[], hide:[]}; layers.push(cur); }
    cur.els.push(top); cur.hide.push(...inner);
    if(inner.length){ inner.forEach(el => layers.push({kind:"dyn", el})); cur = null; }
  });
  // still layers: draw each once, everything else hidden
  const bg = GROUNDS[post.ground].bg, all = new Set(tops);
  const stills = layers.filter(l => l.kind === "still");
  for(let k = 0; k < stills.length; k++){
    const L = stills[k]; step(`Drawing the still parts (${k+1} of ${stills.length})…`, .04 + .1*k/stills.length);
    all.forEach(el => el.style.visibility = L.els.includes(el) ? "" : "hidden"); L.hide.forEach(el => el.style.visibility = "hidden");
    node.style.background = layers.indexOf(L) === 0 ? "" : "transparent";
    const o = {width:W, height:H, pixelRatio:1, fontEmbedCSS:fontCSS||undefined, style:{transform:"none"}};
    if(layers.indexOf(L) === 0) o.backgroundColor = bg;
    let c = await htmlToImage.toCanvas(node, o);
    if(/^((?!chrome|android).)*safari/i.test(navigator.userAgent)) c = await htmlToImage.toCanvas(node, o);
    L.canvas = c; L.els.forEach(el => el.style.visibility = ""); L.hide.forEach(el => el.style.visibility = "");
  }
  all.forEach(el => el.style.visibility = ""); node.style.background = "";
  // moving layers
  const vids = [];
  for(const L of layers.filter(l => l.kind === "dyn")){
    const el = L.el, cl = clipOf(el, node); L.clip = cl;
    if(el.matches(".rings")){
      L.type = "rings"; const sr = relRect(el, node), col = getComputedStyle(el).color;
      L.color = col; L.ell = $$("ellipse", el).map(e => ({cx:sr.x + +e.getAttribute("cx"), cy:sr.y + +e.getAttribute("cy"), rx:+e.getAttribute("rx"), ry:+e.getAttribute("ry"), op:+e.getAttribute("stroke-opacity") || .22, sw:+e.getAttribute("stroke-width") || 2}));
    } else if(el.matches(".im.vid")){
      L.type = "video"; L.float = mv && el.matches(".fl"); L.box = relRect(el, node); L.fit = el.dataset.fitMode || "cover";
      const v = getP(p.d, el.dataset.i) || {}; L.v = v;
      const ve = document.createElement("video"); ve.muted = true; ve.playsInline = true; ve.preload = "auto"; ve.src = UPL[v.up];
      await new Promise((res, rej) => { ve.onloadeddata = res; ve.onerror = () => rej(new Error("a video couldn’t be read")); });
      L.ve = ve; L.dur = ve.duration || UPK[v.up].dur || 1; vids.push(L);
    } else {
      L.type = "float"; // an object on its own layer, drawn with an offset
      all.forEach(x => x.style.visibility = x === el ? "" : "hidden"); node.style.background = "transparent";
      const o = {width:W, height:H, pixelRatio:1, fontEmbedCSS:fontCSS||undefined, style:{transform:"none"}};
      L.canvas = await htmlToImage.toCanvas(node, o); all.forEach(x => x.style.visibility = ""); node.style.background = "";
    }
  }
  off.innerHTML = "";
  const MAX = 180, D = vids.length ? Math.min(MAX, Math.max(...vids.map(l => l.dur))) : 4 * FLOAT_T;
  const cut = vids.length && Math.max(...vids.map(l => l.dur)) > MAX;
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const ctx = cv.getContext("2d");
  const draw = t => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    layers.forEach(L => {
      if(L.kind === "still"){ ctx.drawImage(L.canvas, 0, 0); return; }
      if(L.type === "float"){ ctx.drawImage(L.canvas, 0, floatY(t)); return; }
      ctx.save(); rrPath(ctx, L.clip.r, L.clip.rad); ctx.clip();
      if(L.type === "rings"){ ctx.strokeStyle = L.color; L.ell.forEach((e, i) => { ctx.globalAlpha = e.op * ringOp(t, i); ctx.lineWidth = e.sw; ctx.beginPath(); ctx.ellipse(e.cx, e.cy, e.rx, e.ry, 0, 0, Math.PI*2); ctx.stroke(); }); }
      if(L.type === "video"){
        const b = L.box, ve = L.ve, vw = ve.videoWidth, vh = ve.videoHeight, x = L.v.x == null ? 50 : L.v.x, y = L.v.y == null ? 50 : L.v.y, z = L.v.z || 1, dy = L.float ? floatY(t) : 0;
        const sc = L.fit === "contain" ? Math.min(b.w/vw, b.h/vh) : Math.max(b.w/vw, b.h/vh), dw = vw*sc, dh = vh*sc;
        const px = L.fit === "contain" ? 50 : x, py = L.fit === "contain" ? 50 : y;
        const ox = b.x + b.w*px/100, oy = b.y + b.h*py/100 + dy;
        ctx.translate(ox, oy); ctx.scale(z, z); ctx.translate(-ox, -oy);
        ctx.drawImage(ve, b.x + (b.w-dw)*px/100, b.y + (b.h-dh)*py/100 + dy, dw, dh);
      }
      ctx.restore();
    });
  };
  const seek = t => Promise.all(vids.map(L => new Promise(res => {
    const target = Math.min(t % L.dur, L.dur - .001);
    if(Math.abs(L.ve.currentTime - target) < .0005 && L.ve.readyState >= 2) return res();
    const done = () => { L.ve.removeEventListener("seeked", done); res(); }; L.ve.addEventListener("seeked", done); L.ve.currentTime = target;
  })));
  const N = Math.round(D * FPS), label = vids.length ? "video" : "motion";
  // MP4 through WebCodecs when the browser has it; otherwise record the canvas as it plays
  let codec = null;
  if(window.VideoEncoder && W % 2 === 0 && H % 2 === 0){
    for(const c of ["avc1.640028", "avc1.4d0028", "avc1.42e028", "avc1.640033"]){ try{ const r = await VideoEncoder.isConfigSupported({codec:c, width:W, height:H, bitrate:8e6, framerate:FPS}); if(r && r.supported){ codec = c; break; } }catch(e){} }
  }
  if(codec){
    if(!window.Mp4Muxer){ step("Loading the video tools…", .15); await loadScript("https://cdn.jsdelivr.net/npm/mp4-muxer@5.2.1/build/mp4-muxer.min.js"); }
    const target = new Mp4Muxer.ArrayBufferTarget();
    const mux = new Mp4Muxer.Muxer({target, video:{codec:"avc", width:W, height:H, frameRate:FPS}, fastStart:"in-memory", firstTimestampBehavior:"offset"});
    let err = null;
    const enc = new VideoEncoder({output:(chunk, meta) => mux.addVideoChunk(chunk, meta), error:e => { err = e; }});
    enc.configure({codec, width:W, height:H, bitrate:8e6, framerate:FPS, avc:{format:"avc"}});
    for(let i = 0; i < N; i++){
      if(err) throw err;
      const t = i / FPS; if(vids.length) await seek(t); draw(t);
      const fr = new VideoFrame(cv, {timestamp:Math.round(i*1e6/FPS), duration:Math.round(1e6/FPS)});
      enc.encode(fr, {keyFrame:i % (FPS*2) === 0}); fr.close();
      while(enc.encodeQueueSize > 6) await new Promise(r => setTimeout(r, 4));
      if(i % 6 === 0) step(`Making the ${label}: ${Math.round(t)} of ${Math.round(D)} s…`, .16 + .8*i/N);
    }
    await enc.flush(); enc.close(); if(err) throw err; mux.finalize();
    if(cut) toast("Videos are cut at 3 minutes.");
    return {blob:new Blob([target.buffer], {type:"video/mp4"}), ext:"mp4"};
  }
  if(!window.MediaRecorder || !cv.captureStream) throw new Error("this browser can’t make videos. Try Chrome, Edge or Safari");
  const mime = ["video/mp4;codecs=avc1", "video/mp4", "video/webm;codecs=vp9", "video/webm"].find(m => MediaRecorder.isTypeSupported(m)) || "";
  const stream = cv.captureStream(FPS), rec = new MediaRecorder(stream, {mimeType:mime||undefined, videoBitsPerSecond:8e6}), parts = [];
  rec.ondataavailable = e => e.data.size && parts.push(e.data);
  const stopped = new Promise(r => rec.onstop = r);
  vids.forEach(L => { L.ve.loop = true; L.ve.currentTime = 0; });
  await Promise.all(vids.map(L => L.ve.play().catch(()=>{})));
  rec.start(); const t0 = performance.now();
  await new Promise(res => { const tick = () => { const t = (performance.now() - t0) / 1000; draw(t); step(`Recording the ${label}: ${Math.round(t)} of ${Math.round(D)} s…`, .16 + .8*Math.min(1, t/D)); if(t >= D) return res(); requestAnimationFrame(tick); }; tick(); });
  rec.stop(); vids.forEach(L => L.ve.pause()); await stopped;
  const mp4 = /mp4/.test(rec.mimeType || mime);
  return {blob:new Blob(parts, {type:mp4 ? "video/mp4" : "video/webm"}), ext:mp4 ? "mp4" : "webm"};
}
// the picture on the clipboard, ready to paste into Slack, an email or a doc
let copying = false;
async function copyImage(btn){
  if(copying || !post) return; copying = true; flush();
  const n = post.pages.length, i = n > 1 ? act : 0, p = post.pages[i];
  const lbl = btn && $("span", btn), was = lbl ? lbl.textContent : ""; if(lbl) lbl.textContent = "Copying…"; if(btn) btn.disabled = true;
  // the blob is handed over as a promise so Safari still counts it as part of the click
  const blobP = pageCanvas(p, 1.5).then(c => toBlob(c, "image/png"));
  try{
    if(!navigator.clipboard || !window.ClipboardItem) throw new Error("no clipboard");
    await navigator.clipboard.write([new ClipboardItem({"image/png": blobP})]);
    toast(n > 1 ? `Page ${i+1} copied. Paste it into Slack or anywhere else.` : "Copied. Paste it into Slack or anywhere else.");
  }catch(e){
    const b = await blobP.catch(() => null);
    if(b){ const u = URL.createObjectURL(b);
      modal(`<div class="m-head"><h2>Copy this image</h2><button class="btn ghost iconbtn" data-close type="button" aria-label="Close">${ic("x")}</button></div><div class="m-body"><img src="${u}" alt="" style="max-width:100%;max-height:60vh;display:block;margin:0 auto"><p class="note">This browser didn’t let us copy it straight away. Right-click the image and choose <b>Copy image</b>, or on a phone press and hold it.</p></div>`); }
    else toast("That didn’t work. Try Download instead.");
  }finally{ copying = false; if(lbl) lbl.textContent = was; if(btn) btn.disabled = false; }
}
const toBlob = (c, type) => new Promise(r => c.toBlob(r, type, .93));
async function offer(name, blob){
  if(DL){ try{ await DL.save({filename:name, data:blob}); toast("Saved " + name); return; }catch(e){ if(e && e.code === "declined") return; } }
  try{
    const u = URL.createObjectURL(blob), a = document.createElement("a"); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 8000); toast("Downloaded " + name);
    if(window.top !== window.self && !DL) showFile(name, blob);
  }catch(e){ showFile(name, blob); }
}
function showFile(name, blob){
  const u = URL.createObjectURL(blob), img = /\.png$/.test(name);
  modal(`<div class="m-head"><h2>${esc(name)}</h2><button class="btn ghost iconbtn" data-close type="button" aria-label="Close">${ic("x")}</button></div><div class="m-body">${img?`<img src="${u}" alt="" style="max-width:100%;max-height:60vh;display:block;margin:0 auto">`:""}<p class="note">If the download didn’t start, ${img?"right-click the image and choose Save image.":"open the library creator in its own browser tab and try again."}</p></div>`);
}

/* ---------------- little UI helpers ---------------- */
function modal(html){
  const opener = document.activeElement;
  const m = document.createElement("div"); m.className = "modal"; m.innerHTML = `<div class="m-box" role="dialog" aria-modal="true">${html}</div>`;
  const close = () => { m.remove(); if(opener && opener.isConnected && opener.focus) opener.focus({preventScroll:true}); };
  m.addEventListener("click", e => { if(e.target === m || e.target.closest("[data-close]")) close(); });
  m.addEventListener("keydown", e => {
    if(e.key === "Escape"){ e.preventDefault(); e.stopPropagation(); close(); }
    if(e.key === "Tab"){ const f = $$("button:not([disabled]),input,textarea,select,a[href]", m).filter(x => x.offsetParent); if(!f.length) return; const a = f[0], z = f[f.length-1];
      if(e.shiftKey && document.activeElement === a){ e.preventDefault(); z.focus(); } else if(!e.shiftKey && document.activeElement === z){ e.preventDefault(); a.focus(); } } });
  const obs = new MutationObserver(() => { if(!m.isConnected){ obs.disconnect(); if(opener && opener.isConnected && document.activeElement === document.body) opener.focus({preventScroll:true}); } }); obs.observe(document.body, {childList:true});
  document.body.appendChild(m); const f = $("[data-close],button,input,textarea", m); if(f) f.focus({preventScroll:true}); return m;
}
function confirmBox(title, text, ok, fn){
  const m = modal(`<div class="m-head"><h2>${esc(title)}</h2></div><div class="m-body"><p style="margin:0">${esc(text)}</p></div><div class="m-foot"><button class="btn" data-close type="button">Cancel</button><button class="btn primary" type="button" id="cOk">${esc(ok)}</button></div>`);
  m.querySelector(".m-box").style.width = "min(460px,100%)"; $("#cOk", m).onclick = () => { m.remove(); fn(); };
}
function toast(t){ $$(".toast").forEach(x => x.remove()); const el = document.createElement("div"); el.className = "toast"; el.textContent = t; document.body.appendChild(el); setTimeout(() => el.remove(), 2800); }

/* ---------------- boot ---------------- */
async function boot(){
  load(); await idbOpen(); loadUploads(await idbAll());
  try{ LIB = (await (await fetch("lib/library.json")).json()).items; }catch(e){ LIB = []; }
  LIBMAP = Object.fromEntries(LIB.map(it => [it.id, it]));
  try{ const s = await (await fetch("lib/logo/ferry-logo-light.svg")).text();
    window.PB_LOGO = s.replace(/<\?xml[^>]*>/,"").replace(/fill="#F9F9EF"/gi, 'fill="currentColor"').replace(/\swidth="[^"]*"/, "").replace(/\sheight="[^"]*"/, "");
    window.PB_LOGO_UI = window.PB_LOGO.replace("<svg", '<svg style="width:100%;height:auto;display:block"');
  }catch(e){ window.PB_LOGO = ""; }
  await Promise.all(["400 20px 'Ferry Slab'","300 20px 'Ferry Slab'","400 20px 'Ferry Slab Text'","300 20px 'Ferry Slab Text'","500 20px 'Ferry Mono'"].map(f => document.fonts.load(f).catch(()=>{})));
  if(location.hash === "#sheet") return renderSheet();
  const h = location.hash.match(/^#post-(\w+)/);
  if(h && POSTS.find(p => p.id === h[1])) openPost(h[1], true); else { if(h) history.replaceState(null, "", location.pathname + location.search); homeRoute(); renderHome(); }
}
/* QA: #sheet renders every layout of every template at 1/3, in one ground (?g=sage) */
function renderSheet(){
  const g = new URLSearchParams(location.search).get("g") || "ink";
  post = {ground:g, pages:[]};
  const app = $("#app"); app.style.height = "auto"; [document.documentElement, document.body].forEach(e => e.style.setProperty("overflow", "visible", "important")); app.innerHTML = `<div style="padding:20px;display:flex;flex-wrap:wrap;gap:24px;background:#888" id="sh"></div>`;
  T.forEach(t => t.variants.forEach(([vk]) => {
    const p = newPage(t.id, vk); const w = Math.round(SIZES[t.size].w/3);
    const box = document.createElement("div"); box.style.cssText = "display:flex;flex-direction:column;gap:6px;font:13px system-ui;color:#fff";
    const th = thumb(p, w, g); box.appendChild(th); box.insertAdjacentHTML("beforeend", `<span>${t.id} · ${vk}</span>`);
    $("#sh").appendChild(box); requestAnimationFrame(() => { const o = fit(th); if(o.length) box.insertAdjacentHTML("beforeend", `<span style="color:#ffb">over: ${o.join(", ")}</span>`); });
  }));
}
window.addEventListener("hashchange", () => { const h = location.hash.match(/^#post-(\w+)/); if(h && (!post || post.id !== h[1]) && POSTS.find(p => p.id === h[1])) openPost(h[1]); else if(!h && view !== "home"){ closePreview(); flush(); renderHome(); } });
boot();
}
