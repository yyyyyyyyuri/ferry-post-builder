/* Ferry sales decks: one-pagers, decks and proposals for one client, editable in place, downloaded as PowerPoint or PDF.
   Client details come in as text the person's own AI writes from their notes. Nothing leaves this browser. */
(function(){
const {PAGES, KINDS, render, W, H, esc, dims, FREE} = window.DECK;
const $ = (s, r) => (r||document).querySelector(s), $$ = (s, r) => [...(r||document).querySelectorAll(s)];
const KEY = "ferry-decks-v1", ME = "ferry-deck-me";
const uid = () => Math.random().toString(36).slice(2, 10);
const clone = o => JSON.parse(JSON.stringify(o));
const ICON = {undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>', redo:'<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>', back:'<path d="M15 6l-6 6 6 6"/>', plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>', up:'<path d="M12 19V5M6 11l6-6 6 6"/>', down:'<path d="M12 5v14M6 13l6 6 6-6"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>', trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  dl:'<path d="M12 4v12M6 10l6 6 6-6M5 20h14"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>', user:'<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 5-5 8-5s6.5 1 8 5"/>', check:'<path d="M5 12l5 5 9-10"/>',
  warn:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>', lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', pages:'<rect x="4" y="4" width="7" height="16" rx="1.5"/><path d="M14 6h6M14 10h6M14 14h6M14 18h6"/>', img:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 8"/>'};
const ic = k => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICON[k]||""}</svg>`;

/* ---------- library ---------- */
const DECK_LIB = [
  ["deck/cover-depot","Depot, trucks and conveyors","illustrations"],["deck/cover-silos","Silos and conveyor","illustrations"],["deck/case-machine","Machine cutaway","illustrations"],
  ["deck/obj-controller","Controller","objects"],["deck/obj-ledger","Ledger","objects"],["deck/obj-valve","Valve cutaway","objects"],["deck/obj-gauge","Gauge","objects"],["deck/obj-bell","Alarm bell","objects"],["deck/obj-roll","Drawing roll","objects"],
  ["deck/photo-gantry","Engineer on a gantry","photos"],["deck/photo-control-room","Control room","photos"],["deck/photo-machine-shop","Machine shop","photos"],
  ["deck/ems-hero","Mainframe","illustrations"],["deck/ems-mf","Mainframe, small","illustrations"],["deck/ems-chicken","Feed mill","illustrations"],["deck/ems-conveyor","Packing line","illustrations"],["deck/ems-bottles","Bottles","illustrations"],
  ["deck/team-1","Portrait 1","portraits"],["deck/team-2","Portrait 2","portraits"],["deck/team-3","Portrait 3","portraits"],["deck/team-4","Portrait 4","portraits"]
].map(([id,name,cat]) => ({id, name, cat, src:`lib/${id}.webp`, thumb:`lib/${id}-t.webp`}));
let LIB = [], LIBMAP = {};

/* ---------- state ---------- */
let DECKS = []; try{ DECKS = JSON.parse(localStorage.getItem(KEY)) || []; }catch(e){ DECKS = []; }
let me = {name:"", role:"", email:""}; try{ me = Object.assign(me, JSON.parse(localStorage.getItem(ME)) || {}); }catch(e){}
let deck = null, view = "home";
function persist(keepTime){
  if(typeof keepUndo === "function") keepUndo();
  if(deck && !keepTime) deck.updated = Date.now();
  try{ localStorage.setItem(KEY, JSON.stringify(DECKS)); return true; }
  catch(e){ toast("This browser has run out of room. Use smaller pictures, or delete decks you no longer need."); return false; }
}
let saveT = 0; const saveSoon = () => { clearTimeout(saveT); saveT = setTimeout(() => { persist(); savedNote(); }, 250); };
const flush = () => { const pending = !!saveT; if(saveT){ clearTimeout(saveT); saveT = 0; } if(deck) persist(!pending); };
addEventListener("beforeunload", flush);
document.title = "Ferry library creator"; document.addEventListener("visibilitychange", () => { if(document.hidden) flush(); });
let thumbSaveT = 0;
// the picture on the Library's Carry on card. It's drawn from its own copy off-screen: the page list it used to copy is hidden in narrow windows (the Claude artifact), and a hidden element comes out as an empty image
const goodThumb = t => typeof t === "string" && /^data:image\/(jpeg|png);base64,/.test(t) && t.length > 1000;
async function saveThumb(){ clearTimeout(thumbSaveT); if(!deck || !window.htmlToImage || !deck.pages.length) return; const d = deck;
  const box = document.createElement("div"); box.setAttribute("aria-hidden", "true"); box.style.cssText = "position:fixed;left:-30000px;top:0;pointer-events:none";
  const el = thumb(d, d.pages[0], 0, 190); box.appendChild(el); document.body.appendChild(box);
  try{ await Promise.all($$("img", el).map(im => im.complete ? null : new Promise(r => { im.onload = im.onerror = r; })));
    const t = await htmlToImage.toJpeg(el, {quality:.8, pixelRatio:1.4, width:el.offsetWidth, height:el.offsetHeight});
    if(goodThumb(t)){ d.thumb = t; if(d === deck) persist(true); else try{ localStorage.setItem(KEY, JSON.stringify(DECKS)); }catch(e){} } }
  catch(e){}
  finally{ box.remove(); } }
function savedNote(){ clearTimeout(thumbSaveT); thumbSaveT = setTimeout(saveThumb, 4000); const n = $("#eSaved"); if(n){ n.textContent = "Saved in this browser"; n.classList.add("on"); clearTimeout(n._t); n._t = setTimeout(() => n.classList.remove("on"), 1800); } }
/* undo: a snapshot before each change to the structure of the deck */
let UNDO = [];
function snap(){ if(!deck) return; UNDO.push(state()); REDO = []; if(UNDO.length > 60) UNDO.shift(); keepUndo(); }
function keepUndo(){ if(!deck) return; try{ sessionStorage.setItem("ferry-deck-undo-" + deck.id, JSON.stringify(UNDO.slice(-25))); }catch(e){} }
let REDO = [];
const state = () => JSON.stringify({pages:deck.pages, client:deck.client, rep:deck.rep, weeks:deck.weeks, fixes:deck.fixes, name:deck.name, date:deck.date});
function restore(st, msg){ const keep = sel; Object.assign(deck, JSON.parse(st)); persist(); renderEditor(); setTimeout(() => goPage(Math.min(keep, deck.pages.length-1)), 30); toast(msg); }
function undo(){ if(!deck || !UNDO.length) return toast("Nothing to undo."); flushText(); REDO.push(state()); restore(UNDO.pop(), "Undone. Press Shift+Cmd+Z to redo."); }
function redo(){ if(!deck || !REDO.length) return toast("Nothing to redo."); UNDO.push(state()); restore(REDO.pop(), "Redone."); }
let textSnap = null; const flushText = () => { textSnap = null; };
document.addEventListener("keydown", e => {
  if(view !== "editor" || !(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== "z") return;
  const a = document.activeElement; if(a && (a.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(a.tagName))) return;
  if($(".scrim")) return; e.preventDefault(); e.shiftKey ? redo() : undo(); });

/* ---------- helpers ---------- */
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const fmtDate = s => { const d = s ? new Date(s + "T12:00") : new Date(); return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`; };
const fmtMonth = s => { const d = s ? new Date(s + "T12:00") : new Date(); return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`; };
const today = () => new Date().toISOString().slice(0,10);
function getP(o, path){ return path.split(".").reduce((a,k) => a == null ? a : a[k], o); }
function setP(o, path, v){ const ks = path.split("."); let a = o; ks.slice(0,-1).forEach(k => { if(a[k] == null) a[k] = {}; a = a[k]; }); a[ks[ks.length-1]] = v; }
const kindOf = d => KINDS.find(k => k.id === d.kind) || KINDS[0];
function ctxFor(d, i){
  const c = d.client || {}, r = d.rep || {};
  return {client:{name:c.name||"[Client]", short:c.short||c.name||"[Client]", unit:c.unit||"", logo:c.logo||null},
    rep:{name:r.name||"[Your name]", role:r.role ? (/ferry/i.test(r.role) ? r.role : r.role + ", Ferry") : "[Role], Ferry", email:r.email||"[email]@deployferry.io"},
    doc:kindOf(d).doc, weeks:+d.weeks||6, fixes:+d.fixes||5, date:fmtDate(d.date), month:fmtMonth(d.date), sample:!!d.sample, pageNo:i+1, src:srcOf};
}
function srcOf(v){ if(!v) return null; if(v.up) return (deck && deck.assets && deck.assets[v.up]) || null; const it = LIBMAP[v.id]; return it ? it.src : null; }
const tokens = c => ({S:c.short||c.name||"[Client]", C:c.name||"[Client]", U:c.unit||"[the unit]", sample:false});
function newPage(t, v, c, sample, kind, preset){
  const P = PAGES[t]; const tk = Object.assign(tokens(c), {sample:!!sample, docLower:(kind?kind.doc:"proposal").toLowerCase()});
  return {id:uid(), t, v: v || P.variants[0].k, d: P.data(tk, preset)};
}
const PRESET_NAMES = Object.fromEntries(Object.entries(FREE.presets({})).map(([k, v]) => [k, v.name]));
function pageName(p){ const P = PAGES[p.t]; if(!P.free) return P.name; if(p.d.preset === "brochure") return "One-pager"; return PRESET_NAMES[p.d.preset] || "Page"; }
function pageHTML(d, p, i){ return render(p, ctxFor(d, i)); }
function thumb(d, p, i, w){
  const D = dims(p), bh = Math.round(w * H / W), s = D.portrait ? bh / D.h : w / W, el = document.createElement("div"); el.className = "thumb"; el.setAttribute("aria-hidden", "true"); el.style.width = Math.round(D.w*s) + "px"; el.style.height = Math.round(D.h*s) + "px";
  el.innerHTML = pageHTML(d, p, i); $$(".fadd", el).forEach(x => x.remove()); el.firstElementChild.style.transform = `scale(${s})`; return el;
}
function toast(msg, act, fn, ms){
  $$(".toast").forEach(t => t.remove());
  const t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.innerHTML = `<span>${esc(msg)}</span>`;
  if(act){ const b = document.createElement("button"); b.type = "button"; b.textContent = act; b.onclick = () => { t.remove(); fn(); }; t.appendChild(b); }
  document.body.prepend(t); setTimeout(() => t.remove(), ms || 8000);
}
function modal(html, cls){
  const opener = document.activeElement; $$(".toast").forEach(t => t.remove());
  const s = document.createElement("div"); s.className = "scrim"; s.innerHTML = `<div class="modal ${cls||""}" role="dialog" aria-modal="true">${html}</div>`;
  document.body.appendChild(s);
  const close = () => { s.remove(); document.removeEventListener("keydown", onk); if(opener && opener.isConnected && opener.focus) opener.focus(); };
  const onk = e => {
    if(!s.isConnected) return document.removeEventListener("keydown", onk);
    if(e.key === "Escape"){ e.preventDefault(); close(); }
    if(e.key === "Tab"){ const f = $$("button:not([disabled]),input:not([type=hidden]):not([hidden]),textarea,select,[tabindex='0']", s).filter(x => x.offsetParent); if(!f.length) return;
      const a = f[0], z = f[f.length-1]; if(e.shiftKey && document.activeElement === a){ e.preventDefault(); z.focus(); } else if(!e.shiftKey && document.activeElement === z){ e.preventDefault(); a.focus(); } else if(!s.contains(document.activeElement)){ e.preventDefault(); a.focus(); } }
    if(e.key === "Enter" && e.target.tagName === "INPUT" && e.target.type !== "file"){ const ok = $(".m-foot .primary", s); if(ok){ e.preventDefault(); ok.click(); } } };
  document.addEventListener("keydown", onk);
  s.addEventListener("mousedown", e => { if(e.target === s) close(); });
  $$("[data-close]", s).forEach(b => b.onclick = close);
  const f = $("input,textarea,button:not([data-close])", s); if(f) setTimeout(() => f.focus(), 30);
  return {el:s, close};
}
function confirmBox(title, text, yes, fn){
  const m = modal(`<div class="m-head"><h2>${esc(title)}</h2></div><div class="m-body"><p style="margin:0">${esc(text)}</p></div><div class="m-foot"><button class="btn" data-close type="button">Cancel</button><button class="btn primary" id="cfY" type="button">${esc(yes)}</button></div>`, "sm");
  $("#cfY", m.el).onclick = () => { m.close(); fn(); };
  setTimeout(() => $("[data-close]", m.el).focus(), 40);
}
function menu(anchor, items){
  $$(".menu").forEach(m => m.remove());
  const m = document.createElement("div"); m.className = "menu"; m.setAttribute("role", "menu");
  items.forEach(([b, s, fn]) => { const x = document.createElement("button"); x.type = "button"; x.setAttribute("role", "menuitem"); x.innerHTML = `<div><b>${esc(b)}</b><span>${esc(s)}</span></div>`; x.onclick = () => { m.remove(); fn(); }; m.appendChild(x); });
  document.body.appendChild(m);
  const r = anchor.getBoundingClientRect(); m.style.top = (r.bottom + 6 + scrollY) + "px"; m.style.left = Math.max(10, Math.min(innerWidth - m.offsetWidth - 10, r.right - m.offsetWidth)) + "px";
  const shut = back => { m.remove(); if(back) anchor.focus(); };
  m.addEventListener("keydown", e => { const bs = $$("button", m), i = bs.indexOf(document.activeElement);
    if(e.key === "Escape"){ e.preventDefault(); shut(true); }
    if(e.key === "ArrowDown"){ e.preventDefault(); bs[(i+1) % bs.length].focus(); }
    if(e.key === "ArrowUp"){ e.preventDefault(); bs[(i-1+bs.length) % bs.length].focus(); }
    if(e.key === "Tab"){ e.preventDefault(); shut(true); } });
  m.addEventListener("focusout", () => setTimeout(() => { if(m.isConnected && !m.contains(document.activeElement)) shut(false); }, 0));
  setTimeout(() => document.addEventListener("mousedown", function h(e){ if(!m.contains(e.target)){ m.remove(); document.removeEventListener("mousedown", h); } }), 0);
  const f = $("button", m); if(f) f.focus();
}
const BRK = /\[[^\]\n]{1,120}\]/;
const STRAY = s => (s.match(/\[/g)||[]).length !== (s.match(/\]/g)||[]).length;
const DASH = /\s[\u2013\u2014]\s|\u2014|\d\s?\u2013\s?\d/;
const undash = v => String(v).replace(/(\d)\s*[\u2013\u2014]\s*(\d)/g, "$1 to $2").replace(/\s+[\u2013\u2014]\s+/g, ", ").replace(/\u2014/g, ", ").replace(/\u2013/g, " to ");
const lowerName = k => k.id === "proposal" ? "Proof of Concept proposal" : k.name.toLowerCase();
const WORDS = ["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen"];
/* the length of the Proof of Concept: every page reads it from {N} tokens, so only the timeline's bars need moving */
function setLength(d, n){
  const o = +d.weeks || 6; n = Math.max(2, Math.min(16, Math.round(+n) || o)); if(n === o) return false;
  const k = n / o, r2 = v => Math.round(v * k * 2) / 2;
  d.pages.forEach(p => { if(p.t !== "plan") return; (p.d.rows||[]).forEach(r => { r.from = Math.min(n - .5, r2(+r.from||0)); r.to = Math.min(n, Math.max(r.from + .5, r2(+r.to||0))); }); (p.d.marks||[]).forEach(m => m.week = Math.min(n, Math.round((+m.week||0) * k))); p.d.weeks = n; });
  d.weeks = n; return true;
}
function setFixes(d, n){ n = Math.max(1, Math.min(20, Math.round(+n) || 5)); if(n === (+d.fixes||5)) return false; d.fixes = n; return true; }

/* ---------- home ---------- */
addEventListener("pagehide", () => clearTimeout(window.__backT));
function renderHome(missing){
  flush();
  const fromLib = document.referrer && new URL(document.referrer).origin === location.origin && /\/(index\.html)?$/.test(new URL(document.referrer).pathname);
  if(!missing && fromLib && history.length > 1){ history.back(); window.__backT = setTimeout(() => { location.href = "index.html"; }, 700); return; }
  
  location.replace("index.html" + (missing ? "#missing" : ""));
}
function ago(t){ const m = Math.round((Date.now() - (t||0)) / 60000); if(m < 1) return "edited just now"; if(m < 60) return `edited ${m} min ago`; const h = Math.round(m/60); if(h < 24) return `edited ${h} h ago`; const d = new Date(t); return `edited ${d.getDate()} ${MONTHS[d.getMonth()].slice(0,3)}`; }
function copyDeck(d){ const c = clone(d); c.id = uid(); c.name = d.name.replace(/( \(copy\))?$/, " (copy)"); c.updated = Date.now(); DECKS.push(c); persist(); return c; }
/* ---------- making a deck ---------- */
function makeDeck(kindId, client, sample){
  const k = KINDS.find(x => x.id === kindId);
  const d = {id:uid(), kind:kindId, client:Object.assign({name:"", short:"", unit:"", logo:null}, client), rep:Object.assign({}, me), date:today(), sample:!!sample, weeks:6, fixes:5, assets:{}, updated:Date.now()};
  d.pages = k.pages.map(([t, v, pr]) => newPage(t, v, d.client, sample, k, pr));
  d.name = `${d.client.name || "Untitled"}, ${lowerName(k)}`;
  return d;
}
const has = v => v != null && String(v).trim() !== "";
function applyInfo(d, info){
  const pick = (o, k) => o && has(o[k]) ? undash(String(o[k]).trim()) : null;
  const set = (p, k, v) => { if(has(v)) p.d[k] = undash(String(v).trim()); };
  const pr = info.problem || {}, cov = info.cover || {}, met = info.met || {};
  const points = (pr.points || []).filter(x => x && (has(x.title) || has(x.text))).slice(0, 4).map(x => ({title:pick(x,"title")||"[Point]", text:pick(x,"text")||"[One sentence that backs it up.]", num:pick(x,"number")||pick(x,"num")||"[0]", unit:pick(x,"unit")||"[what it counts]"}));
  const heard = met.who || met.role || met.date ? `What we heard from ${pick(met,"who")||"[Name]"}, ${pick(met,"role")||"[Role]"}, on ${pick(met,"date")||"[date]"}.` : null;
  d.pages.forEach(p => {
    if(p.t === "cover" || p.t === "onepager"){ set(p, "title", cov.title); set(p, "sub", cov.sub); }
    if(p.t === "problem"){ set(p, "head", pr.head); if(heard) p.d.sub = heard; if(points.length >= 2) p.d.points = points; set(p, "quote", pr.quote && `“${String(pr.quote).replace(/^["“]|["”]$/g,"")}”`); set(p, "quoteBy", pr.quoteBy); set(p, "fine", pr.source && "Source: " + String(pr.source).replace(/^source:\s*/i, "")); }
    if(p.t === "success" && (info.measures||[]).length >= 2) p.d.kpis = info.measures.slice(0, 5).map(m => ({name:pick(m,"name")||"[Measure]", base:pick(m,"today")||pick(m,"base")||"[Today]", target:pick(m,"target")||"[Target]", unit:pick(m,"unit")||"[unit]", line:pick(m,"why")||pick(m,"line")||"[What it shows]", how:pick(m,"how")||"[How it is measured]", owner:pick(m,"owner")||"[Owner]"}));
    if(p.t === "data" && (info.sources||[]).length >= 2) p.d.rows = info.sources.slice(0, 9).map(s => ({source:pick(s,"source")||"[Source]", format:pick(s,"format")||"[Format]", owner:pick(s,"owner")||"[Owner]", when:pick(s,"by")||"Week 1"}));
    if(p.t === "problem" && has(pr.quote) && !BRK.test(pr.quote) && p.v === "list") p.v = "words";
    if(p.t === "next" && (info.next||[]).length) p.d.steps = info.next.slice(0, 4).map(s => ({text:pick(s,"step")||pick(s,"text")||"[Step]", when:pick(s,"by")||pick(s,"when")||"[By date]"}));
  });
  const poc = info.poc || {}, fee = pick(poc, "fee"), wk = parseInt(String(poc.weeks||"").replace(/[^0-9]/g, ""), 10);
  if(wk >= 2 && wk <= 16) setLength(d, wk);
  const fx = parseInt(String(poc.fixes||"").replace(/[^0-9]/g, ""), 10); if(fx >= 1 && fx <= 20) setFixes(d, fx);
  const pays = (Array.isArray(poc.payment) ? poc.payment : []).filter(x => x && has(x.amount) && !BRK.test(x.amount));
  if(pays.length) d.pages.forEach(p => { if(p.t === "fees") p.d.pay = pays.slice(0, 3).map(x => ({when:pick(x,"when")||"[When]", amount:pick(x,"amount")})).concat(p.d.pay.filter(x => /deployment/i.test(x.when)).slice(0,1)); });
  if(fee && !BRK.test(fee)) d.pages.forEach(p => { if(p.t === "fees" && p.d.rows && p.d.rows[0]) p.d.rows[0].fee = fee; });
  const left = [];
  if(typeof poc.payment === "string" && has(poc.payment) && !BRK.test(poc.payment)) left.push("Payment: " + pick(poc, "payment"));
  (Array.isArray(info.other) ? info.other : info.other ? [info.other] : []).forEach(x => { if(has(x) && !BRK.test(x)) left.push(undash(String(x).trim())); });
  d.notes = left;
}
function parseReply(txt){
  let s = String(txt||"").trim(); if(!s) return {err:"Paste the reply first."};
  s = s.replace(/```(?:json)?/gi, "");
  const a = s.indexOf("{"), b = s.lastIndexOf("}");
  if(a < 0 || b < a) return {err:"That doesn’t look like the reply. Paste everything your AI wrote back, from the first { to the last }."};
  try{ return {info:JSON.parse(s.slice(a, b+1))}; }
  catch(e){ try{ return {info:JSON.parse(s.slice(a, b+1).replace(/,\s*([}\]])/g, "$1"))}; }catch(e2){ return {err:"The reply is cut short or changed. Ask your AI to send the whole block again, then paste all of it."}; } }
}
function promptFor(kind, c){
  const shape = {
    client:{name:"Full company name", short:"How you would name them in a sentence, e.g. Northgate", unit:"The unit, line or site this is about, in three words or fewer, e.g. Unit 3"},
    poc:{weeks:"Length of the Proof of Concept in weeks, as a number, or [weeks]", fee:"The fixed fee for the Proof of Concept, e.g. £42,000, or [fee]", fixes:"How many fixes or changes the Proof of Concept delivers, as a number, or [fixes]", payment:[{when:"When a payment is due, e.g. On signature", amount:"How much, e.g. £21,000"}]},
    met:{who:"Name of the person we spoke to", role:"Their role", date:"Date of the conversation, e.g. 12 December"},
    cover:{title:"What changes for them, in under eight words, ending with a full stop", sub:"One sentence on what Ferry would do, in plain words"},
    problem:{head:"Their problem as one plain sentence, with a number if the notes give one", points:[{title:"A point, under eight words", text:"One sentence that backs it up", number:"A number from the notes, or [number]", unit:"What the number counts, e.g. alarms a shift"}], quote:"Something they said, in their words, if the notes have it", quoteBy:"Name, role, company", source:"Where the numbers came from and when"},
    measures:[{name:"What we would measure", today:"The figure today", target:"The figure we would aim for", unit:"What it counts", why:"One line on what it shows", how:"How it is measured, from their systems", owner:"Who on their side owns it"}],
    sources:[{source:"A document or system we would need", format:"Export, historian access, document store, PDF…", owner:"Who on their side holds it"}],
    next:[{step:"What happens next, as an action", by:"By when"}],
    other:["Anything else agreed or asked for that the fields above do not cover, one line each"]
  };
  return `I am preparing a Ferry ${lowerName(kind)} for ${c.name || "a client"}. Read my notes at the end and fill in the JSON below.

Rules:
- Use only what is in my notes. Do not invent names, numbers, dates or quotes.
- If something is not in my notes, write it in square brackets, like [Name] or [number].
- Plain British English, short sentences, written the way an engineer would explain it to a plant manager.
- No dashes of any kind as punctuation, not even in ranges: write "6 to 8 weeks". Numbers without leading zeros.
- Two to four problem points, two to five measures, the sources we would need, one to three next steps.
- Reply with the JSON only, nothing before or after it.

${JSON.stringify(shape, null, 2)}

My notes:
[Paste your notes, emails or call transcript here]`;
}

let setupState = null;
function renderSetup(kindId){
  view = "setup";
  const k = KINDS.find(x => x.id === kindId); document.title = `New ${lowerName(k)} · Ferry library creator`;
  setupState = setupState && setupState.kind === kindId ? setupState : {kind:kindId, way:"ai", reply:"", step:1, client:{name:"", short:"", unit:"", logo:null}, date:today()};
  const S = setupState, two = k.id !== "onepager"; if(!two){ S.way = "blank"; S.step = 1; }
  $("#app").innerHTML = `<div class="wrap"><div class="h-wrap setup">
    <nav class="h-nav"><button class="btn ghost" id="sBack" type="button">${ic("back")}<span>Library</span></button></nav>
    <h1>New ${esc(lowerName(k))}</h1><p class="lede">${esc(k.about)}</p>
    ${two ? `<ol class="stepper" aria-label="Steps"><li aria-current="${S.step===1?"step":"false"}"><i>1</i>The client and you</li><li aria-current="${S.step===2?"step":"false"}"><i>2</i>How to fill it in</li></ol>` : ""}
    <div class="box" id="s1" ${S.step===1?"":"hidden"}><h2>Who is it for?</h2>
      <div class="fields">
        <label class="f" id="fName">Client<input id="cName" autocomplete="off" placeholder="e.g. Northgate Chemicals" value="${esc(S.client.name)}"><small>Their full company name, as it should appear on the cover.</small></label>
        <label class="f">Short name<input id="cShort" autocomplete="off" placeholder="e.g. Northgate" value="${esc(S.client.short)}"><small>How you name them in a sentence.</small></label>
        <label class="f" ${two ? "" : "hidden"}>Site or unit<input id="cUnit" autocomplete="off" placeholder="e.g. Unit 3" value="${esc(S.client.unit)}"><small>Where the work starts. Leave it empty if you don’t know yet.</small></label>
        <label class="f" ${two ? "" : "hidden"}>Date on the cover<input id="cDate" type="date" value="${esc(S.date)}"></label>
        <div class="f wide"><b>Their logo</b><div class="logo-up" id="lgW"></div><small>A PNG or SVG with a clear background works best. You can add it later too.</small></div>
      </div>
      <h2 style="margin-top:26px">You <small>Remembered in this browser for next time</small></h2>
      <div class="fields">
        <label class="f">Your name<input id="mName" autocomplete="name" placeholder="Your name" value="${esc(me.name)}"></label>
        <label class="f">Your role<input id="mRole" autocomplete="organization-title" placeholder="e.g. Head of Partnerships" value="${esc(me.role)}"></label>
        <label class="f wide">Email<input id="mEmail" type="email" autocomplete="email" placeholder="name@deployferry.io" value="${esc(me.email)}"></label>
      </div>
    </div>
    ${two ? `<div class="box" id="s2" ${S.step===2?"":"hidden"}><h2>How do you want to fill it in?</h2>
      <p class="note" style="margin:8px 0 0">Ferry’s side is already written. This is about the client’s side: their problem, their numbers, what happens next.</p>
      <div class="ways" role="radiogroup" aria-label="How to fill it in">
        <button type="button" role="radio" class="way" data-w="ai" aria-checked="${S.way==="ai"}" aria-pressed="${S.way==="ai"}"><b>From my notes</b><span>Your AI turns your call notes into the client’s side. You paste its answer back here.</span></button>
        <button type="button" role="radio" class="way" data-w="blank" aria-checked="${S.way==="blank"}" aria-pressed="${S.way==="blank"}"><b>I’ll type it in</b><span>You get the pages with [brackets] where the client’s details go, and type over them.</span></button>
      </div>
      <div id="wayBody"></div>
    </div>` : ""}
    <div class="go">${two && S.step === 2 ? `<button class="btn" id="sPrev" type="button">${ic("back")}<span>Back</span></button>` : `<button class="btn ghost" id="sEx" type="button">Just looking? See an example</button>`}<span class="sp"></span>
      ${two && S.step === 1 ? `<button class="btn primary" id="sNext" type="button">Next: how to fill it in</button>` : `<button class="btn primary" id="sGo" type="button">Make the ${esc(lowerName(k))}</button>`}</div>
  </div></div>`;
  const sync = () => { S.client.name = $("#cName").value.trim(); S.client.short = $("#cShort").value.trim(); S.client.unit = $("#cUnit").value.trim(); S.date = $("#cDate").value || today();
    me = {name:$("#mName").value.trim(), role:$("#mRole").value.trim(), email:$("#mEmail").value.trim()}; try{ localStorage.setItem(ME, JSON.stringify(me)); }catch(e){} };
  $$(".setup input").forEach(i => { i.addEventListener("input", sync); i.addEventListener("keydown", e => { if(e.key === "Enter"){ e.preventDefault(); ($("#sNext") || $("#sGo")).click(); } }); });
  const drawLogo = () => { const w = $("#lgW"); w.innerHTML = `${S.client.logo ? `<img src="${esc(S.client.logo)}" alt="Their logo">` : `<span class="note">No logo yet. Their name is used instead.</span>`}<button class="btn sm" id="lgB" type="button">${ic("img")}<span>${S.client.logo ? "Replace" : "Upload their logo"}</span></button><input type="file" id="lgI" accept="image/png,image/svg+xml,image/jpeg,image/webp" hidden>${S.client.logo ? `<button class="btn sm ghost" id="lgX" type="button">Remove</button>` : ""}`;
    $("#lgB").onclick = () => $("#lgI").click();
    $("#lgI").onchange = async e => { const f = e.target.files[0]; if(!f) return; S.client.logo = f.type === "image/svg+xml" ? await new Promise(res => { const rd = new FileReader(); rd.onload = () => res(rd.result); rd.readAsDataURL(f); }) : await shrink(f, 700, true); drawLogo(); $("#lgB").focus(); };
    const x = $("#lgX"); if(x) x.onclick = () => { S.client.logo = null; drawLogo(); $("#lgB").focus(); }; };
  drawLogo();
  const needName = () => { if(S.client.name) return true; const f = $("#fName"); f.classList.add("err"); if(!$(".errm", f)) f.insertAdjacentHTML("beforeend", `<span class="errm">Add the client’s name.</span>`); $("#cName").focus(); return false; };
  const nx = $("#sNext"); if(nx) nx.onclick = () => { sync(); if(!needName()) return; S.step = 2; renderSetup(kindId); setTimeout(() => { const h = $("#s2 h2"); if(h){ h.tabIndex = -1; h.focus(); } }, 30); };
  const pv = $("#sPrev"); if(pv) pv.onclick = () => { S.step = 1; renderSetup(kindId); setTimeout(() => $("#cName").focus(), 30); };
  const ex = $("#sEx"); if(ex) ex.onclick = () => { sync(); const d = makeDeck(k.id, {name:"Northgate Chemicals", short:"Northgate", unit:"Unit 3"}, true); d.date = S.date; d.rep = Object.assign({}, me); DECKS.push(d); persist(); setupState = null; openDeck(d.id); };
  $("#cName").addEventListener("input", () => { const sh = $("#cShort"); if(!sh.dataset.touched){ sh.value = $("#cName").value.trim().split(/\s+/)[0] || ""; sync(); } });
  $("#cShort").addEventListener("input", e => e.target.dataset.touched = "1");
  $("#sBack").onclick = () => renderHome();
  $$(".way").forEach((b, n, all) => { b.tabIndex = b.getAttribute("aria-checked") === "true" ? 0 : -1; b.onkeydown = e => { if(!/Arrow(Left|Right|Up|Down)/.test(e.key)) return; e.preventDefault(); const o = all[(n + (/Right|Down/.test(e.key) ? 1 : all.length - 1)) % all.length]; o.click(); o.focus(); }; });
  if(!$$(".way").some(b => b.tabIndex === 0) && $(".way")) $(".way").tabIndex = 0;
  $$(".way").forEach(b => b.onclick = () => { $$(".way").forEach(x => x.tabIndex = x === b ? 0 : -1); sync(); S.way = b.dataset.w; $$(".way").forEach(x => { x.setAttribute("aria-pressed", x === b); x.setAttribute("aria-checked", x === b); }); drawWay(); });
  function drawWay(){
    const wb = $("#wayBody"); if(!wb) return;
    if(S.way === "ai"){
      wb.innerHTML = `<div class="steps">
        <div class="step"><i>1</i><div><b>Copy the prompt</b><p class="note">It tells your AI exactly what to fill in, and to put anything it doesn’t know in [brackets].</p><button class="btn" id="cpP" type="button">${ic("copy")}<span>Copy the prompt</span></button></div></div>
        <div class="step"><i>2</i><div><b>Paste it into your AI with your notes</b><p class="note">Claude, ChatGPT or Copilot. Add your call notes, emails or a transcript where the prompt says, and send it.</p></div></div>
        <div class="step"><i>3</i><div><label class="f" for="reply"><b>Paste the reply here</b></label><p class="note">Everything your AI writes back. You can change any of it on the pages afterwards.</p><label class="f"><textarea id="reply" spellcheck="false" placeholder='{ "client": { "name": "…" }, … }'>${esc(S.reply)}</textarea></label><div class="parsed" id="parsed" aria-live="polite"></div></div></div>
      </div>
      <div class="privacy">${ic("lock")}<span>Your notes stay in your AI. Only its reply comes here, and the deck is saved in this browser alone.</span></div>`;
      $("#cpP").onclick = async () => { sync(); const t = promptFor(k, S.client); try{ await navigator.clipboard.writeText(t); toast("Prompt copied. Paste it into your AI with your notes."); }catch(e){ const m = modal(`<div class="m-head"><h2>Copy the prompt</h2><button class="btn ghost iconbtn" data-close type="button" aria-label="Close">${ic("x")}</button></div><div class="m-body"><label class="f"><textarea style="min-height:360px" readonly>${esc(t)}</textarea></label><p class="note">Select it all and copy it.</p></div>`); $("textarea", m.el).select(); } };
      const r = $("#reply"), out = $("#parsed");
      const check = () => { S.reply = r.value; if(!r.value.trim()){ out.textContent = ""; out.className = "parsed"; return; }
        const p = parseReply(r.value); if(p.err){ out.textContent = p.err; out.className = "parsed bad"; return; }
        const i = p.info, c = i.client || {};
        if(c.name && !$("#cName").value.trim()){ $("#cName").value = c.name; $("#cShort").value = c.short || c.name.split(/\s+/)[0]; }
        if(c.unit && !$("#cUnit").value.trim()) $("#cUnit").value = c.unit;
        sync();
        const n = ((i.problem||{}).points||[]).length, m = (i.measures||[]).length, s = (i.sources||[]).length;
        out.innerHTML = `${ic("check")} Read it: ${n} problem ${n===1?"point":"points"}, ${m} ${m===1?"measure":"measures"}, ${s} ${s===1?"source":"sources"}.`; out.className = "parsed ok"; };
      r.addEventListener("input", check); check();
    } else if(S.way === "blank"){
      wb.innerHTML = `<p class="note" style="margin:18px 0 0">The pages start with Ferry’s own words filled in and the client’s side in [brackets]. The check button in the editor takes you through every bracket that’s left.</p>`;
    } else {
      wb.innerHTML = `<p class="note" style="margin:18px 0 0">Northgate Chemicals is made up. Every name and number in it is a sample. Use it to see what a finished ${esc(lowerName(k))} looks like.</p>`;
    }
  }
  drawWay();
  const go = $("#sGo"); if(go) go.onclick = () => {
    sync();
    let info = null;
    if(S.way === "sample"){ const d = makeDeck(k.id, {name:"Northgate Chemicals", short:"Northgate", unit:"Unit 3"}, true); d.date = S.date; d.rep = Object.assign({}, me); DECKS.push(d); persist(); setupState = null; return openDeck(d.id); }
    if(S.way === "ai" && !S.reply.trim() && !S.okEmpty){ const mm = modal(`<div class="m-head"><h2>No reply pasted yet</h2></div><div class="m-body"><p style="margin:0">Without your AI’s reply, the client’s side starts as [brackets] for you to type over.</p></div><div class="m-foot"><button class="btn" data-close type="button">Paste a reply first</button><button class="btn primary" id="eY" type="button">Make it with blanks</button></div>`, "sm"); $("#eY", mm.el).onclick = () => { mm.close(); S.okEmpty = true; go.click(); }; return; }
    if(S.way === "ai" && S.reply.trim()){ const p = parseReply(S.reply); if(p.err){ $("#reply").focus(); return toast(p.err); } info = p.info; }
    if(!S.client.name){ const f = $("#fName"); f.classList.add("err"); if(!$(".errm", f)) f.insertAdjacentHTML("beforeend", `<span class="errm">Add the client’s name.</span>`); $("#cName").focus(); return; }
    const d = makeDeck(k.id, Object.assign({}, S.client, {short:S.client.short || S.client.name.split(/\s+/)[0]}), false);
    d.date = S.date; d.rep = Object.assign({}, me);
    if(info) applyInfo(d, info);
    DECKS.push(d); persist(); setupState = null; openDeck(d.id);
  };
}

/* ---------- editor ---------- */
let sel = 0, scale = .6;
// drafts made before a layout change get it too: the Mainframe heading in the one-pager now spans two of three columns
function tidyDeck(d){ let changed = false;
  (d.pages || []).forEach(p => { if(!p.d || p.d.preset !== "brochure" || !Array.isArray(p.d.rows)) return;
    p.d.rows.forEach(r => { const it = r.cols === "1" && r.cells && r.cells.length === 1 && r.cells[0].items && r.cells[0].items.length === 1 ? r.cells[0].items[0] : null;
      if(it && it.t === "title" && /^Mainframe brings data, workflows and AI together/.test(it.text || "")){ r.cols = "2-1"; r.cells.push({items:[], keep:true}); changed = true; } }); });
  return changed; }
function openDeck(id){ deck = DECKS.find(d => d.id === id); if(deck && tidyDeck(deck)) persist(true); setTimeout(() => { if(deck && !goodThumb(deck.thumb)) saveThumb(); }, 1500); if(!deck) return renderHome(); $$(".toast").forEach(t => t.remove()); view = "editor"; sel = 0; UNDO = []; try{ UNDO = JSON.parse(sessionStorage.getItem("ferry-deck-undo-" + deck.id) || "[]"); }catch(e){ UNDO = []; } history.replaceState(null, "", "#" + deck.id); renderEditor(); }
function renderEditor(){
  const k = kindOf(deck); document.title = `${deck.name} · Ferry library creator`;
  $("#app").innerHTML = `<div id="editor">
    <header class="e-top"><button class="btn ghost" id="eBack" type="button" title="Back to the Library">${ic("back")}<span class="lbl2">Library</span></button>
      <button class="btn ghost iconbtn" id="eSide" type="button" title="Pages" aria-label="Show the pages">${ic("pages")}</button>
      <input class="name" id="eName" value="${esc(deck.name)}" aria-label="Name of this ${esc(lowerName(k))}">
      <span class="saved" id="eSaved" aria-live="polite"></span>
      <span class="sp"></span>
      <button class="btn ghost iconbtn" id="eUndo" type="button" title="Undo (⌘Z)" aria-label="Undo">${ic("undo")}</button>
      <button class="btn ghost iconbtn" id="eRedo" type="button" title="Redo (⇧⌘Z)" aria-label="Redo">${ic("redo")}</button>
      <button class="btn ghost" id="eCopy" type="button" title="Make a copy of this deck">${ic("copy")}<span class="lbl2">Make a copy</span></button>
      <button class="btn ghost" id="eWho" type="button">${ic("user")}<span>Client and you</span></button>
      <span id="eCheck"></span>
      <button class="btn primary" id="eDl" type="button">${ic("dl")}<span>Download</span></button></header>
    <aside class="e-side"><h3>Pages</h3><div class="plist" id="pl"></div><button class="btn" id="eAdd" type="button" style="width:100%;margin-top:12px;justify-content:center">${ic("plus")}<span>Add a page</span></button></aside>
    <main class="e-main" id="em"></main></div>`;
  $("#eUndo").onclick = () => undo(); $("#eRedo").onclick = () => redo();
  $("#eSide").onclick = () => $("#editor").classList.toggle("side");
  $("#eCopy").onclick = () => { flush(); const c = copyDeck(deck); openDeck(c.id); toast(`This is a copy: “${c.name}”. The original is unchanged.`); };
  $("#eBack").onclick = async e => { const b = e.currentTarget; if(b.disabled) return; b.disabled = true; flush(); await Promise.race([saveThumb(), new Promise(r => setTimeout(r, 500))]); renderHome(); }; // the thumbnail gets half a second; some hosts make it slow, and leaving matters more
  $("#eName").oninput = e => { deck.name = e.target.value; saveSoon(); };
  $("#eWho").onclick = () => clientPanel();
  $("#eAdd").onclick = () => addPage();
  $("#eDl").onclick = e => menu(e.currentTarget, [
    ["PowerPoint (.pptx)", "Every word stays editable. Opens in PowerPoint, Keynote and Google Slides.", () => guard(exportPptx)],
    ["PDF", "Exactly as you see it.", () => guard(exportPdf)],
    ["The fonts", "Install these once so the PowerPoint looks right on your computer.", () => exportFonts()]]);
  const em = $("#em");
  em.addEventListener("scroll", () => { const pws = $$(".pw", em), y = em.getBoundingClientRect().top + 120; let best = 0; pws.forEach((p,i) => { if(p.getBoundingClientRect().top < y) best = i; }); if(best !== sel){ sel = best; markSel(); } }, {passive:true});
  addEventListener("resize", onResize);
  drawAll();
}
function onResize(){ if(view !== "editor") return; const s = calcScale(); if(Math.abs(s - scale) > .005) drawAll(); }
function calcScale(){ const em = $("#em"); if(!em) return scale; return Math.min(1, (em.clientWidth - 48) / W); }
function drawAll(){ scale = calcScale(); drawList(); const em = $("#em"); em.innerHTML = "";
  if(deck.notes && deck.notes.length){ const n = document.createElement("div"); n.className = "ainotes"; n.innerHTML = `<div><b>From your notes, not on a page yet</b><ul>${deck.notes.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div><button class="btn sm" type="button">Done</button>`; $("button", n).onclick = () => { deck.notes = []; persist(); n.remove(); }; n.style.width = Math.round(W*scale) + "px"; em.appendChild(n); }
  deck.pages.forEach((p, i) => em.appendChild(pageBlock(p, i))); runChecks(); markSel(); }
function drawList(){
  const pl = $("#pl"); pl.innerHTML = "";
  deck.pages.forEach((p, i) => {
    const b = document.createElement("button"); b.type = "button"; b.className = "pitem"; b.draggable = true; b.dataset.i = i;
    b.innerHTML = `<span class="n">${i+1}</span>`; const w = document.createElement("div"); w.appendChild(thumb(deck, p, i, 190));
    w.insertAdjacentHTML("beforeend", `<small>${esc(pageName(p))}</small>`); b.appendChild(w);
    b.onclick = e => { goPage(i); if(innerWidth <= 1100) $("#editor").classList.remove("side"); if(e.detail === 0) setTimeout(() => { const t = $(`.pw[data-i="${i}"] .pg .t:not(.cx), .pw[data-i="${i}"] .pg .fadd`); if(t) t.focus({preventScroll:true}); }, 450); };
    b.addEventListener("dragstart", e => { e.dataTransfer.setData("text/plain", String(i)); e.dataTransfer.effectAllowed = "move"; });
    b.addEventListener("dragover", e => { e.preventDefault(); b.classList.add("drop"); });
    b.addEventListener("dragleave", () => b.classList.remove("drop"));
    b.addEventListener("drop", e => { e.preventDefault(); b.classList.remove("drop"); const from = +e.dataTransfer.getData("text/plain"); movePage(from, from < i ? i - 1 : i); });
    pl.appendChild(b);
  });
}
function markSel(){ $$(".pitem").forEach((b,i) => b.setAttribute("aria-current", i === sel)); $$(".pw").forEach((p,i) => p.classList.toggle("sel", i === sel)); }
function goPage(i, focusKey){ sel = i; markSel(); const pw = $$(".pw")[i]; if(pw) pw.scrollIntoView({block:"start", behavior:"smooth"}); if(focusKey) setTimeout(() => focusText(i, focusKey), 350); }
function pageBlock(p, i){
  const P = PAGES[p.t], pw = document.createElement("section"); pw.className = "pw"; const D = dims(p); pw.style.width = Math.round(Math.max(D.w, 900)*scale) + "px"; pw.dataset.i = i;
  const vs = P.variants.length > 1 && !P.free ? `<span class="seg" role="group" aria-label="Layout">${P.variants.map(v => `<button type="button" data-v="${v.k}" aria-pressed="${v.k===p.v}">${esc(v.name)}</button>`).join("")}</span>` : "";
  const extra = p.t === "plan" ? `<label class="wk">Weeks <input type="number" min="2" max="16" value="${+deck.weeks||6}" aria-label="Length of the Proof of Concept, in weeks"></label><button class="btn sm" data-a="mark" type="button">${ic("plus")}<span>Decision</span></button>` : "";
  pw.innerHTML = `<div class="ptools"><span class="lbl"><em>${i+1}</em>${esc(pageName(p))}</span>${vs}${extra}<span class="lslot" aria-live="polite"></span><span class="sp"></span>
    <button class="btn sm ghost iconbtn" data-a="up" type="button" title="Move up" aria-label="Move page up" ${i===0?"disabled":""}>${ic("up")}</button>
    <button class="btn sm ghost iconbtn" data-a="down" type="button" title="Move down" aria-label="Move page down" ${i===deck.pages.length-1?"disabled":""}>${ic("down")}</button>
    <button class="btn sm ghost iconbtn" data-a="dup" type="button" title="Duplicate" aria-label="Duplicate page">${ic("copy")}</button>
    <button class="btn sm ghost iconbtn" data-a="del" type="button" title="Delete" aria-label="Delete page" ${deck.pages.length===1?"disabled":""}>${ic("trash")}</button></div>
    ${P.free ? `<div class="fbar" aria-live="polite"></div>` : ""}
    <div class="pframe ed" style="width:${Math.round(D.w*scale)}px;height:${Math.round(D.h*scale)}px"></div><div class="pwarn" hidden></div>
    ${P.free ? `<button class="btn sm faddrow" type="button">${ic("plus")}<span>Add a row</span></button>` : ""}`;
  $$(".seg button", pw).forEach(b => b.onclick = () => { if(p.v === b.dataset.v) return; snap(); p.v = b.dataset.v; persist(); redrawPage(i); drawThumb(i); runChecks(); });
  const wk = $(".wk input", pw); if(wk){ const commit = () => { const before = state(); if(setLength(deck, wk.value)){ UNDO.push(before); REDO = []; persist(); drawAll(); goPage(i); toast(`The Proof of Concept is now ${deck.weeks} weeks on every page that mentions it. Text you typed yourself stays as you wrote it.`, "Undo", undo, 12000); } else wk.value = deck.weeks || 6; };
    wk.addEventListener("keydown", e => { if(e.key === "Enter"){ e.preventDefault(); commit(); } }); wk.addEventListener("blur", commit); }
  $$("[data-a]", pw).forEach(b => b.onclick = () => { const a = b.dataset.a;
    if(a === "up") movePage(i, i-1); if(a === "down") movePage(i, i+1);
    if(a === "mark"){ snap(); const ms = p.d.marks = p.d.marks || []; if(ms.length >= 4){ UNDO.pop(); return toast("The timeline holds four decisions at most."); } const n = +deck.weeks||6, used = ms.map(m => +m.week); let w = [n, Math.ceil(n/2), 1, 2, 3, 4, 5, 6, 7, 8].find(x => x <= n && !used.includes(x)) || n; ms.push({week:w, label:"[Decision]"}); ms.sort((a,b) => a.week - b.week); persist(); redrawPage(i); drawThumb(i); runChecks(); const t = $(`.pw[data-i="${i}"] .mk .t`); const j = ms.findIndex(m => m.week === w && m.label === "[Decision]"); focusText(i, `marks.${j}.label`); }
    if(a === "dup"){ snap(); const c = clone(p); c.id = uid(); deck.pages.splice(i+1, 0, c); persist(); drawAll(); goPage(i+1); toast("Page duplicated. The copy is right below.", "Undo", undo); }
    if(a === "del"){ snap(); const gone = deck.pages.splice(i, 1)[0]; persist(); drawAll(); toast(`Deleted “${pageName(gone)}”.`, "Undo", undo, 9000); } });
  fillFrame(pw, p, i);
  if(P.free){ fBar(pw, p, i); $(".faddrow", pw).onclick = e => fAddRow(e.currentTarget, p, i); }
  pw.addEventListener("mousedown", () => { if(sel !== i){ sel = i; markSel(); } });
  return pw;
}
function movePage(from, to){
  if(to < 0 || to >= deck.pages.length || from === to) return;
  snap(); const [p] = deck.pages.splice(from, 1); deck.pages.splice(to, 0, p); persist(); drawAll(); goPage(to);
}
function fillFrame(pw, p, i){
  const fr = $(".pframe", pw); fr.innerHTML = pageHTML(deck, p, i); const pg = fr.firstElementChild; pg.style.transform = `scale(${scale})`;
  $$(".t:not(.cx)", pg).forEach(t => { t.contentEditable = "plaintext-only"; if(t.contentEditable !== "plaintext-only") t.contentEditable = "true"; t.spellcheck = true; t.setAttribute("role", "textbox"); t.lang = "en-GB"; });
  const btn = (el, label) => { el.tabIndex = 0; el.setAttribute("role", "button"); el.setAttribute("aria-label", label); };
  $$(".im", pg).forEach(el => btn(el, "Change picture"));
  $$("[data-bar]", pg).forEach(el => btn(el, "Change this bar"));
  $$("[data-mark] .dm", pg).forEach(el => btn(el, "Move this decision"));
  $$(".cx,.clogo", pg).forEach(el => btn(el, el.dataset.goto === "rep" ? "Change your details" : "Change the client"));
  wirePage(pw, p, i);
}
function redrawPage(i){ const pw = $$(".pw")[i]; if(!pw) return; const sl = $(".lslot", pw); if(sl){ sl.innerHTML = ""; sl.dataset.for = ""; } fillFrame(pw, deck.pages[i], i); }
function drawThumb(i){ const b = $$(".pitem")[i]; if(!b) return; const old = $(".thumb", b); old.replaceWith(thumb(deck, deck.pages[i], i, 190)); }
let thumbT = 0, pointerAt = 0;
function wirePage(pw, p, i){
  const pg = $(".pg", pw), P = PAGES[p.t];
  pg.addEventListener("input", e => { const t = e.target.closest(".t"); if(!t || !t.dataset.k) return;
    const v = (t.contentEditable === "true" ? t.innerText : t.textContent).replace(/\n$/, ""); setP(p.d, t.dataset.k, v); t.classList.remove("fl");
    $$(`.t[data-k="${CSS.escape(t.dataset.k)}"]`, pg).forEach(o => { if(o !== t) o.textContent = v; });
    saveSoon(); checkPage(i); clearTimeout(thumbT); thumbT = setTimeout(() => { drawThumb(i); runChecks(); }, 600); });
  pg.addEventListener("focusout", e => { if(e.target.closest(".t")){ flush(); textSnap = null; } });
  pg.addEventListener("focusin", e => { if(e.target.closest(".t:not(.cx)")) textSnap = state(); });
  pg.addEventListener("beforeinput", () => { if(textSnap){ UNDO.push(textSnap); REDO = []; textSnap = null; } });
  pg.addEventListener("keydown", e => { const t = e.target.closest(".t"); if(!t || (e.key !== "End" && e.key !== "Home") || e.shiftKey) return;
    if(getComputedStyle(t).textTransform !== "uppercase" || t.textContent.indexOf("\n") >= 0) return;
    e.preventDefault(); const r = document.createRange(); r.selectNodeContents(t); r.collapse(e.key === "Home"); const sl = getSelection(); sl.removeAllRanges(); sl.addRange(r); });
  pg.addEventListener("pointerdown", () => { pointerAt = Date.now(); });
  pg.addEventListener("focusin", e => { const t = e.target.closest(".t:not(.cx)"); if(!t || Date.now() - pointerAt < 400) return;
    setTimeout(() => { if(document.activeElement !== t) return; const m = BRK.exec(t.textContent), node = t.firstChild; const r = document.createRange();
      if(m && node && node.nodeType === 3){ r.setStart(node, m.index); r.setEnd(node, m.index + m[0].length); } else { r.selectNodeContents(t); r.collapse(false); }
      const sl = getSelection(); sl.removeAllRanges(); sl.addRange(r); }, 0); });
  pg.addEventListener("click", e => { const t = e.target.closest(".t:not(.cx)"); if(!t) return; const sl = getSelection(); if(!sl.isCollapsed || !sl.anchorNode || sl.anchorNode.nodeType !== 3) return;
    const node = sl.anchorNode, txt = node.textContent, at = sl.anchorOffset, a = txt.lastIndexOf("[", at), b = txt.indexOf("]", Math.max(0, at - 1));
    if(a >= 0 && b >= at - 1 && b > a && txt.slice(a, b).indexOf("]") < 0 && b - a < 120){ const r = document.createRange(); r.setStart(node, a); r.setEnd(node, b + 1); sl.removeAllRanges(); sl.addRange(r); } });
  pg.addEventListener("keydown", e => { if((e.key === "Enter" || e.key === " ") && e.target.getAttribute("role") === "button"){ e.preventDefault(); e.target.click(); } });
  pg.addEventListener("keydown", e => { const t = e.target.closest(".t"); if(!t) return;
    if(e.key === "Enter" && !t.classList.contains("lines") && !e.shiftKey){ e.preventDefault(); t.blur(); }
    if(e.key === "Escape"){ t.blur(); if(P.free){ const f = $(".fbar [data-f=size][aria-pressed=true]", pw) || $(".fbar button:not([disabled])", pw); if(f){ e.preventDefault(); f.focus(); } } } });
  pg.addEventListener("paste", e => { const t = e.target.closest(".t"); if(!t) return; e.preventDefault(); const s = (e.clipboardData || window.clipboardData).getData("text/plain"); document.execCommand("insertText", false, t.classList.contains("lines") ? s : s.replace(/\s*\n\s*/g, " ")); });
  pg.addEventListener("click", e => {
    if(P.free){ const fa = e.target.closest(".fadd"); if(fa){ const [r, c] = fa.dataset.add.split(".").map(Number); fSelect(i, r, c, null); return fAddMenu(fa, p, i, r, c, 0); }
      const fb = e.target.closest(".fb");
      if(fb){ const m = /^rows\.(\d+)\.cells\.(\d+)\.items\.(\d+)$/.exec(fb.dataset.b); const same = m && FSEL && FSEL.i === i && FSEL.R === +m[1] && FSEL.C === +m[2] && FSEL.I === +m[3];
        if(m && !same){ fSelect(i, +m[1], +m[2], +m[3]); if(e.target.closest(".im")) return; } }
      else { const fc = e.target.closest(".fc"); if(fc){ const m = /^rows\.(\d+)\.cells\.(\d+)$/.exec(fc.dataset.c); if(m) fSelect(i, +m[1], +m[2], null); return; }
        const fr = e.target.closest(".fr"); if(fr){ fSelect(i, +fr.dataset.r, 0, null); return; } } }
    const cx = e.target.closest(".cx,.clogo"); if(cx){ return clientPanel(cx.dataset.goto === "rep" ? "rep" : cx.classList.contains("clogo") ? "logo" : "client"); }
    const bar = e.target.closest("[data-bar]"); if(bar){ return barPop(bar, p, i); }
    const mk = e.target.closest("[data-mark]"); if(mk && !e.target.closest(".t")){ return markPop(mk, p, i); }
    const im = e.target.closest(".im"); if(im && !e.target.closest(".t")){ return pickImage(p, i, im.dataset.im, im.dataset.fit); }
  });
  pg.addEventListener("focusin", e => { const li = e.target.closest(".li"); if(li) showListBar(pw, p, i, li);
    if(P.free && Date.now() - pointerAt > 400){ const fb = e.target.closest(".fb"); if(fb){ const m = /^rows\.(\d+)\.cells\.(\d+)\.items\.(\d+)$/.exec(fb.dataset.b); if(m && !(FSEL && FSEL.i === i && FSEL.R === +m[1] && FSEL.C === +m[2] && FSEL.I === +m[3])) fSelect(i, +m[1], +m[2], +m[3]); } } });
  pg.addEventListener("mousedown", e => { const li = e.target.closest(".li"); if(li && P.lists) showListBar(pw, p, i, li); });
}
/* ---------- build your own: block, column and row controls, as in the post builder ---------- */
let FSEL = null; // {i, R, C, I}; I is null when a column (or an empty row) is selected
const FCOL_OPTS = [["1","One column"],["2","Two columns"],["3","Three columns"],["4","Four columns"],["1-2","Narrow, then wide"],["2-1","Wide, then narrow"]];
const FCOL_DOWN = {"2":"1","3":"2","4":"3","1-2":"1","2-1":"1"};
const colIcon = c => { const w = {"1":[1],"2":[1,1],"3":[1,1,1],"4":[1,1,1,1],"1-2":[1,2],"2-1":[2,1]}[c], sum = w.reduce((a,b)=>a+b,0); let x = 2;
  return `<svg width="30" height="18" viewBox="0 0 30 18" aria-hidden="true">${w.map(n => { const ww = (26 - (w.length-1)*2) * n / sum, r = `<rect x="${x}" y="2" width="${ww}" height="14" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/>`; x += ww + 2; return r; }).join("")}</svg>`; };
const bname = it => (FREE.BLOCKS[it.t] || {name:"Block"}).name;
function fSetCols(row, c){ const n = FREE.NCOL[c] || 1, was = row.cells.length; row.cols = c; row.cells = row.cells || [];
  while(row.cells.length < n) row.cells.push({items:[]});
  let moved = 0;
  if(row.cells.length > n){ const extra = row.cells.splice(n); extra.forEach(x => { moved += (x.items||[]).length; row.cells[n-1].items.push(...(x.items||[])); }); }
  return moved; }
function fSelect(i, R, C, I, focusSel){ FSEL = R == null ? null : {i, R, C, I}; const pw = $$(".pw")[i]; if(!pw) return;
  $$(".fb.on,.fc.on,.fr.on", pw).forEach(x => x.classList.remove("on"));
  if(FSEL){ const el = I == null ? $(`.fc[data-c="rows.${R}.cells.${C}"]`, pw) : $(`.fb[data-b="rows.${R}.cells.${C}.items.${I}"]`, pw); if(el) el.classList.add("on"); }
  fBar(pw, deck.pages[i], i, focusSel); }
function fChange(i, keepSel, focusSel){ persist(); redrawPage(i); drawThumb(i); runChecks(); const s = FSEL; if(keepSel && s && s.i === i) fSelect(i, s.R, s.C, s.I, focusSel); else { FSEL = null; const pw = $$(".pw")[i]; if(pw) fBar(pw, deck.pages[i], i); } }
function fBar(pw, p, i, focusSel){
  const bar = $(".fbar", pw); if(!bar) return;
  const s = FSEL && FSEL.i === i ? FSEL : null, rows = p.d.rows;
  if(!s || !rows[s.R]){ bar.innerHTML = `<p class="fhint">Click anything on the page to change it. Click an empty space in a row to change the row or its columns.</p>`; return; }
  const row = rows[s.R], n = FREE.NCOL[row.cols] || 1, cell = row.cells[s.C] || {items:[]}, it = s.I == null ? null : cell.items[s.I];
  const B = it ? (FREE.BLOCKS[it.t] || {name:"Block"}) : null, sizes = B && B.sizes ? Object.keys(B.sizes) : [], media = it && (it.t === "image" || it.t === "object");
  bar.innerHTML = (it ? `<div class="fline"><b class="fname">${esc(B.name)}</b>
      ${sizes.length ? `<span class="seg" role="group" aria-label="Size">${sizes.map(z => `<button type="button" data-f="size" data-v="${z}" aria-pressed="${(it.size||B.def)===z}" aria-label="Size ${z}">${z}</button>`).join("")}</span>` : ""}
      ${media ? `<button class="btn sm" type="button" data-f="pic">${ic("img")}<span>Change</span></button>` : ""}
      <span class="fgrp" role="group" aria-label="Move">
      <button class="btn sm ghost iconbtn" type="button" data-f="up" ${s.I===0?"disabled":""} title="Move up" aria-label="Move up">${ic("up")}</button>
      <button class="btn sm ghost iconbtn" type="button" data-f="down" ${s.I===cell.items.length-1?"disabled":""} title="Move down" aria-label="Move down">${ic("down")}</button>
      ${n > 1 ? `<button class="btn sm ghost iconbtn" type="button" data-f="left" ${s.C===0?"disabled":""} title="Move to the column on the left" aria-label="Move to the column on the left">${ic("back")}</button><button class="btn sm ghost iconbtn" type="button" data-f="right" ${s.C===n-1?"disabled":""} title="Move to the column on the right" aria-label="Move to the column on the right">${ic("arrow")}</button>` : ""}</span>
      <button class="btn sm" type="button" data-f="add">${ic("plus")}<span>Add below</span></button>
      <button class="btn sm ghost" type="button" data-f="rm" aria-label="Delete this ${esc(B.name.toLowerCase())}" title="Delete">${ic("trash")}</button></div>` : "")
    + (it ? "" : `<div class="fline"><b class="fname">Empty space</b><span class="note">Add something to this column, or change the row below.</span></div>`)
    + `<div class="fline"><b class="fname">Column ${s.C+1} of ${n}</b>
      <span class="seg" role="group" aria-label="Column background"><button type="button" data-f="box" data-v="none" aria-pressed="${!cell.box}" title="No card">No card</button><button type="button" data-f="box" data-v="card" aria-pressed="${cell.box === true}" title="Put the column on a filled card">Card</button><button type="button" data-f="box" data-v="line" aria-pressed="${cell.box === "line"}" title="Draw a thin outline around the column">Outline</button></span>
      <span class="seg" role="group" aria-label="Alignment of this column"><button type="button" data-f="align" data-v="left" aria-pressed="${(cell.align || row.align) !== "center"}" title="Align this column left">Left</button><button type="button" data-f="align" data-v="center" aria-pressed="${(cell.align || row.align) === "center"}" title="Centre what’s in this column">Centre</button></span>
      ${!it ? `<button class="btn sm" type="button" data-f="addc">${ic("plus")}<span>Add to this column</span></button><label class="fchk" title="An empty column you want as space: it stops counting as something to finish"><input type="checkbox" data-f="keep" ${cell.keep?"checked":""}> Leave it empty</label>` : ""}
      ${n > 1 ? `<button class="btn sm ghost" type="button" data-f="crm" title="Removes this column and everything in it; the others widen">${ic("trash")}<span>Delete column</span></button>` : ""}
      <i class="fsep" aria-hidden="true"></i><b class="fname sm">Row</b>
      <span class="colpick" role="group" aria-label="Columns">${FCOL_OPTS.map(([c,l]) => `<button type="button" data-f="cols" data-v="${c}" aria-pressed="${row.cols===c}" title="${l}" aria-label="${l}">${colIcon(c)}</button>`).join("")}</span>
      <label class="fsel">Colour <select data-f="band">${FREE.BANDS.map(([k,l]) => `<option value="${k}" ${(row.band||"none")===k?"selected":""}>${k === "none" ? "No colour" : l}</option>`).join("")}</select></label>
      <label class="fchk"><input type="checkbox" data-f="fill" ${row.fill?"checked":""}> Stretch to fill the page</label>
      <span class="fgrp" role="group" aria-label="Row">
      <button class="btn sm ghost iconbtn" type="button" data-f="rup" ${s.R===0?"disabled":""} title="Move the row up" aria-label="Move the row up">${ic("up")}</button>
      <button class="btn sm ghost iconbtn" type="button" data-f="rdown" ${s.R===rows.length-1?"disabled":""} title="Move the row down" aria-label="Move the row down">${ic("down")}</button>
      <button class="btn sm ghost iconbtn" type="button" data-f="rdup" title="Duplicate the row" aria-label="Duplicate the row">${ic("copy")}</button>
      <button class="btn sm ghost iconbtn" type="button" data-f="rrm" ${rows.length<2?"disabled":""} title="Delete the row" aria-label="Delete the row">${ic("trash")}</button></span></div>`;
  $$("[data-f]", bar).forEach(b => {
    const f = b.dataset.f, ev = b.tagName === "SELECT" || b.tagName === "INPUT" ? "onchange" : "onclick";
    b[ev] = () => {
      let {R, C, I} = s; const key = f + (b.dataset.v ? ":" + b.dataset.v : "");
      if(f === "add") return fAddMenu(b, p, i, R, C, I + 1);
      if(f === "addc") return fAddMenu(b, p, i, R, C, cell.items.length);
      if(f === "pic") return pickImage(p, i, `rows.${R}.cells.${C}.items.${I}.img`, it.t === "object" ? "contain" : "cover");
      snap();
      if(f === "size") it.size = b.dataset.v;
      if(f === "up"){ const a = cell.items; a.splice(I-1, 0, a.splice(I,1)[0]); I--; }
      if(f === "down"){ const a = cell.items; a.splice(I+1, 0, a.splice(I,1)[0]); I++; }
      if(f === "left" || f === "right"){ const to = f === "left" ? C-1 : C+1; while(row.cells.length <= to) row.cells.push({items:[]}); cell.items.splice(I,1); const t = row.cells[to].items, at = Math.min(I, t.length); t.splice(at, 0, it); C = to; I = at; }
      if(f === "box"){ const v = b.dataset.v; if(v === "card") cell.box = true; else if(v === "line") cell.box = "line"; else delete cell.box; }
      if(f === "rm"){ cell.items.splice(I,1); FSEL = {i, R, C, I:null}; fChange(i, true, "box"); toast(`${B.name} deleted.`, "Undo", undo, 10000); return; }
      if(f === "crm"){ row.cells.splice(C, 1); row.cols = FCOL_DOWN[row.cols] || "1"; if(row.cols === "1" && row.cells.length > 1) row.cells.splice(1); FSEL = {i, R, C:Math.min(C, (FREE.NCOL[row.cols]||1)-1), I:null}; fChange(i, true, "box"); toast("Column deleted. The others widened.", "Undo", undo, 10000); return; }
      if(f === "cols"){ const moved = fSetCols(row, b.dataset.v), m = FREE.NCOL[row.cols] || 1; C = Math.min(C, m-1); I = I == null ? null : Math.min(I, Math.max(0, row.cells[C].items.length - 1)); if(I != null && !row.cells[C].items.length) I = null; if(moved) toast(`${moved} ${moved === 1 ? "block" : "blocks"} moved into column ${m}. To drop a column and what’s in it, use Delete column.`, "Undo", undo, 12000); }
      if(f === "band") row.band = b.value;
      if(f === "fill") row.fill = b.checked;
      if(f === "align"){ if(row.align){ row.cells.forEach(x => { if(!x.align) x.align = row.align; }); delete row.align; } // older rows kept one alignment for all their columns
        if(b.dataset.v === "center") cell.align = "center"; else delete cell.align; row.cells[C] = cell; }
      if(f === "keep"){ if(b.checked) cell.keep = true; else delete cell.keep; row.cells[C] = cell; }
      if(f === "rup"){ rows.splice(R-1, 0, rows.splice(R,1)[0]); R--; }
      if(f === "rdown"){ rows.splice(R+1, 0, rows.splice(R,1)[0]); R++; }
      if(f === "rdup"){ rows.splice(R+1, 0, clone(row)); R++; }
      if(f === "rrm"){ rows.splice(R, 1); FSEL = rows.length ? {i, R:Math.min(R, rows.length-1), C:0, I:null} : null; fChange(i, true, "rrm"); toast("Row deleted.", "Undo", undo, 10000); return; }
      FSEL = {i, R, C, I}; fChange(i, true, key);
    };
  });
  if(focusSel){ const [f, v] = focusSel.split(":"); const el = $(`[data-f="${f}"]${v ? `[data-v="${v}"]` : ""}`, bar) || $(`[data-f="${f}"]`, bar); if(el && !el.disabled) el.focus({preventScroll:true}); else { const any = $("button:not([disabled]),select,input", bar); if(any) any.focus({preventScroll:true}); } }
}
function fAddMenu(anchor, p, i, R, C, at){
  menu(anchor, FREE.ADD.map(k => [FREE.BLOCKS[k].name, FREE.BLOCKS[k].hint, () => {
    snap(); const row = p.d.rows[R]; while(row.cells.length <= C) row.cells.push({items:[]}); delete row.cells[C].keep;
    const nb = FREE.NEW[k](); row.cells[C].items.splice(at, 0, nb); FSEL = {i, R, C, I:at}; fChange(i, true);
    if(k === "image" || k === "object") setTimeout(() => pickImage(p, i, `rows.${R}.cells.${C}.items.${at}.img`, k === "object" ? "contain" : "cover"), 60);
    else setTimeout(() => { const t = $(`.pw[data-i="${i}"] .fb[data-b="rows.${R}.cells.${C}.items.${at}"] .t`); if(t){ t.focus(); selectAll(t); } }, 60);
  }]));
}
function fAddRow(anchor, p, i){
  menu(anchor, FCOL_OPTS.map(([c, l]) => [l, "An empty row, above the closing band if there is one", () => {
    snap(); const row = {cols:c, cells:Array.from({length:FREE.NCOL[c]}, () => ({items:[]}))}, rs = p.d.rows;
    let at = rs.length; const lastBand = rs.length ? (rs[rs.length-1].band || "none") : "none";
    if(lastBand !== "none"){ while(at > 0 && (rs[at-1].band || "none") === lastBand) at--; if(at === 0) at = rs.length; }
    rs.splice(at, 0, row);
    FSEL = {i, R:at, C:0, I:null}; fChange(i, true); setTimeout(() => { const pw = $$(".pw")[i]; const b = pw && $(`.fadd[data-add="${at}.0"]`, pw); if(b){ b.scrollIntoView({block:"center"}); b.focus(); } }, 60);
  }]));
}

function listRule(P, key){ if(!P.lists) return null; if(P.lists[key]) return P.lists[key]; for(const k in P.lists){ if(k.includes("*") && new RegExp("^" + k.replace(/\./g, "\\.").replace(/\*/g, "\\d+") + "$").test(key)) return P.lists[k]; } return null; }
const LNAME = {points:"point", heard:"figure", items:"card", steps:"step", rows:"row", kpis:"measure", stages:"stage", pay:"payment", notes:"note", people:"person", meetings:"meeting", handling:"line", marks:"decision", layers:"layer"};
function showListBar(pw, p, i, li){
  const P = PAGES[p.t], key = li.dataset.l, idx = +li.dataset.i, rule = listRule(P, key);
  const slot = $(".lslot", pw); if(!slot || !rule) return;
  const arr = getP(p.d, key); if(!Array.isArray(arr)) return;
  if(slot.dataset.for === key + idx && slot.firstChild) return;
  slot.dataset.for = key + idx;
  const nm = LNAME[key.split(".").pop()] || "item";
  slot.innerHTML = `<span class="lsl">${Cap(nm)} ${idx+1} of ${arr.length}</span><button class="btn sm" type="button" data-x="add" ${arr.length >= rule.max ? "disabled" : ""} title="${arr.length >= rule.max ? "This page holds " + rule.max + " at most" : "Add a " + nm + " after this one"}">${ic("plus")}<span>Add</span></button><button class="btn sm" type="button" data-x="rm" ${arr.length <= rule.min ? "disabled" : ""} title="${arr.length <= rule.min ? "This page needs at least " + rule.min : "Remove this " + nm}">${ic("minus")}<span>Remove</span></button>`;
  $$("button", slot).forEach(b => b.onmousedown = e => e.preventDefault());
  $("[data-x=add]", slot).onclick = () => { snap(); const nb = clone(rule.blank); if(key === "marks"){ const n = +deck.weeks||6, used = arr.map(m => +m.week); nb.week = [Math.min(n, (+arr[idx].week||0) + 1), n, 1, 2, 3, 4, 5].find(x => x <= n && !used.includes(x)) || n; } arr.splice(idx+1, 0, nb); if(key === "marks") arr.sort((a,b) => a.week - b.week); persist(); redrawPage(i); drawThumb(i); runChecks(); const nl = $(`.pw[data-i="${i}"] .li[data-l="${key}"][data-i="${idx+1}"] .t`); if(nl){ nl.focus(); selectAll(nl); } };
  $("[data-x=rm]", slot).onclick = () => { snap(); arr.splice(idx, 1); persist(); redrawPage(i); drawThumb(i); runChecks(); toast(`${Cap(nm)} removed.`, "Undo", undo, 12000); };
}
const Cap = w => w[0].toUpperCase() + w.slice(1);
function selectAll(el){ const r = document.createRange(); r.selectNodeContents(el); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
function focusText(i, key){ const t = $(`.pw[data-i="${i}"] .t[data-k="${CSS.escape(key)}"]`); if(!t) return; t.scrollIntoView({block:"center"}); t.focus();
  const m = BRK.exec(t.textContent); const node = t.firstChild;
  if(m && node && node.nodeType === 3){ const r = document.createRange(); r.setStart(node, m.index); r.setEnd(node, m.index + m[0].length); const s = getSelection(); s.removeAllRanges(); s.addRange(r); } else selectAll(t); }

/* gantt bars and decisions */
function popAt(anchor, html){
  $$(".pop").forEach(x => x.remove());
  const opener = anchor, pop = document.createElement("div"); pop.className = "pop"; pop.setAttribute("role", "dialog"); pop.innerHTML = html; document.body.appendChild(pop);
  const br = anchor.getBoundingClientRect(); pop.style.top = Math.min(innerHeight - pop.offsetHeight - 10, br.bottom + 8) + "px"; pop.style.left = Math.max(10, Math.min(innerWidth - 300, br.left)) + "px";
  const close = () => { pop.remove(); document.removeEventListener("mousedown", h); if(opener.isConnected) opener.focus(); };
  const h = e => { if(!pop.contains(e.target)) close(); };
  setTimeout(() => document.addEventListener("mousedown", h), 0);
  pop.addEventListener("keydown", e => { if(e.key === "Escape"){ e.preventDefault(); close(); } if(e.key === "Enter" && e.target.tagName === "INPUT"){ e.preventDefault(); $(".primary", pop).click(); } });
  setTimeout(() => { const f = $("select,input", pop); if(f) f.focus(); }, 20);
  return {el:pop, close};
}
function barPop(bar, p, i){
  const k = bar.dataset.bar, r = getP(p.d, k), n = +deck.weeks || 6;
  const P = popAt(bar, `<b>${esc(r.task)}</b><label>Who does it<select id="bw"><option value="ferry">Ferry</option><option value="client">${esc(deck.client.short||"Client")}</option><option value="both">Together</option></select></label>
    <div class="row"><label>Starts, week<input id="bf" type="number" min="1" max="${n}" step=".5" value="${(+r.from||0)+1}"></label><label>Ends, week<input id="bt" type="number" min="1" max="${n}" step=".5" value="${Math.min(n, +r.to||1)}"></label></div>
    <p class="note" style="margin:0">The colour follows who does it. The Proof of Concept is ${n} weeks: change that in the page’s toolbar.</p>
    <div class="row" style="justify-content:flex-end"><button class="btn sm primary" id="bok" type="button">Done</button></div>`);
  $("#bw", P.el).value = r.who || "ferry";
  const apply = () => { snap(); r.who = $("#bw", P.el).value; const f = Math.max(1, Math.min(n, +$("#bf", P.el).value||1)), t = Math.max(f, Math.min(n, +$("#bt", P.el).value||f)); r.from = f - 1; r.to = t; persist(); redrawPage(i); drawThumb(i); runChecks(); };
  $("#bok", P.el).onclick = () => { apply(); P.close(); };
}
function markPop(mk, p, i){
  const k = mk.dataset.mark, m = getP(p.d, k), n = +deck.weeks || 6;
  const P = popAt($(".dm", mk) || mk, `<b>${esc(m.label)}</b><label>At the end of week<input id="mw" type="number" min="0" max="${n}" step=".5" value="${+m.week||0}"></label>
    <div class="row" style="justify-content:space-between"><button class="btn sm" id="mx" type="button">${ic("trash")}<span>Remove</span></button><button class="btn sm primary" id="mok" type="button">Done</button></div>`);
  $("#mok", P.el).onclick = () => { snap(); m.week = Math.max(0, Math.min(n, +$("#mw", P.el).value||0)); p.d.marks.sort((a,b) => a.week - b.week); persist(); P.close(); redrawPage(i); drawThumb(i); runChecks(); };
  $("#mx", P.el).onclick = () => { snap(); p.d.marks.splice(+k.split(".")[1], 1); persist(); P.close(); redrawPage(i); drawThumb(i); runChecks(); toast("Decision removed.", "Undo", undo); };
}

/* pictures */
function pickImage(p, i, key, fit){
  const cats = fit === "contain" ? [["objects","Objects"],["illustrations","Illustrations"],["icons","Icons"]] : [["photos","Photographs"],["portraits","Portraits"],["illustrations","Illustrations"]];
  let cat = cats[0][0];
  const m = modal(`<div class="m-head"><h2>Choose a picture</h2><span class="seg" id="pc" role="group" aria-label="Kind of picture">${cats.map(([c,n]) => `<button type="button" data-c="${c}" aria-pressed="${c===cat}">${n}</button>`).join("")}</span><button class="btn" id="pub" type="button" style="margin-left:8px">${ic("img")}<span>Upload your own</span></button><input type="file" accept="image/*" id="pu" hidden><button class="btn ghost iconbtn" data-close type="button" aria-label="Close">${ic("x")}</button></div><div class="m-body"><div class="lib" id="pg"></div></div>`);
  const draw = () => { const g = $("#pg", m.el); g.className = "lib" + (cat === "photos" || cat === "portraits" ? " photo" : ""); g.innerHTML = "";
    LIB.filter(x => x.cat === cat).forEach(it => { const b = document.createElement("button"); b.type = "button"; b.innerHTML = `<img src="${esc(it.thumb||it.src)}" alt="" loading="lazy"><span>${esc(it.name)}</span>`; b.onclick = () => { snap(); setP(p.d, key, {id:it.id}); persist(); m.close(); redrawPage(i); drawThumb(i); refocus(i, key); }; g.appendChild(b); }); };
  $$("#pc button", m.el).forEach(b => b.onclick = () => { cat = b.dataset.c; $$("#pc button", m.el).forEach(x => x.setAttribute("aria-pressed", x === b)); draw(); });
  $("#pub", m.el).onclick = () => $("#pu", m.el).click();
  $("#pu", m.el).onchange = async e => { const f = e.target.files[0]; if(!f) return; const url = await shrink(f, 1800, fit === "contain"); const id = uid(); snap(); deck.assets = deck.assets || {}; deck.assets[id] = url; setP(p.d, key, {up:id}); if(persist()){ m.close(); redrawPage(i); drawThumb(i); refocus(i, key); } else { delete deck.assets[id]; UNDO.pop(); } };
  draw();
}
function refocus(i, key){ setTimeout(() => { const el = $(`.pw[data-i="${i}"] .im[data-im="${CSS.escape(key)}"]`); if(el) el.focus(); }, 30); }
function shrink(file, max, keepAlpha){ return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, max / Math.max(im.width, im.height)); const c = document.createElement("canvas"); c.width = Math.round(im.width*k); c.height = Math.round(im.height*k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); const png = keepAlpha || /png|svg|webp/.test(file.type); res(png ? c.toDataURL("image/png") : c.toDataURL("image/jpeg", .86)); }; im.onerror = rej; im.src = r.result; }; r.onerror = rej; r.readAsDataURL(file); }); }

/* client and you: nothing changes until Save */
function clientPanel(focus){
  const c = deck.client, r = deck.rep || {};
  let logo = c.logo || null;
  const m = modal(`<div class="m-head"><h2>Client and you</h2><button class="btn ghost iconbtn" data-close type="button" aria-label="Close">${ic("x")}</button></div><div class="m-body">
    <div class="fields" style="margin-top:0">
      <label class="f">Client<input id="pN" value="${esc(c.name)}"><small>Their full company name.</small></label><label class="f">Short name<input id="pS" value="${esc(c.short)}"><small>How you name them in a sentence.</small></label>
      <label class="f">Site or unit<input id="pU" value="${esc(c.unit)}"></label><label class="f">Date on the cover<input id="pD" type="date" value="${esc(deck.date)}"></label>
      ${kindOf(deck).id === "case" ? "" : `<label class="f">Proof of Concept length<input id="pW" type="number" min="2" max="16" value="${+deck.weeks||6}"><small>In weeks. Every page that mentions it follows.</small></label><label class="f">Fixes in the Proof of Concept<input id="pF" type="number" min="1" max="20" value="${+deck.fixes||5}"><small>How many changes Ferry drafts for approval.</small></label>`}
      <div class="f wide"><b>Client logo</b><div style="display:flex;gap:12px;align-items:center;margin-top:6px" id="pLw"></div><small class="note">A PNG or SVG with a clear background works best.</small></div>
    </div>
    <h2 style="font-size:22px;margin-top:22px">You</h2>
    <div class="fields"><label class="f">Your name<input id="rN" placeholder="Your name" value="${esc(r.name||"")}"></label><label class="f">Your role<input id="rR" placeholder="e.g. Head of Partnerships" value="${esc(r.role||"")}"></label><label class="f wide">Email<input id="rE" type="email" placeholder="name@deployferry.io" value="${esc(r.email||"")}"></label></div>
    <p class="note" id="pRep" style="margin-top:14px" aria-live="polite"></p></div>
    <div class="m-foot"><button class="btn" data-close type="button">Cancel</button><button class="btn primary" id="pOk" type="button">Save</button></div>`);
  const drawLogo = () => { const w = $("#pLw", m.el);
    w.innerHTML = `${logo ? `<img src="${esc(logo)}" alt="Client logo" style="height:40px;max-width:200px;object-fit:contain;background:#fff;border:1px solid var(--line);border-radius:6px;padding:4px">` : `<span class="note">No logo yet. Their name is shown instead.</span>`}<button class="btn sm" id="pLb" type="button">${ic("img")}<span>${logo?"Replace":"Upload"}</span></button><input type="file" accept="image/png,image/svg+xml,image/jpeg,image/webp" id="pL" hidden>${logo?`<button class="btn sm ghost" id="pLx" type="button">Remove</button>`:""}`;
    $("#pLb", m.el).onclick = () => $("#pL", m.el).click();
    $("#pL", m.el).onchange = async e => { const f = e.target.files[0]; if(!f) return; logo = f.type === "image/svg+xml" ? await new Promise(res => { const rd = new FileReader(); rd.onload = () => res(rd.result); rd.readAsDataURL(f); }) : await shrink(f, 700, true); drawLogo(); $("#pLb", m.el).focus(); };
    const lx = $("#pLx", m.el); if(lx) lx.onclick = () => { logo = null; drawLogo(); $("#pLb", m.el).focus(); }; };
  drawLogo();
  const oldN = c.name, oldS = c.short, oldU = c.unit, nm = $("#pN", m.el), sh = $("#pS", m.el);
  let shortTouched = !!oldS && oldS !== (oldN||"").split(/\s+/)[0];
  sh.addEventListener("input", () => shortTouched = true);
  nm.addEventListener("input", () => { if(!shortTouched) sh.value = nm.value.trim().split(/\s+/)[0] || ""; });
  const hint = () => { const n = nm.value.trim() || oldN, s = sh.value.trim() || n.split(/\s+/)[0], u = $("#pU", m.el).value.trim(), parts = [];
    if(oldN && n !== oldN) parts.push(`“${oldN}” to “${n}”`); if(oldS && s !== oldS && oldS !== oldN) parts.push(`“${oldS}” to “${s}”`); if(oldU && u && u !== oldU) parts.push(`“${oldU}” to “${u}”`);
    $("#pRep", m.el).textContent = parts.length ? `On Save, ${parts.join(", ")} everywhere on the pages.` : ""; };
  $$("input", m.el).forEach(x => x.addEventListener("input", hint));
  $("#pOk", m.el).onclick = () => {
    snap();
    const n = nm.value.trim() || oldN, s = sh.value.trim() || n.split(/\s+/)[0], u = $("#pU", m.el).value.trim();
    const rep = [[oldN, n], [oldS, s], [oldU, u]].filter(([a,b]) => a && b && a !== b).sort((a,b) => b[0].length - a[0].length);
    if(rep.length) deck.pages.forEach(p => { p.d = JSON.parse(JSON.stringify(p.d), (k, v) => typeof v === "string" ? rep.reduce((acc, [a,b]) => acc.split(a).join(b), v) : v); });
    if(oldN && deck.name.startsWith(oldN) && n !== oldN) deck.name = n + deck.name.slice(oldN.length);
    Object.assign(c, {name:n, short:s, unit:u, logo}); deck.date = $("#pD", m.el).value || deck.date;
    const pw = $("#pW", m.el); if(pw) setLength(deck, pw.value); const pf = $("#pF", m.el); if(pf) setFixes(deck, pf.value);
    if(n !== oldN) deck.name = deck.name.replace(/ \(copy\)$/, "");
    const nr = {name:$("#rN", m.el).value.trim(), role:$("#rR", m.el).value.trim(), email:$("#rE", m.el).value.trim()};
    const changed = nr.name !== (r.name||"") || nr.role !== (r.role||"") || nr.email !== (r.email||"");
    deck.rep = nr;
    if(changed && !BRK.test(nr.name + nr.role + nr.email)){ me = Object.assign({}, nr); try{ localStorage.setItem(ME, JSON.stringify(me)); }catch(e){} }
    persist(); m.close(); renderEditor(); setTimeout(() => { goPage(sel); $("#eWho").focus(); toast("Saved.", "Undo", undo, 12000); }, 50);
  };
  setTimeout(() => { const f = focus === "rep" ? "#rN" : focus === "logo" ? "#pLb" : "#pN"; const el = $(f, m.el); if(el){ el.focus(); if(el.select) el.select(); } }, 40);
}

/* adding pages */
function addPage(){
  // a document keeps one shape: a portrait one-pager only gets portrait pages
  const portrait = dims(deck.pages[0] || {t:"cover"}).portrait, orient = portrait ? "portrait" : "landscape";
  const m = modal(`<div class="m-head"><h2>Add a page</h2><button class="btn ghost iconbtn" data-close type="button" aria-label="Close">${ic("x")}</button></div><div class="m-body addlib" id="al">${portrait ? `<p class="note" style="margin:0 0 6px">This is an A4 portrait document, so these are portrait pages. Each one is rows and blocks you can change.</p>` : ""}</div>`);
  const al = $("#al", m.el), at = () => Math.min(deck.pages.length, sel + 1);
  const add = np => { snap(); const a = at(); if(np.t === "plan"){ const tmp = {pages:[np], weeks:6}; setLength(tmp, +deck.weeks||6); } deck.pages.splice(a, 0, np); persist(); m.close(); drawAll(); goPage(a); setTimeout(() => { const t = $(`.pw[data-i="${a}"] .pg .t:not(.cx), .pw[data-i="${a}"] .pg .fadd`); if(t) t.focus({preventScroll:true}); }, 450); };
  const card = (np, title, sub, grid) => { const b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", `${title}, ${sub}`); b.appendChild(thumb(deck, np, deck.pages.length, portrait ? 330 : 230));
    b.insertAdjacentHTML("beforeend", `<div><b>${esc(title)}</b><span>${esc(sub)}</span></div>`); b.onclick = () => add(np); grid.appendChild(b); };
  const section = name => { al.insertAdjacentHTML("beforeend", `<h3>${esc(name)}</h3>`); const g = document.createElement("div"); g.className = "grid"; al.appendChild(g); return g; };
  const presets = FREE.presets({}), g0 = section(portrait ? "Pages to build on" : "Build your own");
  Object.entries(presets).filter(([id, pr]) => !pr.orient || pr.orient === orient).forEach(([id, pr]) => card(newPage("free", orient, deck.client, deck.sample, kindOf(deck), id), pr.name, pr.about, g0));
  if(portrait) return;
  const groups = [...new Set(Object.values(PAGES).filter(P => !P.free && P.size !== "portrait").map(P => P.group))];
  groups.forEach(gname => { const grid = section(gname);
    Object.values(PAGES).filter(P => P.group === gname && !P.free && P.size !== "portrait").forEach(P => P.variants.forEach(v => card(newPage(P.id, v.k, deck.client, deck.sample, kindOf(deck)), P.name, v.name, grid))); });
}

/* ---------- checks: what a reader would see that isn't finished ---------- */
let CHECKS = [], ckLast = -1; const GENERIC_HEAD = "We are building the future of autonomous operations.";
function checkPage(i){
  const pw = $$(".pw")[i]; if(!pw) return false; let over = false;
  $$(".main,.col", pw).forEach(m => { const o = m.scrollHeight > m.clientHeight + 3; m.classList.toggle("over", o); if(o) over = true; });
  $$(".card", pw).forEach(c => { if(c.scrollHeight > c.clientHeight + 3 && getComputedStyle(c).overflow !== "visible") over = true; const cr = c.getBoundingClientRect(); if(cr.width && $$(".t", c).some(t => { const r = t.getBoundingClientRect(); return r.width && r.right > cr.right + 2; })) over = true; });
  const pg = $(".pg", pw), pr = pg.getBoundingClientRect();
  $$(".t", pg).forEach(t => { const r = t.getBoundingClientRect(); if(r.height && (r.bottom > pr.bottom - 2 || r.right > pr.right + 2)) over = true; });
  const mks = $$(".mk .t", pw).map(t => t.getBoundingClientRect()); if(mks.some((a, x) => mks.some((b, y) => y > x && a.right > b.left - 4 && b.right > a.left - 4))) over = true;
  const p = deck.pages[i]; if(p && p.t === "plan"){ const n = +deck.weeks||6; if((p.d.rows||[]).some(r => +r.to > n) || (p.d.marks||[]).some(m => +m.week > n)) over = true; }
  const w = $(".pwarn", pw); w.hidden = !over; w.innerHTML = over ? `${ic("warn")}<span>There’s more on this page than fits. Shorten the text, or remove an item.</span>` : "";
  return over;
}
function runChecks(){
  CHECKS = [];
  $$(".pw").forEach((pw, i) => {
    if(checkPage(i)) CHECKS.push({i, o:i*1e4, kind:"over"});
    $$(".pg .fadd:not(.keep)", pw).forEach((t, j) => CHECKS.push({i, o:i*1e4 + 9000 + j, kind:"empty", k:t.dataset.add}));
    const pp = deck.pages[i]; if(pp && PAGES[pp.t].free && pp.d.preset === "brochure" && !pp.d.keepHead){ try{ const h = pp.d.rows[1].cells[0].items[0]; if(h && h.text === GENERIC_HEAD) CHECKS.push({i, o:i*1e4 + .5, kind:"generic", k:"rows.1.cells.0.items.0.text"}); }catch(e){} }
    $$(".pg .t, .pg .im.ph", pw).forEach((t, j) => { if(t.offsetParent === null) return;
      if(t.classList.contains("im")){ CHECKS.push({i, o:i*1e4 + j + 1, kind:"pic", k:t.dataset.im}); return; }
      const v = t.textContent;
      const kind = STRAY(v) ? "stray" : BRK.test(v) ? "brk" : DASH.test(v) ? "dash" : /[^.]\.\.(?!\.)/.test(v) ? "stop" : null;
      if(kind) CHECKS.push({i, o:i*1e4 + j + 1, kind, k:t.dataset.k, cx:t.classList.contains("cx") ? (t.dataset.goto || "client") : null}); });
    const it = $$(".pitem")[i]; if(it) it.classList.toggle("flag", CHECKS.some(c => c.i === i));
  });
  if(!deck.client.logo && !deck.sample) CHECKS.push({i:0, o:-2, kind:"logo"});
  if(!deck.rep || !deck.rep.name || !deck.rep.email) CHECKS.push({i:0, o:-1, kind:"rep"});
  CHECKS.sort((a,b) => a.o - b.o);
  const el = $("#eCheck"); if(!el) return;
  const n = CHECKS.length;
  el.innerHTML = n ? `<button class="pill warn" id="ck" type="button" data-n="${n}" aria-label="${n} to finish" title="Take me to the next thing to finish">${ic("warn")}<span>${n} to finish</span></button>` : `<span class="pill ok">${ic("check")}<span>Ready to send</span></span>`;
  const ck = $("#ck"); if(ck) ck.onclick = nextCheck;
}
function nextCheck(){
  runChecks(); if(!CHECKS.length) return;
  const c = CHECKS.find(x => x.o > ckLast) || CHECKS[0]; ckLast = c.o;
  if(c.kind === "logo"){ toast("Add the client’s logo, or leave their name as it is.", "Add it", () => clientPanel("logo")); return; }
  if(c.kind === "rep"){ toast("Add your name and email for the contact details.", "Add them", () => clientPanel("rep")); return; }
  if(c.cx){ goPage(c.i); toast(c.cx === "rep" ? "Your details still have a [bracket]." : "The client’s details still have a [bracket].", "Change them", () => clientPanel(c.cx)); return; }
  goPage(c.i);
  if(c.kind === "generic") return setTimeout(() => { focusText(c.i, c.k); toast(`This is Ferry’s general headline. Make it about ${deck.client.short || "the client"}, or keep it as it is.`, "Keep it", () => { snap(); deck.pages[c.i].d.keepHead = true; persist(); runChecks(); }, 12000); }, 380);
  if(c.kind === "empty") return setTimeout(() => { const el = $(`.pw[data-i="${c.i}"] .fadd[data-add="${c.k}"]`); if(el){ el.scrollIntoView({block:"center"}); el.focus({preventScroll:true}); const [r, cc] = c.k.split(".").map(Number); fSelect(c.i, r, cc, null); toast("This column is empty. Add something, or delete the column."); } }, 380);
  if(c.kind === "pic") return setTimeout(() => { const el = $(`.pw[data-i="${c.i}"] .im[data-im="${CSS.escape(c.k)}"]`); if(el){ el.focus(); toast("This picture is still a placeholder.", "Choose one", () => el.click()); } }, 380);
  const MSG = {dash:"Ferry doesn’t use dashes as punctuation. Use a comma, or “to” for a range.", stray:"This text has a [ without its ], or the other way round.", stop:"Two full stops in a row."};
  if(c.kind !== "over") setTimeout(() => { focusText(c.i, c.k); const t = $(`.pw[data-i="${c.i}"] .t[data-k="${CSS.escape(c.k)}"]`); if(t) t.classList.add("fl"); if(MSG[c.kind]) toast(MSG[c.kind]); }, 380);
  else toast(`Page ${c.i+1} has more than fits.`);
}
function guard(fn){
  runChecks(); const n = CHECKS.length; if(!n) return fn();
  const cnt = k => CHECKS.filter(c => c.kind === k).length, pl = (x, one, many) => `${x} ${x === 1 ? one : many}`;
  const lines = [[cnt("brk") + cnt("stray"), "placeholder in [brackets]", "placeholders in [brackets]"], [cnt("pic"), "placeholder picture", "placeholder pictures"], [cnt("dash"), "dash used as punctuation", "dashes used as punctuation"], [cnt("stop"), "double full stop", "double full stops"], [cnt("generic"), "headline that is still Ferry’s general one", "headlines that are still Ferry’s general ones"], [cnt("empty"), "empty column (it shows as blank space)", "empty columns (they show as blank space)"], [cnt("over"), "page with more than fits", "pages with more than fits"], [cnt("logo"), "missing client logo", "missing client logos"], [cnt("rep"), "missing contact detail", "missing contact details"]].filter(x => x[0]);
  const m = modal(`<div class="m-head"><h2>${pl(n, "thing", "things")} still to finish</h2></div><div class="m-body"><ul style="margin:0 0 12px;padding-left:20px">${lines.map(x => `<li>${pl(...x)}</li>`).join("")}</ul><p style="margin:0">${n === 1 ? "It shows" : "They show"} in the file as it is now.</p></div><div class="m-foot"><button class="btn" id="gAny" type="button">Download anyway</button><button class="btn primary" id="gShow" type="button">Show me</button></div>`, "sm");
  $("#gShow", m.el).onclick = () => { m.close(); ckLast = -1; nextCheck(); };
  $("#gAny", m.el).onclick = () => { m.close(); fn(); };
  setTimeout(() => $("#gShow", m.el).focus(), 40);
}

/* ---------- exporting ---------- */
async function stagePages(){
  const st = $("#stage"); st.innerHTML = "";
  deck.pages.forEach((p, i) => { const w = document.createElement("div"); w.innerHTML = pageHTML(deck, p, i); st.appendChild(w.firstElementChild); });
  await document.fonts.ready;
  await Promise.all($$("img", st).map(im => im.complete && im.naturalWidth ? null : new Promise(r => { im.onload = im.onerror = r; })));
  return $$(".pg", st);
}
function busy(msg){ const b = document.createElement("div"); b.className = "busy"; b.innerHTML = `<div role="status">${esc(msg)}</div>`; document.body.appendChild(b); return {set:t => b.firstChild.textContent = t, done:() => b.remove()}; }
const fileBase = () => (deck.name || "ferry deck").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
/* inside the Claude artifact a plain browser download is blocked without a word, so files go through the artifact's own downloads helper when it's there */
let DL = null, DLP = null; try{ if(window.claude && window.claude.use) DLP = window.claude.use("downloads").then(d => (DL = d)).catch(() => null); }catch(e){}
const inFrame = (() => { try{ return window.top !== window.self; }catch(e){ return true; } })();
// resolves true when the file was handed over, false when the viewer said no or it couldn't be saved (and says so)
async function saveBlob(blob, name){
  if(!DL && DLP) await Promise.race([DLP, new Promise(r => setTimeout(r, 5000))]);
  if(DL){ try{ await DL.save({filename:name, data:blob}); return true; }
    catch(e){ const c = e && e.code; if(c === "declined") return false;
      if(c === "rate_limited"){ toast("A download is already waiting for an answer. Try again in a moment."); return false; }
      if(c === "host_unavailable"){ toast("This app can’t save files. Open the library creator in a browser on a computer to download."); return false; } } }
  if(inFrame && !DL){ toast("Downloads aren’t available in this view. Open the library creator in its own tab to download."); return false; }
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000); return true; }
async function exportPdf(){
  const b = busy("Making the PDF…");
  try{
    const pages = await stagePages(); const {jsPDF} = window.jspdf; const o0 = dims(deck.pages[0]).portrait ? "portrait" : "landscape"; const pdf = new jsPDF({orientation:o0, unit:"mm", format:"a4", compress:true});
    for(let i = 0; i < pages.length; i++){ b.set(`Making the PDF… page ${i+1} of ${pages.length}`);
      const D = dims(deck.pages[i]); const url = await htmlToImage.toJpeg(pages[i], {pixelRatio:1.6, quality:.9, width:D.w, height:D.h, cacheBust:false});
      if(i) pdf.addPage("a4", D.portrait ? "portrait" : "landscape"); pdf.addImage(url, "JPEG", 0, 0, D.portrait ? 210 : 297, D.portrait ? 297 : 210);
      textLayer(pdf, pages[i]); }
    pdf.setProperties({title:deck.name, author:(deck.rep && deck.rep.name) || "Ferry", creator:"Ferry"}); pdf.setLanguage && pdf.setLanguage("en-GB");
    if(await saveBlob(pdf.output("blob"), fileBase() + ".pdf")) toast("PDF downloaded.");
  }catch(e){ console.error(e); toast("The PDF didn’t work. Try again, or use the PowerPoint download."); }
  finally{ b.done(); $("#stage").innerHTML = ""; const dl = $("#eDl"); if(dl) dl.focus(); }
}
/* invisible text over each page picture, line by line, so the PDF can be searched, selected and read aloud */
function textLayer(pdf, pg){
  const pr = pg.getBoundingClientRect(), mm = 297 / W;
  const walker = document.createTreeWalker(pg, NodeFilter.SHOW_TEXT); let node;
  while((node = walker.nextNode())){
    const txt = node.textContent; if(!txt.trim()) continue;
    const el = node.parentElement, cs = getComputedStyle(el); if(cs.visibility === "hidden" || el.closest("svg")) continue;
    const up = cs.textTransform === "uppercase", fs = parseFloat(cs.fontSize) * mm * 72 / 25.4;
    const lines = []; const re = /\S+\s*/g; let m;
    while((m = re.exec(txt))){ const r = document.createRange(); r.setStart(node, m.index); r.setEnd(node, m.index + m[0].length); const rc = r.getClientRects()[0]; if(!rc || !rc.width) continue;
      const last = lines[lines.length - 1];
      if(last && Math.abs(last.top - rc.top) < rc.height / 2){ last.text += m[0]; last.right = rc.right; } else lines.push({text:m[0], left:rc.left, top:rc.top, right:rc.right}); }
    pdf.setFont("helvetica", "normal"); pdf.setFontSize(fs);
    lines.forEach(l => { const t = (up ? l.text.toUpperCase() : l.text).trimEnd(); if(!t) return; const w = (l.right - l.left) * mm, tw = pdf.getTextWidth(t);
      try{ pdf.text(t, (l.left - pr.left) * mm, (l.top - pr.top) * mm, {baseline:"top", renderingMode:"invisible", horizontalScale: tw > 0 ? w / tw : 1}); }catch(e){} });
  }
}
async function exportFonts(){
  const z = new JSZip(); const fs = ["MontaguSlab144pt-Medium.otf","MontaguSlab16pt-Medium.otf","Figtree-Regular.ttf","Figtree-Medium.ttf","DMMono-Light.ttf","DMMono-Regular.ttf","DMMono-Medium.ttf"];
  for(const f of fs) z.file(f, await (await fetch("lib/fonts/" + f)).blob());
  z.file("Read me.txt", "Install these fonts once (double-click each file, then Install) so Ferry decks look right in PowerPoint and Keynote.\nMontagu Slab, Figtree and DM Mono are free fonts under the SIL Open Font Licence.\n");
  if(await saveBlob(await z.generateAsync({type:"blob"}), "ferry-deck-fonts.zip")) toast("Fonts downloaded. Double-click each one to install it.");
}
/* PowerPoint: every text, box and picture on the page becomes its own PowerPoint object, in place */
const PX = 11.693 / W, PT = PX * 72;
const FACE = (fam, wt) => { fam = fam.toLowerCase(); wt = +wt;
  if(fam.includes("fs")) return "Montagu Slab 144pt Medium"; if(fam.includes("ft")) return "Montagu Slab 16pt Medium";
  if(fam.includes("mono")) return wt <= 300 ? "DM Mono Light" : wt >= 500 ? "DM Mono Medium" : "DM Mono";
  return wt >= 500 ? "Figtree Medium" : "Figtree"; };
function rgba(s){ const m = /rgba?\(([^)]+)\)/.exec(s||""); if(!m) return null; const p = m[1].split(",").map(x => parseFloat(x)); return {hex:p.slice(0,3).map(v => Math.round(v).toString(16).padStart(2,"0")).join("").toUpperCase(), a:p[3]==null?1:p[3]}; }
function visible(el){ for(let n = el; n && n.classList && !n.classList.contains("pg"); n = n.parentElement){ const cs = getComputedStyle(n); if(cs.display === "none" || cs.visibility === "hidden" || +cs.opacity === 0) return false; } return true; }
async function imgCrop(box, img, pr){
  const r = box.getBoundingClientRect(), fit = getComputedStyle(img).objectFit, pos = getComputedStyle(img).objectPosition.split(" ").map(parseFloat);
  const x0 = Math.max(r.left, pr.left), y0 = Math.max(r.top, pr.top), x1 = Math.min(r.right, pr.right), y1 = Math.min(r.bottom, pr.bottom);
  if(x1 <= x0 || y1 <= y0) return null;
  const k = 2, c = document.createElement("canvas"); c.width = Math.round((x1-x0)*k); c.height = Math.round((y1-y0)*k); const g = c.getContext("2d");
  const cs = getComputedStyle(box), pl = parseFloat(cs.paddingLeft), pt = parseFloat(cs.paddingTop), cw = img.clientWidth, ch = img.clientHeight;
  const iw = img.naturalWidth, ih = img.naturalHeight; const s = fit === "contain" ? Math.min(cw/iw, ch/ih) : Math.max(cw/iw, ch/ih);
  const dw = iw*s, dh = ih*s, dx = r.left + pl + (cw - dw) * (pos[0]/100), dy = r.top + pt + (ch - dh) * ((pos[1]==null?50:pos[1])/100);
  const bg = rgba(cs.backgroundColor); if(bg && bg.a > 0){ g.fillStyle = `#${bg.hex}`; g.globalAlpha = bg.a; g.fillRect(0, 0, c.width, c.height); g.globalAlpha = 1; }
  g.drawImage(img, (dx - x0)*k, (dy - y0)*k, dw*k, dh*k);
  const alpha = fit === "contain" && !(bg && bg.a > 0);
  return {data: alpha ? c.toDataURL("image/png") : c.toDataURL("image/jpeg", .88), x:x0-pr.left, y:y0-pr.top, w:x1-x0, h:y1-y0};
}
async function svgPng(svg, color, w, h){
  const s = new XMLSerializer().serializeToString(svg).replace(/#2B2C30|#2b2c30|currentColor/g, color);
  const im = new Image(); im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s); await im.decode();
  const c = document.createElement("canvas"); c.width = Math.round(w*4); c.height = Math.round(h*4); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); return c.toDataURL("image/png");
}
function addText(slide, pr, text, r, cs){
  if(cs.textTransform === "uppercase") text = text.toUpperCase();
  const col = rgba(cs.color) || {hex:"2B2C30", a:1}, fsz = parseFloat(cs.fontSize), lh = cs.lineHeight === "normal" ? fsz*1.2 : parseFloat(cs.lineHeight), ls = cs.letterSpacing === "normal" ? 0 : parseFloat(cs.letterSpacing);
  const oneLine = r.height < lh * 1.6, al = cs.textAlign === "right" || cs.textAlign === "end" ? "right" : cs.textAlign === "center" ? "center" : "left";
  const pad = Math.max(6, r.width * .04), x = al === "right" ? r.left - pad : al === "center" ? r.left - pad/2 : r.left;
  slide.addText(text, {x:(x-pr.left)*PX, y:(r.top-pr.top)*PX, w:(r.width+pad)*PX, h:Math.max(r.height, lh)*PX, margin:0, valign:"top", align:al, wrap:!oneLine, fit:"none",
    fontFace:FACE(cs.fontFamily, cs.fontWeight), fontSize:Math.round(fsz*PT*10)/10, color:col.hex, transparency:Math.round((1-col.a)*100), lineSpacing:Math.round(lh*PT*10)/10, charSpacing:ls ? Math.round(ls*PT*100)/100 : 0, paraSpaceAfter:0, lang:"en-GB"});
}
// how see-through an element is once its own and its parents' opacity are counted
function opac(el){ let o = 1; for(let n = el; n && n.classList && !n.classList.contains("pg"); n = n.parentElement) o *= +getComputedStyle(n).opacity; return o; }
// the box the text itself sits in: inside the padding, and where flex or text-align put it
function textRect(n, r, cs){
  const rg = document.createRange(); rg.selectNodeContents(n); const tr = rg.getBoundingClientRect(); if(!tr.width || !tr.height) return r;
  const lh = cs.lineHeight === "normal" ? parseFloat(cs.fontSize)*1.2 : parseFloat(cs.lineHeight);
  if(tr.height < lh * 1.6) return {left:tr.left, top:tr.top, width:tr.width, height:tr.height, right:tr.right, bottom:tr.bottom};
  const pl = parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth), prr = parseFloat(cs.paddingRight) + parseFloat(cs.borderRightWidth);
  return {left:r.left + pl, top:tr.top, width:r.width - pl - prr, height:tr.height, right:r.right - prr, bottom:tr.bottom};
}
async function slideFrom(pptx, pg){
  const slide = pptx.addSlide(), pr = pg.getBoundingClientRect(), bg = rgba(getComputedStyle(pg).backgroundColor);
  slide.background = {color: bg ? bg.hex : "F4F2EC"};
  const box = r => ({x:(r.left-pr.left)*PX, y:(r.top-pr.top)*PX, w:r.width*PX, h:r.height*PX});
  const walk = async el => {
    for(const n of el.children){
      if(!visible(n)) continue;
      const cs = getComputedStyle(n), r = n.getBoundingClientRect(); if(!r.width || !r.height) { if(n.children.length) await walk(n); continue; }
      if(n.classList.contains("im")){ const img = $("img", n); if(img){ const c = await imgCrop(n, img, pr); if(c) slide.addImage({data:c.data, x:c.x*PX, y:c.y*PX, w:c.w*PX, h:c.h*PX}); } else { const f = rgba(cs.backgroundColor); if(f && f.a) slide.addShape(pptx.ShapeType.rect, Object.assign(box(r), {fill:{color:f.hex, transparency:Math.round((1-f.a)*100)}, line:{type:"none"}})); } continue; }
      if(n.tagName === "IMG"){ const c = document.createElement("canvas"); c.width = Math.round(r.width*3); c.height = Math.round(r.height*3); try{ const s = Math.min(c.width/n.naturalWidth, c.height/n.naturalHeight); c.getContext("2d").drawImage(n, (c.width-n.naturalWidth*s)/2, (c.height-n.naturalHeight*s)/2, n.naturalWidth*s, n.naturalHeight*s); slide.addImage(Object.assign(box(r), {data:c.toDataURL("image/png")})); }catch(e){} continue; }
      if(n.tagName.toLowerCase() === "svg"){ try{ slide.addImage(Object.assign(box(r), {data: await svgPng(n, cs.color, r.width, r.height)})); }catch(e){} continue; }
      const bgc = rgba(cs.backgroundColor), grad = cs.backgroundImage && cs.backgroundImage !== "none";
      if(grad && !n.children.length){ try{ const url = await htmlToImage.toPng(n, {pixelRatio:1}); slide.addImage(Object.assign(box(r), {data:url})); }catch(e){} }
      else if(bgc && bgc.a > 0 && (r.width < 3 || r.height < 3)){ // a hairline, like the divider between the Ferry and client logos: a thin rectangle drops out in some viewers, a line doesn't
        const a = bgc.a * opac(n), tall = r.height >= r.width, b = box(r);
        slide.addShape(pptx.ShapeType.line, {x: tall ? b.x + b.w/2 : b.x, y: tall ? b.y : b.y + b.h/2, w: tall ? 0 : b.w, h: tall ? b.h : 0, line:{color:bgc.hex, width:Math.max(.5, Math.min(r.width, r.height)*PT), transparency:Math.round((1-a)*100)}}); }
      else if(bgc && bgc.a > 0){
        const tf = cs.transform && cs.transform !== "none" ? cs.transform : null;
        if(tf){ const m = /matrix\(([^)]+)\)/.exec(tf), v = m ? m[1].split(",").map(parseFloat) : [1,0]; const ang = Math.round(Math.atan2(v[1], v[0]) * 180/Math.PI); const w = n.offsetWidth, h = n.offsetHeight, cx = (r.left+r.right)/2 - pr.left, cy = (r.top+r.bottom)/2 - pr.top;
          slide.addShape(pptx.ShapeType.rect, {x:(cx-w/2)*PX, y:(cy-h/2)*PX, w:w*PX, h:h*PX, rotate:ang, fill:{color:bgc.hex, transparency:Math.round((1-bgc.a)*100)}, line:{type:"none"}}); }
        else slide.addShape(pptx.ShapeType.rect, Object.assign(box(r), {fill:{color:bgc.hex, transparency:Math.round((1-bgc.a)*100)}, line:{type:"none"}}));
      }
      { const bw = parseFloat(cs.borderTopWidth), bc = rgba(cs.borderTopColor); if(bw > 0 && cs.borderTopStyle !== "none" && bc && bc.a > 0) slide.addShape(pptx.ShapeType.rect, Object.assign(box(r), {fill:{type:"none"}, line:{color:bc.hex, width:Math.max(.5, bw*PT), transparency:Math.round((1-bc.a)*100)}})); }
      const own = [...n.childNodes].some(c => c.nodeType === 3 && c.textContent.trim());
      if(own && !n.children.length){ addText(slide, pr, n.innerText.replace(/\n$/, ""), textRect(n, r, cs), cs); continue; }
      if(own) [...n.childNodes].forEach(c => { if(c.nodeType !== 3 || !c.textContent.trim()) return; const rg = document.createRange(); rg.selectNodeContents(c); const rr = rg.getBoundingClientRect(); if(rr.width) addText(slide, pr, c.textContent.trim(), rr, cs); });
      if(n.children.length) await walk(n);
    }
  };
  await walk(pg);
}
async function exportPptx(){
  const b = busy("Making the PowerPoint…");
  try{
    const pages = await stagePages(); const pptx = new PptxGenJS();
    if(dims(deck.pages[0]).portrait){ pptx.defineLayout({name:"A4P", width:8.268, height:11.693}); pptx.layout = "A4P"; } else { pptx.defineLayout({name:"A4L", width:11.693, height:8.268}); pptx.layout = "A4L"; } pptx.author = (deck.rep && deck.rep.name) || "Ferry"; pptx.company = "Ferry"; pptx.title = deck.name;
    for(let i = 0; i < pages.length; i++){ b.set(`Making the PowerPoint… page ${i+1} of ${pages.length}`); await slideFrom(pptx, pages[i]); }
    const blob = await pptx.write({outputType:"blob"});
    if(await saveBlob(blob, fileBase() + ".pptx")) toast("PowerPoint downloaded. If the type looks wrong, install the fonts from the Download menu.", null, null, 9000);
  }catch(e){ console.error(e); toast("The PowerPoint didn’t work. Try again, or download the PDF."); }
  finally{ b.done(); $("#stage").innerHTML = ""; const dl = $("#eDl"); if(dl) dl.focus(); }
}

/* ---------- start ---------- */
(async function init(){
  try{ const t = await (await fetch("lib/logo/ferry-logo-dark.svg")).text(); window.DK_LOGO = t.replace(/<\?xml[^>]*>/, "").replace(/#2B2C30/gi, "currentColor").replace(/width="[^"]*" height="[^"]*"/, ""); window.DK_LOGO_UI = window.DK_LOGO; }catch(e){ window.DK_LOGO = "Ferry"; }
  try{ LIB = (await (await fetch("lib/library.json")).json()).items.filter(x => /^(photos|objects|icons|portraits)\//.test(x.id)).map(x => Object.assign({}, x, {cat: x.id.startsWith("objects/figure") ? "illustrations" : x.cat, name: ({"Poc sitecase":"Site case","Robotarm":"Robot arm"})[String(x.name||"").replace(/\s*\(figure\)/i, "")] || String(x.name||"").replace(/\s*\(figure\)/i, "").replace(/\b0(\d)\b/g, "$1")})); }catch(e){ LIB = []; }
  LIB = DECK_LIB.concat(LIB); LIBMAP = Object.fromEntries(LIB.map(x => [x.id, x]));
  let h = location.hash.slice(1);
  try{ const o = JSON.parse(localStorage.getItem("ferry-deck-open") || "null"); localStorage.removeItem("ferry-deck-open"); if(!h && o && Date.now() - o.t < 60000) h = o.h; }catch(e){}
  const nw = /^new=(\w+)$/.exec(h);
  if(nw && KINDS.find(k => k.id === nw[1])) renderSetup(nw[1]);
  else if(h && DECKS.find(d => d.id === h)) openDeck(h); else renderHome(!!h && !nw);
})();
window.DK = {get deck(){ return deck; }, DECKS:() => DECKS, openDeck, renderHome, renderSetup, exportPptx, exportPdf, runChecks, makeDeck, applyInfo, parseReply, promptFor};
})();
