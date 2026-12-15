/* Ferry sales collateral: page templates.
   A4 landscape, 1528 x 1080, 12 columns, margin 66, gutter 24 (Figma "Sales deck" page, section "3 Deck v3").
   Type: Montagu Slab Medium for headings, Figtree for text, DM Mono for labels. Small print never under 15px.
   No horizontal rules: rows are separated by space, cards and grounds. */
(function(){
const W = 1528, H = 1080, M = 66, G = 24, CB = 926;
const CW = (W - 2*M - 11*G) / 12;
const X = c => M + c*(CW+G), WC = n => n*CW + (n-1)*G;
const esc = s => String(s==null?"":s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const px = n => Math.round(n*100)/100 + "px";

/* ---------- building blocks ---------- */
let CTX = null; // set by render()
/* {N} weeks, {nw}/{Nw} weeks in words, {p:x} a point x weeks into a six-week plan, scaled; {F}, {fw}/{Fw} the number of fixes */
const NUMW = ["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen","twenty"];
const word = n => NUMW[n] || String(n), Cap = w => w[0].toUpperCase() + w.slice(1);
function tok(v){ v = String(v==null?"":v); if(v.indexOf("{") < 0 || !CTX) return v; const n = +CTX.weeks || 6, f = +CTX.fixes || 5;
  return v.replace(/\{(N|nw|Nw|F|fw|Fw|p:(\d+(?:\.\d+)?))\}/g, (m, k, x) => k === "N" ? n : k === "nw" ? word(n) : k === "Nw" ? Cap(word(n)) : k === "F" ? f : k === "fw" ? word(f) : k === "Fw" ? Cap(word(f)) : Math.max(1, Math.min(n, Math.round(n * x / 6)))); }
const T = (k, v, cls, st) => `<div class="t ${cls}" data-k="${k}"${st?` style="${st}"`:""}>${esc(tok(v))}</div>`;
const C = (goto, v, cls, st) => `<div class="t cx ${cls}" data-goto="${goto}"${st?` style="${st}"`:""}>${esc(tok(v))}</div>`; // computed: opens a panel
function IM(k, v, st, o){ o = o||{};
  const src = v && CTX.src(v), fit = o.fit || "cover";
  const x = v && v.x!=null ? v.x : (o.x!=null ? o.x : 50), y = v && v.y!=null ? v.y : 50;
  if(!src) return `<div class="im ph" data-im="${k}" data-fit="${fit}" style="${st}"><span class="labS">[Picture]</span></div>`;
  return `<div class="im" data-im="${k}" data-fit="${fit}" style="${st}"><img src="${esc(src)}" alt="" draggable="false" style="object-fit:${fit};object-position:${x}% ${y}%"></div>`;
}
const LI = (key, arr, fn, cls, st) => `<div class="${cls||""}" ${st?`style="${st}"`:""}>${(arr||[]).map((it,i) => `<div class="li" data-l="${key}" data-i="${i}">${fn(it, i, `${key}.${i}`)}</div>`).join("")}</div>`;
const lines = (k, v, cls, st) => T(k, v, "lines " + (cls||"sm"), st); // one item per line, edited as one text
const spacer = `<div style="flex:1"></div>`;

function rh(light, short){ // running header; short: the right-hand half makes room for a logo
  return `<div class="a rh labS" style="left:${M}px;top:46px;width:${W-2*M}px;${light?"color:var(--oim)":""}">${C("client", "Ferry for " + CTX.client.name, "")}${short ? "" : C("client", CTX.doc + " · " + CTX.month, "")}</div>`;
}
function foot(o){ o = o||{};
  const lg = `<div class="a logo" style="left:${M}px;top:984px;width:127px;color:${o.light?"#fcfcf4":"#2b2c30"}">${window.DK_LOGO||""}</div>`;
  const n = o.num === false ? "" : `<div class="a num" style="right:${M}px;top:994px;${o.light?"color:var(--oim)":"color:var(--mu)"}">${CTX.pageNo}</div>`;
  const fine = o.fine!=null ? `<div class="a" style="left:${M}px;top:${CB+16}px;width:${W-2*M}px">${T(o.fineKey||"fine", o.fine, "xs", "color:var(--mu)")}</div>` : "";
  return fine + lg + n;
}
/* Ferry and the client side by side on the left; "Prepared for" as a small line under */
function lockup(k, light, center){
  const c = CTX.client, h = 34*k, col = light ? "#fcfcf4" : "#2b2c30";
  const client = c.logo || CTX.sample
    ? (light ? `<div style="flex:none;background:#fcfcf4;border-radius:4px;padding:${6*k}px ${12*k}px;display:flex;align-items:center;height:${40*k}px;box-sizing:border-box">${clientLogo(28*k)}</div>` : `<div style="flex:none;display:flex;align-items:center">${clientLogo(h)}</div>`)
    : C("client", c.name, "", `font:500 ${22*k}px/1.1 FT,serif;color:${col}`);
  return `<div style="display:flex;flex-direction:column;gap:${12*k}px;${center ? "align-items:center" : ""}">
    <div style="display:flex;align-items:center;gap:${22*k}px;color:${col}"><div class="logo" style="width:${128*k}px;flex:none">${window.DK_LOGO||""}</div><i style="width:1.5px;height:${40*k}px;background:currentColor;opacity:.35;flex:none"></i>${client}</div>
    ${C("client", "Prepared for " + c.name, "", `font:500 ${13*k}px/1.3 Mono,monospace;text-transform:uppercase;letter-spacing:.05em;color:${light ? "#d0cac4" : "var(--mu)"}`)}</div>`;
}
function clientLogo(h, light){
  const c = CTX.client;
  if(c.logo) return `<img class="clogo" data-goto="client" src="${esc(c.logo)}" alt="" style="height:${h}px;max-width:${h*6}px;object-fit:contain">`;
  if(CTX.sample) return `<span class="clogo cx" data-goto="client" style="display:flex;align-items:center;gap:12px;color:${light?"#fcfcf4":"#2b2c30"}"><svg width="${h*.9}" height="${h*.7}" viewBox="0 0 38 29"><path d="M19 0 38 29H0Z" fill="#1F5C99"/></svg><span style="display:flex;flex-direction:column;line-height:1"><b style="font:500 ${h*.62}px/1 Fig">${esc(c.short||c.name)}</b><span class="labS" style="font-size:${Math.max(11,h*.28)}px;margin-top:4px;color:#1F5C99">Chemicals</span></span></span>`;
  return `<span class="clogo cx" data-goto="client" style="font:500 ${h*.6}px/1 Fig">${esc(c.name)}</span>`;
}
function logos(top, light, h){ h = h||40;
  return `<div class="a" style="left:${M}px;top:${top}px;display:flex;align-items:center;gap:26px;color:${light?"#fcfcf4":"#2b2c30"}"><div class="logo" style="width:${h*3.75}px">${window.DK_LOGO||""}</div><i style="width:1.5px;height:${h}px;background:currentColor;opacity:.35"></i>${clientLogo(h, light)}</div>`;
}
function body(d, inner, o){ o = o||{}; // heading + main block that fills down to CB
  const head = `<div class="hd">${T("head", d.head, o.h||"h1", `max-width:${o.hw||WC(11)}px`)}${d.sub!=null ? T("sub", d.sub, "lead", "margin-top:14px;color:var(--mu);max-width:"+(o.hw||WC(11))+"px") : ""}</div>`;
  return `<div class="a col" style="left:${M}px;top:96px;width:${W-2*M}px;height:${CB-96}px">${head}<div class="main" style="margin-top:${o.gap||48}px;${o.row?"flex-direction:row;":""}${o.mst||""}">${inner}</div></div>`;
}
const diamond = (c, s) => `<i class="dm" style="width:${s||14}px;height:${s||14}px;background:${c||"var(--ann)"}"></i>`;

/* ---------- pages ---------- */
const PAGES = {};
const def = p => (PAGES[p.id] = p);

/* Cover */
def({id:"cover", name:"Cover", group:"Open", variants:[{k:"bleed",name:"Illustration",g:"sage"},{k:"held",name:"Illustration on a card",g:"canvas"},{k:"photo",name:"Photograph",g:"sage"}],
  data:(c) => ({title: c.sample ? "Fewer nuisance alarms at Northgate." : `[What changes for ${c.S}, in a few words.]`,
    sub: c.sample ? "How Ferry would find the alarms Unit 3 has learned to live with, and fix them with your engineers." : `[One line on what this ${c.docLower} proposes, in plain words.]`,
    art:{id:"deck/cover-depot"}, art2:{id:"deck/cover-silos"}, photo:{id:"deck/photo-gantry", x:50, y:30}}),
  num:false,
  render(d, v){
    const meta = `<div class="labS" style="display:flex;gap:28px;margin-top:34px;color:var(--mu)">${C("client", CTX.doc)}${C("client", CTX.date)}${C("rep", CTX.rep.name + ", Ferry")}</div>`;
    const block = (w) => `<div class="a" style="left:${M}px;bottom:66px;width:${w}px">${T("title", d.title, "h0")}${T("sub", d.sub, "lead", "margin-top:22px;max-width:"+Math.min(w, WC(6))+"px")}${meta}</div>`;
    if(v === "held") return logos(56) + IM("art2", d.art2, `left:${X(6)}px;top:66px;width:${WC(6)}px;height:${H-132}px;background:#fcfcf4;padding:60px;border-radius:4px`, {fit:"contain"}) + block(WC(6));
    if(v === "photo") return `<div class="a" style="left:0;top:0;width:${X(6)-G/2}px;height:${H}px;background:var(--bg)"></div>` + IM("photo", d.photo, `left:${X(6)-G/2}px;top:0;width:${W-X(6)+G/2}px;height:${H}px`) + logos(56) + block(WC(6)-G);
    return IM("art", d.art, `left:700px;top:40px;width:1100px;height:632px`, {fit:"contain"}) + logos(56) + block(WC(6));
  }});

/* Their problem */
def({id:"problem", name:"Their problem", group:"Their side", variants:[{k:"list",name:"Points with numbers",g:"canvas"},{k:"figures",name:"Three figures",g:"canvas"},{k:"words",name:"In their words",g:"canvas"}],
  lists:{points:{min:2,max:4,blank:{title:"[Point, in a few words]",text:"[One sentence that backs it up.]",num:"[0]",unit:"[what it counts]"}}},
  data:(c) => c.sample ? {head:"Unit 3 raises 400 alarms a shift, and most of them change nothing.", sub:"What we heard from [Name], [Role], on [date].",
    points:[{title:"Operators acknowledge without reading.",text:"Most alarms on Unit 3 repeat within the hour and need no action, so the few that matter arrive in the same stream as the rest.",num:"400",unit:"alarms a shift"},
      {title:"Nobody has the hours to trace one.",text:"Each repeating alarm needs an engineer to read control code, alarm history and procedure together. That is days of work per alarm.",num:"3",unit:"days per alarm"},
      {title:"The drawings no longer match the plant.",text:"Modifications since commissioning live in the control code, not on the P&IDs, so the record disagrees with itself.",num:"1,240",unit:"tags changed since 2009"},
      {title:"The cost lands on the shift.",text:"Nuisance alarms were named as a factor in the last two incident reviews on site.",num:"2",unit:"incident reviews"}],
    quote:"“[What they told us, in their words. One or two sentences from the call.]”", quoteBy:"[Name], [Role], Northgate",
    fine:"Source: Northgate alarm log, January to November 2026, shared by [Name] on [date]. All figures are samples."}
  : {head:`[What ${c.S} is up against, as one plain sentence.]`, sub:"What we heard from [Name], [Role], on [date].",
    points:[1,2,3].map(() => ({title:"[Point, in a few words]",text:"[One sentence that backs it up, in their terms.]",num:"[0]",unit:"[what it counts]"})),
    quote:"“[What they told us, in their words.]”", quoteBy:`[Name], [Role], ${c.S}`, fine:"Source: [where the numbers come from, and when they were shared]."},
  render(d, v){
    if(v === "figures") return rh() + body(d, LI("points", d.points.slice(0,3), (p,i,k) => `<div class="card" style="height:100%;padding:36px 34px;display:flex;flex-direction:column">${T(k+".num", p.num, "figM")}${T(k+".unit", p.unit, "lab", "margin-top:14px;color:var(--mark)")}${spacer}${T(k+".title", p.title, "h3")}${T(k+".text", p.text, "sm", "margin-top:12px;color:var(--mu)")}</div>`, "row3", "height:100%"), {}) + foot({fine:d.fine});
    if(v === "words") return rh() + `<div class="a col" style="left:${M}px;top:96px;width:${WC(5)}px;height:${CB-96}px">${T("head", d.head, "h1")}${spacer}<div class="card sage" style="padding:34px 32px">${T("quote", d.quote, "h3")}${T("quoteBy", d.quoteBy, "labS", "margin-top:18px;color:var(--osm)")}</div></div>`
      + `<div class="a col" style="left:${X(6)}px;top:96px;width:${WC(6)}px;height:${CB-96}px">` + LI("points", d.points, (p,i,k) => `<div style="display:flex;gap:18px"><span class="num" style="width:22px;padding-top:8px;color:var(--mu)">${i+1}</span><div style="flex:1">${T(k+".title", p.title, "h4")}${T(k+".text", p.text, "sm", "margin-top:8px;color:var(--mu)")}<div class="lab" style="margin-top:12px;color:var(--mark);display:flex;gap:8px">${T(k+".num", p.num, "")}${T(k+".unit", p.unit, "")}</div></div></div>`, "stack", "height:100%;justify-content:space-between") + `</div>` + foot({fine:d.fine});
    return rh() + body(d, LI("points", d.points, (p,i,k) => `<div style="display:grid;grid-template-columns:36px ${WC(4)-36}px ${WC(5)}px 1fr;gap:${G}px;align-items:start;height:100%"><span class="num" style="padding-top:12px;color:var(--mu)">${i+1}</span>${T(k+".title", p.title, "h3")}${T(k+".text", p.text, "sm", "color:var(--mu);padding-top:6px")}<div style="text-align:right">${T(k+".num", p.num, "figS")}${T(k+".unit", p.unit, "labS", "margin-top:10px;color:var(--mu)")}</div></div>`, "stack", "height:100%;justify-content:space-between"), {}) + foot({fine:d.fine});
  }});

/* What Ferry does */
const WHAT = c => [
  {title:"Read the record", text:"Control system code, alarm history, procedures and drawings, read together rather than one document at a time.", list:"Control logic and interlocks\nAlarm and event history\nProcedures and P&IDs", img:{id:"deck/obj-controller"}},
  {title:"Trace the finding", text:"Every conclusion is tied back to the interlock, the tag and the procedure it came from, so the working is visible.", list:"Root cause with evidence\nEvery source cited\nConfidence stated plainly", img:{id:"deck/obj-ledger"}},
  {title:"Hand it to the team", text:"Findings arrive in a form the safety case will accept, in the language the people on shift already use.", list:"Change proposals for review\nEngineers approve every fix\nFits your management of change", img:{id:"deck/obj-valve"}}];
def({id:"what", name:"What Ferry does", group:"Ferry", variants:[{k:"cards",name:"Cards with objects",g:"sage"},{k:"rows",name:"Statement and rows",g:"canvas"},{k:"photo",name:"Cards on a photograph",g:"ink"}],
  data:(c) => ({head:"What Ferry does on site.", sub:"Three things happen on every engagement, in this order.", items:WHAT(c),
    statement:"Ferry is the applied AI laboratory for industrial operations.", statementSub:"It connects the systems a plant already runs on, so agents can reach the data and engineering knowledge behind every operation, and it works alongside the people who run the plants.",
    products:"Ferry for Operations\nFerry for Supply Chains\nResearch", photo:{id:"deck/photo-machine-shop", x:50, y:40}}),
  render(d, v){
    if(v === "rows") return rh() + `<div class="a col" style="left:${M}px;top:96px;width:${WC(5)}px;height:${CB-96}px">${T("statement", d.statement, "h1")}${T("statementSub", d.statementSub, "lead", "margin-top:24px;color:var(--mu)")}${spacer}${lines("products", d.products, "bm dots")}</div>`
      + `<div class="a col" style="left:${X(6)}px;top:96px;width:${WC(6)}px;height:${CB-96}px">` + LI("items", d.items, (p,i,k) => `<div class="card" style="height:100%;display:flex;gap:28px;padding:28px">${IM(k+".img", p.img, "position:relative;width:180px;flex:none;background:#fcfcf4;border-radius:4px", {fit:"contain"})}<div style="flex:1;display:flex;flex-direction:column">${T(k+".title", p.title, "h3")}${T(k+".text", p.text, "sm", "margin-top:10px;color:var(--mu)")}${spacer}${lines(k+".list", p.list, "labS inline", "color:var(--mark);margin-top:14px")}</div></div>`, "stack", "height:100%;gap:24px") + `</div>` + foot();
    if(v === "photo") return IM("photo", d.photo, `left:0;top:0;width:${W}px;height:${H}px`) + `<div class="a" style="left:0;top:0;width:${W}px;height:460px;background:linear-gradient(rgba(43,44,48,.62),rgba(43,44,48,0));pointer-events:none"></div>` + rh(true, true)
      + `<div class="a" style="left:${M}px;top:96px;width:${WC(8)}px">${T("head", d.head, "h1", "color:#fcfcf4")}</div>`
      + LI("items", d.items, (p,i,k) => `<div class="card cream" style="position:relative;height:100%;padding:190px 32px 32px">${IM(k+".img", p.img, "position:absolute;left:50%;top:-120px;width:270px;height:270px;transform:translateX(-50%);background:none", {fit:"contain"})}${T(k+".title", p.title, "h2")}${T(k+".text", p.text, "sm", "margin-top:12px;color:var(--mu)")}</div>`, "a row3", `left:${M}px;top:560px;width:${W-2*M}px;height:410px;overflow:visible`)
      + `<div class="a logo" style="right:${M}px;top:46px;width:127px;color:#fcfcf4">${window.DK_LOGO||""}</div>`;
    return rh() + body(d, LI("items", d.items, (p,i,k) => `<div class="card" style="height:100%;display:flex;flex-direction:column;padding:0 0 34px">${IM(k+".img", p.img, "position:relative;height:250px;margin:0;background:#fcfcf4;border-radius:4px 4px 0 0;padding:28px", {fit:"contain"})}<div style="padding:30px 34px 0;flex:1;display:flex;flex-direction:column">${T(k+".title", p.title, "h3")}${T(k+".text", p.text, "sm", "margin-top:12px;color:var(--mu)")}${spacer}${lines(k+".list", p.list, "sm dots", "margin-top:22px")}</div></div>`, "row3", "height:100%")) + foot();
  }});

/* How it works */
def({id:"how", name:"How it works", group:"Ferry", variants:[{k:"light",name:"Three columns",g:"canvas"},{k:"ink",name:"Three columns on ink",g:"ink"}],
  data:(c) => ({head:"Three layers, read together.", sub:"Data feeds the workflows, and agents work inside them.", layers:[
    {name:"Data", title:"Read every source as it is.", text:"Nothing is cleaned up or migrated first. Ferry reads the plant’s own records where they already live.", list:"Control system code\nAlarm and event history\nTag history\nProcedures\nP&IDs and drawings", icon:{id:"icons/server-stack"}},
    {name:"Workflows", title:"Fit the way work already moves.", text:"Ferry follows the routes a change already takes on site, from the first question to the signed review.", list:"Shift handover\nPermits to work\nEngineering review\nManagement of change\nIncident review", icon:{id:"icons/layered-frame"}},
    {name:"Agents", title:"Find the fault and draft the fix.", text:"Agents trace the cause, show the evidence and propose the change. Engineers approve every one.", list:"Root cause, with sources\nChange proposal\nEvidence pack\nReview notes\nApproval by your engineers", icon:{id:"icons/cursor"}}]}),
  render(d, v){ const ink = v === "ink";
    return rh(ink) + body(d, LI("layers", d.layers, (p,i,k) => `<div class="card${i===2?" sage":""}" style="height:100%;padding:34px;display:flex;flex-direction:column">
      <div style="display:flex;align-items:flex-end;gap:20px">${IM(k+".icon", p.icon, `position:relative;width:96px;height:96px;flex:none;background:none;${/cursor/.test(p.icon&&p.icon.id||"")?"padding:10px":""}`, {fit:"contain"})}<div><div class="num" style="color:var(--mu)">${i+1}</div>${T(k+".name", p.name, "h2", "margin-top:4px")}</div></div>
      ${T(k+".title", p.title, "h4", "margin-top:34px")}${T(k+".text", p.text, "sm", "margin-top:12px;color:var(--mu)")}${spacer}${lines(k+".list", p.list, "sm", "margin-top:22px")}</div>`, "row3", "height:100%")) + foot({light:ink});
  }});

/* Approach */
def({id:"approach", name:"The approach", group:"The plan", variants:[{k:"steps",name:"Three steps",g:"canvas"}],
  data:(c) => ({head:`What we would do at ${c.S}.`, sub: c.sample ? "Starting with Unit 3, using the documents you already have." : `Starting with ${c.U}, using the documents you already have.`, img:{id:"deck/cover-silos"},
    steps:[{when:"Weeks 1 to {p:2}", title:`Read ${c.U} as it is.`, text: c.sample ? "Control code, alarm log and procedures, read together. Read-only: nothing on site changes." : "Control code, logs and procedures, read together. Read-only: nothing on site changes.", from:"Export of the control code, historian access and two hours with your lead engineer.", get:"Read-in of every source\nGaps listed and agreed\nBaseline signed off"},
      {when:"Weeks {p:2} to {p:4}", title:"Rank what it costs.", text: c.sample ? "Every repeating alarm traced to its cause and ranked by hours lost on shift." : "Every recurring issue traced to its cause and ranked by hours lost on shift.", from:"Two 90-minute review sessions a week with your process and control engineers.", get: c.sample ? "Top 20 alarms traced\nEvery finding cited\nReviewed with your engineers" : "Top issues traced\nEvery finding cited\nReviewed with your engineers"},
      {when:"Weeks {p:4} to {N}", title:"Fix the first {fw}.", text:"With your engineers, through your normal management of change.", from:"An engineer to review the {fw} proposals and take them through management of change.", get:`{Fw} change proposals\nApproved by ${c.S}\nMeasured against the baseline`}]}),
  render(d){
    return rh() + IM("img", d.img, `left:${X(9)}px;top:70px;width:${WC(3)}px;height:210px;background:none`, {fit:"contain"}) + body(d, LI("steps", d.steps, (p,i,k) => `<div style="height:100%;display:flex;flex-direction:column">
      <div style="display:flex;justify-content:space-between" class="labS"><span class="num" style="color:var(--mu)">${i+1}</span>${T(k+".when", p.when, "", "color:var(--mark)")}</div>
      <div style="height:6px;border-radius:3px;margin:14px 0 26px;background:${i===0?"var(--mark)":"var(--ph)"}"></div>
      ${T(k+".title", p.title, "h3")}${T(k+".text", p.text, "sm", "margin-top:12px;color:var(--mu)")}
      <div class="labS" style="margin-top:26px;color:var(--mark)">From ${esc(CTX.client.short)}</div>${T(k+".from", p.from, "sm", "margin-top:8px")}${spacer}
      <div class="card" style="padding:26px 28px;margin-top:26px"><div class="labS" style="color:var(--mu)">You receive</div>${lines(k+".get", p.get, "bm", "margin-top:12px")}</div></div>`, "row3", "height:100%"), {hw:WC(8)}) + foot();
  }});

/* Scope */
def({id:"scope", name:"Scope and deliverables", group:"The plan", variants:[{k:"table",name:"Table",g:"canvas"}],
  lists:{rows:{min:2,max:7,blank:{name:"[Workstream]",does:"[What Ferry does]",get:"[What they receive]",gives:"[What they provide]",weeks:"[1]"}}},
  data:(c) => ({head:"What the Proof of Concept covers.", sub: c.sample ? "{Nw} weeks on Unit 3. Read-only: nothing on site changes until your engineers approve it." : `{Nw} weeks on ${c.U}. Read-only: nothing on site changes until your engineers approve it.`,
    cols:["Workstream","What Ferry does","What you receive",`What ${c.S} provides`,"Weeks"],
    rows: c.sample ? [{name:"Read-in",does:"Connects read-only to the control system export, alarm historian and document store for Unit 3.",get:"A map of every source read, with gaps listed.",gives:"Export of control code, historian access, document store login.",weeks:"1"},
      {name:"Alarm baseline",does:"Ranks every alarm on Unit 3 by frequency, standing time and operator action taken.",get:"Baseline report agreed with the site.",gives:"Two hours with the alarm management lead.",weeks:"1 to {p:2}"},
      {name:"Root cause",does:"Traces the top 20 repeating alarms to the logic, tag or procedure that produces them.",get:"20 findings, each with its sources cited.",gives:"Review sessions with process and control engineers.",weeks:"{p:2} to {p:4}"},
      {name:"Fix proposals",does:"Drafts the change for the first {fw}, in your management of change format.",get:"{Fw} change proposals ready for review.",gives:"An engineer to review and approve.",weeks:"{p:4} to {p:5}"},
      {name:"Review and handover",does:"Measures the result against the baseline and presents it to the steering group.",get:"Results pack and a Deployment recommendation.",gives:"Steering group meeting in week {N}.",weeks:"{N}"}]
    : [{name:"Read-in",does:`Connects read-only to the sources for ${c.U}.`,get:"A map of every source read, with gaps listed.",gives:"[Exports and access, as agreed].",weeks:"1"},
      {name:"Baseline",does:"[What is measured before any change].",get:"Baseline report agreed with the site.",gives:"[Time with the lead engineer].",weeks:"1 to {p:2}"},
      {name:"Root cause",does:"[What Ferry traces, and how many].",get:"[Findings], each with its sources cited.",gives:"Review sessions with your engineers.",weeks:"{p:2} to {p:4}"},
      {name:"Fix proposals",does:"Drafts the first changes, in your management of change format.",get:"[Number] change proposals ready for review.",gives:"An engineer to review and approve.",weeks:"{p:4} to {p:5}"},
      {name:"Review and handover",does:"Measures the result against the baseline and presents it to the steering group.",get:"Results pack and a Deployment recommendation.",gives:"Steering group meeting in week {N}.",weeks:"{N}"}],
    fine:"Out of scope: changes to the control system itself, other units, and the maintenance system. Each can be added in Deployment."}),
  render(d){
    const gc = `grid-template-columns:${WC(2)}px ${WC(3)}px ${WC(3)}px ${WC(3)}px 1fr;gap:${G}px`;
    return rh() + body(d, `<div style="display:grid;${gc}" class="labS">${d.cols.map((t,i) => T("cols."+i, t, "", "color:var(--mu)" + (i===4?";text-align:right":""))).join("")}</div>`
      + LI("rows", d.rows, (r,i,k) => `<div style="display:grid;${gc};height:100%;align-items:start;padding-top:20px">${T(k+".name", r.name, "h4")}${T(k+".does", r.does, "sm")}${T(k+".get", r.get, "sm")}${T(k+".gives", r.gives, "sm", "color:var(--mu)")}${T(k+".weeks", r.weeks, "h4", "text-align:right")}</div>`, "stack", "flex:1;margin-top:10px")) + foot({fine:d.fine});
  }});

/* Timeline (Gantt) */
const WHO = {ferry:["Ferry","var(--sage)"], client:["Client","var(--ph)"], both:["Together","#2b2c30"]};
def({id:"plan", name:"Timeline", group:"The plan", variants:[{k:"gantt",name:"Week by week",g:"canvas"}],
  lists:{rows:{min:2,max:10,blank:{task:"[Task]",who:"ferry",from:0,to:1}}, marks:{min:0,max:4,blank:{week:3,label:"[Decision]"}}},
  data:(c) => ({head:"{Nw} weeks, week by week.", sub:`Bars show who is doing the work. Diamonds are the points where ${c.S} decides.`, weeks:6,
    rows:[{task:"Read-in",who:"ferry",from:0,to:1.1},{task:"Source access",who:"client",from:0,to:.5},{task:"Baseline",who:"ferry",from:.6,to:1.6},{task: c.sample?"Root cause, top 20":"Root cause",who:"ferry",from:1.6,to:4},{task:"Engineer reviews",who:"client",from:2.4,to:4.2},{task:"Fix proposals, first {fw}",who:"ferry",from:3.8,to:5},{task:"Approval through MoC",who:"client",from:4.7,to:5.7},{task:"Results and steering group",who:"both",from:5.3,to:6}],
    marks:[{week:2,label:"Baseline agreed"},{week:4,label:"Findings review"},{week:6,label:"Go / no-go"}],
    fine:"Weeks run from the day source access is granted. Review sessions are 90 minutes, on site or remote."}),
  render(d){
    const n = Math.max(1, +CTX.weeks||+d.weeks||6), L = 330, pct = w => Math.max(0, Math.min(100, w/n*100));
    const head = `<div style="display:flex" class="labS"><div style="width:${L}px"></div><div style="flex:1;display:grid;grid-template-columns:repeat(${n},1fr)">${Array.from({length:n},(_,i) => `<span style="color:var(--mu)">Week ${i+1}</span>`).join("")}</div></div>`;
    const rows = LI("rows", d.rows, (r,i,k) => `<div style="display:flex;align-items:center;height:100%"><div style="width:${L}px;padding-right:20px">${T(k+".task", r.task, "bm")}<div class="labS" style="margin-top:4px;color:var(--mu)">${esc((WHO[r.who]||WHO.ferry)[0] === "Client" ? CTX.client.short : (WHO[r.who]||WHO.ferry)[0])}</div></div><div style="flex:1;position:relative;height:30px"><div class="bar" data-bar="${k}" style="position:absolute;top:0;height:30px;border-radius:3px;left:${pct(+r.from||0)}%;width:${Math.max(1, pct(+r.to||0)-pct(+r.from||0))}%;background:${(WHO[r.who]||WHO.ferry)[1]}"></div></div></div>`, "stack", "flex:1;margin-top:18px");
    const marks = `<div style="display:flex;margin-top:14px"><div style="width:${L}px"></div><div style="flex:1;position:relative;height:56px">${(d.marks||[]).map((m,i) => `<div class="li mk" data-l="marks" data-i="${i}" data-mark="marks.${i}" style="position:absolute;left:${pct(+m.week||0)}%;top:0;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:12px;white-space:nowrap;${pct(+m.week)>=99?"transform:translateX(calc(-100% + 9px));align-items:flex-end":""}">${diamond()}${T("marks."+i+".label", m.label, "lab")}</div>`).join("")}</div></div>`;
    const key = `<div class="labS" style="display:flex;gap:30px;margin-top:22px;color:var(--mu)">${Object.entries(WHO).map(([k,[n,c]]) => `<span style="display:flex;align-items:center;gap:10px"><i style="width:26px;height:12px;border-radius:2px;background:${c}"></i>${esc(k==="client"?CTX.client.short:n)}</span>`).join("")}<span style="display:flex;align-items:center;gap:10px">${diamond(null,11)}Decision</span></div>`;
    return rh() + body(d, head + rows + marks + key) + foot({fine:d.fine});
  }});

/* Roadmap */
def({id:"roadmap", name:"Proof of Concept to Deployment", group:"The plan", variants:[{k:"stages",name:"Three stages",g:"canvas"}],
  data:(c) => ({head:"From one unit to the whole site.", sub:"Each stage ends in a decision. Nothing moves on without one.", months:12,
    stages:[{tag:`${c.U} · {N} weeks`, title:"Proof of Concept", text:"Proves it on one unit, against numbers your own team agrees.", list: c.sample ? "Top 20 alarms traced\n{Fw} fixes approved\nResult against the baseline" : "Top issues traced\n{Fw} fixes approved\nResult against the baseline", gate:"Go / no-go at week {N}", from:0, to:1.5},
      {tag:`Every unit at ${c.S}`, title:"Deployment, stage one", text:"Every unit on site read and improved, month by month.", list:"Every unit read\nFixes through your MoC\nMonthly results to the steering group\nSite team trained on the workflow", gate:"Review at month 6", from:1.5, to:6},
      {tag:"[Other sites]", title:"Deployment, stage two", text:"The same workflow at your other sites, run by your team.", list:"Second site read-in\nFindings shared across sites\nYour team runs the workflow\nAnnual results review", gate:"Annual review", from:6, to:12}],
    fine:"Stage two dates depend on the stage one review."}),
  render(d){
    const n = +d.months||12, pct = m => Math.max(0, Math.min(100, m/n*100));
    const scale = `<div class="labS" style="display:grid;grid-template-columns:repeat(${n},1fr);color:var(--mu)">${Array.from({length:n},(_,i) => `<span>M${i+1}</span>`).join("")}</div>
      <div style="position:relative;height:22px;margin-top:12px">${d.stages.map((s,i) => `<i style="position:absolute;top:0;height:22px;border-radius:3px;left:calc(${pct(i===1?(+CTX.weeks||6)/4:+s.from)}% + ${i?3:0}px);width:calc(${pct(i===0?(+CTX.weeks||6)/4:+s.to)-pct(i===1?(+CTX.weeks||6)/4:+s.from)}% - ${i?3:0}px);background:${i===0?"var(--sage)":"var(--ph)"}"></i>`).join("")}</div>`;
    return rh() + body(d, scale + LI("stages", d.stages, (s,i,k) => `<div class="card${i===0?" sage":""}" style="height:100%;padding:32px;display:flex;flex-direction:column">${T(k+".tag", s.tag, "labS", "color:var(--mu)")}${T(k+".title", s.title, "h3", "margin-top:12px")}${T(k+".text", s.text, "sm", "margin-top:12px;color:var(--mu)")}${spacer}${lines(k+".list", s.list, "sm", "margin-top:20px")}<div class="lab" style="display:flex;align-items:center;gap:12px;margin-top:22px">${diamond()}${T(k+".gate", s.gate, "")}</div></div>`, "row3", "flex:1;margin-top:30px"), {gap:40}) + foot({fine:d.fine});
  }});

/* Success measures */
def({id:"success", name:"Success measures", group:"The terms", variants:[{k:"tiles",name:"Tiles and table",g:"canvas"}],
  lists:{kpis:{min:2,max:5,blank:{name:"[Measure]",base:"[Today]",target:"[Target]",unit:"[unit]",line:"[What it shows]",how:"[How it is measured]",owner:"[Owner]"}}},
  data:(c) => ({head:"How we will know it worked.", sub:"Measures agreed before the work starts and read from your own systems.", cols:["Measure","Baseline","Target, week {N}","How it is measured","Owner"],
    kpis: c.sample ? [{name:"Nuisance alarms a shift",base:"400",target:"200",unit:"alarms a shift",line:"Half the nuisance alarms gone from Unit 3.",how:"Alarm historian, average over the last two weeks against the baseline weeks.",owner:"Alarm management lead"},
      {name:"Time to root cause",base:"72",target:"4",unit:"hours per investigation",line:"Time from alarm to traced cause.",how:"Logged time from an alarm raised for investigation to a cause agreed by an engineer.",owner:"Process engineering"},
      {name:"Root causes found",base:"0",target:"20",unit:"root causes found",line:"Repeating alarms traced, with evidence.",how:"Findings accepted by the site’s control engineers as correct.",owner:"Control engineering"},
      {name:"Fixes approved",base:"0",target:"5",unit:"fixes approved",line:"Changes through your management of change.",how:"Change proposals approved through Northgate’s management of change.",owner:"Site engineering manager"}]
    : [1,2,3].map(() => ({name:"[Measure]",base:"[Today]",target:"[Target]",unit:"[unit]",line:"[What it shows]",how:"[How it is measured]",owner:"[Owner]"})),
    fine:"Baseline taken in weeks 1 and 2 and agreed in writing before the targets apply."}),
  render(d){
    const gc = `grid-template-columns:${WC(3)}px ${WC(1)+40}px ${WC(2)-40}px ${WC(4)}px 1fr;gap:${G}px`;
    const tiles = LI("kpis", d.kpis.slice(0,3), (p,i,k) => `<div class="card" style="padding:30px 32px;height:100%"><div style="display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 18px">${T(k+".base", p.base, "figS", "color:var(--mu)")}<span class="h3" style="color:var(--mu)">→</span>${T(k+".target", p.target, "figS")}</div>${T(k+".unit", p.unit, "labS", "margin-top:12px;color:var(--mark)")}${T(k+".line", p.line, "sm", "margin-top:14px")}</div>`, "row3", "");
    const table = `<div style="display:grid;${gc};margin-top:40px" class="labS">${d.cols.map((t,i) => T("cols."+i, t, "", "color:var(--mu)")).join("")}</div>` + LI("kpis", d.kpis, (p,i,k) => `<div style="display:grid;${gc};height:100%;padding-top:16px;align-items:start">${T(k+".name", p.name, "bm")}${T(k+".base", p.base, "h4", "color:var(--mu)")}${T(k+".target", p.target, "h4")}${T(k+".how", p.how, "sm", "color:var(--mu)")}${T(k+".owner", p.owner, "sm")}</div>`, "stack", "flex:1;margin-top:8px");
    return rh() + body(d, tiles + table) + foot({fine:d.fine});
  }});

/* Commercials */
def({id:"fees", name:"Commercials", group:"The terms", variants:[{k:"table",name:"Fees and payment",g:"canvas"}],
  lists:{rows:{min:1,max:5,blank:{item:"[Item]",scope:"[What it covers]",fee:"[£0]"}}, pay:{min:1,max:4,blank:{when:"[When]",amount:"[£0]"}}},
  data:(c) => ({head:"What it costs.", sub:"A fixed fee for the Proof of Concept. Deployment is priced only once the result is in.", cols:["Item","Scope","Fee"],
    rows:[{item:"Proof of Concept",scope:`{Nw} weeks on ${c.U}, as set out on the scope page. Two site visits and all review sessions included.`,fee: c.sample?"£48,000":"[£ fee]"},
      {item:"Deployment, stage one",scope:`Every unit at ${c.S} for twelve months, with monthly results to the steering group.`,fee: c.sample?"£180,000 a year":"[£ a year]"},
      {item:"Additional site",scope:"Each further site: read-in and twelve months of use.",fee: c.sample?"£60,000 a year":"[£ a year]"}],
    pay:[{when:"On signature",amount: c.sample?"£24,000":"[£]"},{when:"On the week {N} results",amount: c.sample?"£24,000":"[£]"},{when:"Deployment",amount:"Annually in advance"}],
    notes:[`Prices exclude VAT and are valid for 60 days from the date on the cover.\nTravel for the two site visits is included. Further visits are charged at cost.`, `If the Proof of Concept misses its week {N} targets, ${c.S} may end the engagement with no further fee.\nDeployment fees are fixed for the first twelve months.`, `${c.S}’s data stays on ${c.S}’s systems and is deleted from Ferry’s working copies within 30 days of the end.\nFull terms in the master services agreement, [reference].`]}),
  render(d){
    const gc = `grid-template-columns:${WC(2)}px ${WC(3)}px 1fr;gap:${G}px`;
    const table = `<div style="width:${WC(8)}px;display:flex;flex-direction:column"><div style="display:grid;${gc}" class="labS">${d.cols.map((t,i) => T("cols."+i, t, "", "color:var(--mu)"+(i===2?";text-align:right":""))).join("")}</div>`
      + LI("rows", d.rows, (r,i,k) => `<div style="display:grid;${gc};height:100%;padding-top:18px;align-items:start">${T(k+".item", r.item, "bm")}${T(k+".scope", r.scope, "sm", "color:var(--mu)")}${T(k+".fee", r.fee, "h3", "text-align:right")}</div>`, "stack", "flex:1;margin-top:8px") + `</div>`;
    const pay = `<div class="card sage" style="flex:1;padding:34px;display:flex;flex-direction:column"><div class="labS" style="color:var(--osm)">Payment</div>${spacer}` + LI("pay", d.pay, (p,i,k) => `${T(k+".when", p.when, "labS", "color:var(--osm)")}${T(k+".amount", p.amount, "h3", "margin-top:6px")}`, "stack", "gap:22px") + `</div>`;
    const notes = `<div class="row3" style="margin-top:34px">${d.notes.map((t,i) => lines("notes."+i, t, "xs", "color:var(--mu)")).join("")}</div>`;
    return rh() + body(d, `<div style="flex:1;display:flex;gap:${G}px;min-height:0">${table}${pay}</div>` + notes) + foot();
  }});

/* Data and access */
def({id:"data", name:"Data and access", group:"The terms", variants:[{k:"table",name:"Sources and handling",g:"canvas"}],
  lists:{rows:{min:2,max:9,blank:{source:"[Source]",format:"[Format]",owner:"[Owner]",when:"Week 1"}}, handling:{min:2,max:5,blank:{title:"[Point]",text:"[One line]"}}},
  data:(c) => ({head:`What we need from ${c.S}, and how it is handled.`, cols:["Source","Format","Owner","By"],
    rows: c.sample ? [{source:"Control system code, Unit 3",format:"Export",owner:"Control engineering",when:"Week 1"},{source:"Alarm and event history, 24 months",format:"Historian access",owner:"Alarm management lead",when:"Week 1"},{source:"Tag history, 12 months",format:"Historian access",owner:"Control engineering",when:"Week 1"},{source:"Operating procedures",format:"Document store",owner:"Process engineering",when:"Week 1"},{source:"P&IDs and drawings",format:"Document store",owner:"Engineering records",when:"Week 1"},{source:"Last two incident reviews",format:"PDF",owner:"HSE manager",when:"Week 2"},{source:"Management of change template",format:"Word",owner:"Site engineering manager",when:"Week 3"}]
      : [{source:`Control system code, ${c.U}`,format:"Export",owner:"[Owner]",when:"Week 1"},{source:"Alarm and event history",format:"Historian access",owner:"[Owner]",when:"Week 1"},{source:"Operating procedures",format:"Document store",owner:"[Owner]",when:"Week 1"},{source:"P&IDs and drawings",format:"Document store",owner:"[Owner]",when:"Week 1"},{source:"Management of change template",format:"Word",owner:"[Owner]",when:"Week 3"}],
    handTitle:"How your data is handled",
    handling:[{title:"Read-only",text:"Ferry reads. It never writes to the control system."},{title:"Where it runs",text:`[On ${c.S}’s premises, or in ${c.S}’s cloud tenancy.]`},{title:"Who sees it",text:"Named Ferry engineers on this engagement only."},{title:"Afterwards",text:"Working copies deleted within 30 days of the end."},{title:"Assurance",text:"[Certifications and security pack, on request.]"}]}),
  render(d){
    const gc = `grid-template-columns:${WC(3)}px ${WC(2)}px ${WC(2)}px 1fr;gap:${G}px`;
    const table = `<div style="width:${WC(8)}px;display:flex;flex-direction:column"><div style="display:grid;${gc}" class="labS">${d.cols.map((t,i) => T("cols."+i, t, "", "color:var(--mu)")).join("")}</div>`
      + LI("rows", d.rows, (r,i,k) => `<div style="display:grid;${gc};height:100%;align-items:center">${T(k+".source", r.source, "bm")}${T(k+".format", r.format, "sm", "color:var(--mu)")}${T(k+".owner", r.owner, "sm", "color:var(--mu)")}${T(k+".when", r.when, "sm")}</div>`, "stack", "flex:1;margin-top:8px") + `</div>`;
    const hand = `<div class="card inkc" style="flex:1;padding:34px;display:flex;flex-direction:column">${T("handTitle", d.handTitle, "labS", "color:var(--oim)")}` + LI("handling", d.handling, (h,i,k) => `${T(k+".title", h.title, "h4")}${T(k+".text", h.text, "sm", "margin-top:6px;color:var(--oim)")}`, "stack", "flex:1;justify-content:space-around;margin-top:16px") + `</div>`;
    return rh() + body(d, `<div style="flex:1;display:flex;gap:${G}px;min-height:0">${table}${hand}</div>`) + foot({fine:d.fine});
  }});

/* Proof in numbers */
const PROOF = () => ({head:"One reactor, one afternoon.", sub:"Ardleigh Speciality Chemicals, Teesside. [Confirm the case before use.]", photo:{id:"deck/photo-machine-shop", x:50, y:40},
  items:[{num:"900",unit:"alarms a shift",text:"Raised on Reactor 3. Operators had learned to acknowledge the condition without ever reading it.",img:{id:"deck/obj-gauge"}},
    {num:"11",unit:"days investigated",text:"Spent across two attempts. Both closed without a finding when the work outgrew the time available.",img:{id:"deck/obj-ledger"}},
    {num:"40",unit:"minutes to root cause",text:"Ferry read the control system code, the alarm history and the standard operating procedures together.",img:{id:"deck/obj-bell"}}]});
def({id:"proof", name:"Proof in numbers", group:"Proof", variants:[{k:"sage",name:"Numbers on sage",g:"sage"},{k:"photo",name:"Cards on a photograph",g:"ink"}],
  data:() => PROOF(),
  render(d, v){
    if(v === "photo") return IM("photo", d.photo, `left:0;top:0;width:${W}px;height:${H}px`) + `<div class="a" style="left:0;top:0;width:${W}px;height:420px;background:linear-gradient(rgba(43,44,48,.6),rgba(43,44,48,0));pointer-events:none"></div>` + rh(true, true)
      + `<div class="a" style="left:${M}px;top:96px;width:${WC(8)}px">${T("head", d.head, "h1", "color:#fcfcf4")}${T("sub", d.sub, "lead", "margin-top:12px;color:#fcfcf4")}</div>`
      + LI("items", d.items, (p,i,k) => `<div class="card cream" style="position:relative;height:100%;padding:170px 32px 32px">${IM(k+".img", p.img, "position:absolute;left:50%;top:-110px;width:250px;height:250px;transform:translateX(-50%);background:none", {fit:"contain"})}<div style="display:flex;align-items:baseline;gap:14px">${T(k+".num", p.num, "figS")}${T(k+".unit", p.unit, "h4", "flex:1")}</div>${T(k+".text", p.text, "sm", "margin-top:12px;color:var(--mu)")}</div>`, "a row3", `left:${M}px;top:590px;width:${W-2*M}px;height:400px;overflow:visible`)
      + `<div class="a logo" style="right:${M}px;top:46px;width:127px;color:#fcfcf4">${window.DK_LOGO||""}</div>`;
    return rh() + body(d, LI("items", d.items, (p,i,k) => `<div class="card" style="height:100%;padding:36px 34px;display:flex;flex-direction:column">${T(k+".num", p.num, "fig")}${T(k+".unit", p.unit, "lab", "margin-top:16px;color:var(--mark)")}${spacer}${T(k+".text", p.text, "body")}</div>`, "row3", "height:100%")) + foot();
  }});

/* Case study */
def({id:"case", name:"Case study", group:"Proof", variants:[{k:"opener",name:"Opener",g:"sage"},{k:"read",name:"The long read",g:"paper"},{k:"quote",name:"Quote on ink",g:"ink"}],
  data:() => ({title:"The alarm nobody could switch off.", client:"Ardleigh Speciality Chemicals · Teesside", summary:"For four years, Reactor 3 raised a high-pressure alarm that never once matched a high pressure. Every engineer on site knew it was false. None of them could prove it.",
    p1:"Ardleigh runs a continuous speciality line on Teesside: eleven reactors and two control systems, layered over three decades of modification. Reactor 3 raised the same alarm about nine hundred times a shift, and operators had learned to acknowledge it without reading it.",
    p2:"Tracing it meant reading interlock code against a P&ID that no longer matched the plant. Two engineers tried. Both stopped when the work outgrew the time they had. Ferry read the code, the alarm history and the procedures together, and found an interlock pointing at a transmitter decommissioned in 2019.",
    p3:"The fix took an afternoon. The finding took four years, because the judgement it needed sat with people who also had a plant to run.",
    quote:"“We knew it was wrong. Knowing it was wrong was never the problem. Proving it, in a way the safety case would accept, was the problem.”", quoteBy:"Site Process Engineering Lead, Ardleigh",
    value:"40 minutes", valueLine:"Time to root cause. The two earlier attempts ran to eleven days and closed without a finding.",
    art:{id:"deck/case-machine"}, photo:{id:"deck/photo-gantry", x:50, y:30}, photo2:{id:"deck/photo-control-room", x:50, y:40}, icon:{id:"deck/obj-gauge"}}),
  num:false,
  render(d, v){
    if(v === "read") return IM("photo", d.photo, `left:${W/2}px;top:0;width:${W/2}px;height:${H}px`) + `<div class="a labS" style="left:${M}px;top:46px;color:var(--mark)">${T("client", d.client, "")}</div>`
      + `<div class="a col" style="left:${M}px;top:110px;width:${W/2-2*M}px;height:${CB-110}px;justify-content:space-between">${T("p1", d.p1, "body", "font-size:22px")}${T("p2", d.p2, "body", "font-size:22px")}<div>${T("quote", d.quote, "h3", "color:var(--mark)")}${T("quoteBy", d.quoteBy, "labS", "margin-top:12px;color:var(--mark)")}</div>${T("p3", d.p3, "body", "font-size:22px")}</div>`
      + `<div class="a card" style="left:${W/2+40}px;bottom:44px;width:${W/2-80}px;padding:28px 30px 28px 170px;overflow:visible">${IM("icon", d.icon, "position:absolute;left:24px;bottom:24px;width:120px;height:150px;background:none", {fit:"contain"})}${T("value", d.value, "h2")}${T("valueLine", d.valueLine, "sm", "margin-top:8px;color:var(--mu)")}</div>` + foot({num:false});
    if(v === "quote") return IM("photo2", d.photo2, `left:${W*.38}px;top:0;width:${W*.62}px;height:${H}px`) + `<div class="a" style="left:${W*.38}px;top:0;width:420px;height:${H}px;background:linear-gradient(90deg,#2b2c30,rgba(43,44,48,0));pointer-events:none"></div>`
      + `<div class="a labS" style="left:${M}px;top:46px;color:var(--oim)">${T("client", d.client, "")}</div><div class="a col" style="left:${M}px;top:96px;width:${WC(6)}px;height:${CB-96}px;justify-content:center">${T("quote", d.quote, "h1")}${T("quoteBy", d.quoteBy, "lab", "margin-top:30px;color:var(--oim)")}</div>` + foot({light:true, num:false});
    return IM("art", d.art, `left:660px;top:-60px;width:1000px;height:900px`, {fit:"contain"}) + `<div class="a logo" style="left:${M}px;top:56px;width:150px">${window.DK_LOGO||""}</div>`
      + `<div class="a" style="left:${M}px;bottom:66px;width:${WC(5)}px">${T("title", d.title, "h0")}${T("summary", d.summary, "body", "margin-top:24px")}${T("client", d.client, "labS", "margin-top:26px;color:var(--osm)")}</div>`;
  }});

/* Team and governance */
def({id:"team", name:"Team and governance", group:"The close", variants:[{k:"portraits",name:"Portraits and meetings",g:"canvas"}],
  lists:{people:{min:1,max:4,blank:{name:"[Name]",role:"[Role]",what:"[What they do on this engagement]",photo:null}}, meetings:{min:1,max:4,blank:{name:"[Meeting]",when:"[When]",who:"[Who]",purpose:"[What it decides]"}}},
  data:(c) => ({head:"Who you would work with, and how.", cols:["Meeting","When","Who","Purpose"],
    people:[{name:"[Name]",role:"Engagement lead",what:"Owns the plan and the steering group.",photo:c.sample?{id:"deck/team-1",y:30}:null},{name:"[Name]",role:"Forward Deployed Engineer",what:"On site in weeks 1 and {N}. Leads the read-in.",photo:c.sample?{id:"deck/team-2",y:30}:null},{name:"[Name]",role:"Applied AI Scientist",what:"Runs the root cause work.",photo:c.sample?{id:"deck/team-3",y:25}:null},{name:"[Name]",role:"Control Systems Engineer",what:"Reviews every finding before it reaches you.",photo:c.sample?{id:"deck/team-4",y:30}:null}],
    meetings:[{name:"Working session",when:"Twice a week",who:"Ferry team, process and control engineers",purpose:"Review findings as they land"},{name:"Weekly update",when:"Fridays, 30 minutes",who:"Engagement lead, site engineering manager",purpose:"Progress, risks, decisions"},{name:"Steering group",when:"Weeks {p:3} and {N}",who:"Site director, operations manager, Ferry",purpose:"Go / no-go on Deployment"}],
    escTitle:"If something blocks the work", escText:"The engagement lead raises it the same day. Anything not settled in 48 hours goes to the steering group."}),
  render(d){
    const gc = `grid-template-columns:${WC(2)}px ${WC(2)}px ${WC(2)}px 1fr;gap:${G}px`;
    const people = LI("people", d.people, (p,i,k) => `<div class="card" style="height:100%;display:flex;flex-direction:column;overflow:hidden">${IM(k+".photo", p.photo, "position:relative;flex:1;min-height:0;border-radius:4px 4px 0 0")}<div style="padding:22px 24px 24px;flex:none;height:178px">${T(k+".name", p.name, "h4")}${T(k+".role", p.role, "labS", "margin-top:6px;color:var(--mark)")}${T(k+".what", p.what, "sm", "margin-top:10px;color:var(--mu)")}</div></div>`, "rowN", `flex:1.25;min-height:0;grid-template-columns:repeat(${d.people.length},1fr)`);
    const meet = `<div style="flex:1;display:flex;gap:${G}px;margin-top:34px;min-height:0"><div style="width:${WC(8)}px;display:flex;flex-direction:column"><div style="display:grid;${gc}" class="labS">${d.cols.map((t,i) => T("cols."+i, t, "", "color:var(--mu)")).join("")}</div>`
      + LI("meetings", d.meetings, (m,i,k) => `<div style="display:grid;${gc};height:100%;align-items:center">${T(k+".name", m.name, "bm")}${T(k+".when", m.when, "sm", "color:var(--mu)")}${T(k+".who", m.who, "sm", "color:var(--mu)")}${T(k+".purpose", m.purpose, "sm")}</div>`, "stack", "flex:1;margin-top:6px")
      + `</div><div class="card sage" style="flex:1;padding:30px">${T("escTitle", d.escTitle, "h4")}${T("escText", d.escText, "sm", "margin-top:12px")}</div></div>`;
    return rh() + body(d, people + meet) + foot();
  }});

/* Assumptions and terms */
def({id:"terms", name:"Assumptions and terms", group:"The close", variants:[{k:"columns",name:"Four columns",g:"canvas"}],
  data:(c) => ({head:"Assumptions and terms.", sub:"What this proposal takes as given. Full terms are in the master services agreement.",
    groups:[{title:"Scope", items:[`The Proof of Concept covers ${c.U} only. Other units are added in Deployment.`,"Ferry reads; it does not write to any control or safety system at any stage.",`Fixes are proposed by Ferry and approved and made by ${c.S}’s engineers.`]},
      {title:"Access", items:[`${c.S} grants read access to the sources on the data page by the end of week 1. The timeline moves with any delay.`,`Ferry engineers follow ${c.S}’s site induction and permit rules on every visit.`,"Review sessions are booked in week 1 for all {nw} weeks."]},
      {title:"Data", items:[`${c.S}’s data stays on ${c.S}’s systems. Ferry keeps working copies only for the engagement.`,"Working copies are deleted within 30 days of the end, with written confirmation.",`Findings and change proposals belong to ${c.S}.`]},
      {title:"Commercial", items:["Prices exclude VAT and are valid for 60 days from the date on the cover.","Invoices are payable within 30 days.","Either party may end the Proof of Concept with two weeks’ notice. Fees are due for work done.","Full terms in the master services agreement, [reference]."]}]}),
  render(d){ let n = 0;
    return rh() + body(d, `<div class="row4" style="height:100%">${d.groups.map((g,gi) => `<div style="display:flex;flex-direction:column">${T(`groups.${gi}.title`, g.title, "h3")}` + LI(`groups.${gi}.items`, g.items, (t,i,k) => `<div style="display:flex;gap:14px"><span class="num" style="width:22px;flex:none;padding-top:3px;color:var(--ann)">${++n}</span>${T(k, t, "sm")}</div>`, "stack", "flex:1;margin-top:26px;justify-content:space-between;max-height:640px") + `</div>`).join("")}</div>`) + foot();
  }, lists:{"groups.*.items":{min:1,max:6,blank:"[Term, in one sentence.]"}}});

/* Next steps */
def({id:"next", name:"Next steps", group:"The close", variants:[{k:"close",name:"Closing",g:"sage"}],
  lists:{steps:{min:1,max:4,blank:{text:"[Step]",when:"[By date]"}}},
  data:(c) => ({head:"Next steps.", art:{id:"deck/cover-depot"},
    steps: c.sample ? [{text:"Share the Unit 3 alarm log and control code export.",when:"By 9 January"},{text:"Agree the success measures with your team.",when:"By 16 January"},{text:"Start the Proof of Concept.",when:"Week of 19 January"}]
      : [{text:"[First thing the client does]",when:"[By date]"},{text:"Agree the success measures with your team.",when:"[By date]"},{text:"Start the Proof of Concept.",when:"[Week of]"}]}),
  num:false,
  render(d){
    return IM("art", d.art, `left:700px;top:40px;width:1100px;height:632px`, {fit:"contain"}) + `<div class="a logo" style="left:${M}px;top:56px;width:150px">${window.DK_LOGO||""}</div>`
      + `<div class="a" style="left:${M}px;bottom:66px;width:${WC(8)}px">${T("head", d.head, "h0")}` + LI("steps", d.steps, (s,i,k) => `<div style="display:flex;gap:20px;align-items:baseline"><span class="num" style="width:22px;color:var(--osm)">${i+1}</span>${T(k+".text", s.text, "h4", "flex:1")}${T(k+".when", s.when, "labS", "width:220px;text-align:right;color:var(--osm)")}</div>`, "stack", "gap:30px;margin-top:44px;width:"+WC(7)+"px") + `</div>`
      + `<div class="a card" style="left:${X(8)}px;bottom:66px;width:${WC(4)}px;padding:34px">${C("rep", CTX.rep.name, "h3")}${C("rep", CTX.rep.role, "sm", "margin-top:4px;color:var(--mu)")}${C("rep", CTX.rep.email, "bm", "margin-top:24px")}${C("rep", "deployferry.io", "bm", "margin-top:6px")}</div>`;
  }});

/* One-pager: A4 portrait, 1080 x 1528. Content from Ferry's EMS 2026 one-page brochure, set to the brand rules:
   an ink band for the promise, stone for Mainframe and the proof, sage to close. No eyebrows except Data, Workflows and Agents. */
const PW = 1080, PH = 1528;
def({id:"onepager", name:"One-pager", group:"Open", size:"portrait", variants:[{k:"brochure",name:"Brochure",g:"canvas"}],
  lists:{inputs:{min:1,max:4,blank:{t:"[Source]"}}, outputs:{min:1,max:6,blank:{t:"[Team]"}}, cases:{min:2,max:3,blank:{label:"[Customer]",title:"[What changed, in a few words.]",text:"[Two sentences: the operation, what Ferry does there, and the result.]",img:null}}},
  data:(c) => ({
    context:"Applied AI for industrial operations",
    title:"We are building the future of autonomous operations.",
    sub:"Ferry brings frontier intelligence into the physical world, expanding what industrial teams can understand, decide and achieve.",
    hero:{id:"deck/ems-hero"},
    mfHead:"Mainframe brings data, workflows and AI together in one platform.",
    cols:[{label:"Data",title:"Your data becomes understanding.",text:"Integrate disparate data sources into one unified contextual layer.",img:{id:"icons/bar-blocks"}},
      {label:"Workflows",title:"Your workflows become capability.",text:"Bring frontier intelligence into the flow of work, built for your processes.",img:{id:"icons/magnifier"}},
      {label:"Agents",title:"Your intelligence becomes advantage.",text:"Cross-department agents work from the frontline to the planning office, optimising decisions in real time.",img:{id:"icons/monitor-trend"}}],
    flowHead:"Intelligence that works alongside your teams.",
    inputs:[{t:"Control systems"},{t:"Historian"},{t:"Business systems"}], core:"Mainframe OS", coreImg:{id:"deck/ems-mf"},
    outputs:[{t:"Process engineering"},{t:"Frontline teams"},{t:"Maintenance and reliability"},{t:"Continuous improvement"},{t:"Production planning"}],
    casesHead:"Where Ferry already runs.",
    cases:[{label:"Global agrifeed",title:"Level operations across 20+ mills.",text:"Demand forecasting levels production across 20+ North American mills, all based on biometric feeding data from 20M+ chickens.",img:{id:"deck/ems-chicken"}},
      {label:"Top 3 global CPG",title:"Sharper changeovers and troubleshooting.",text:"Ferry optimises changeovers and guides frontline troubleshooting across hundreds of toothpaste SKUs, with 135+ unique set point changes.",img:{id:"deck/ems-conveyor"}},
      {label:"Largest private bottler",title:"A global command centre.",text:"The largest private bottler runs Ferry as a frontline co-pilot, finding faults in real time and improving its response to raise OEE.",img:{id:"deck/ems-bottles"}}],
    closeHead:"Let’s talk about your process.", site:"deployferry.io"}),
  num:false,
  render(d){
    const m = 66, cw = PW - 2*m, band = 440;
    const chip = (k, t) => `<div class="t labS" data-k="${k}" style="padding:7px 11px;border-radius:4px;background:#ece9e4;white-space:nowrap">${esc(tok(t))}</div>`;
    const arrow = `<svg width="30" height="14" viewBox="0 0 30 14" style="flex:none;color:#615e5e" aria-hidden="true"><path d="M1 7h26M21 1l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`;
    const flow = `<div class="card" style="background:#ffffff;padding:20px 24px 22px">${T("flowHead", d.flowHead, "", "font:500 20px/1.2 FT,serif")}<div style="margin-top:14px">${flowHTML({ins:"inputs", outs:"outputs", img:"coreImg", core:"core"}, {inputs:d.inputs, outputs:d.outputs, img:d.coreImg, core:d.core}, 1, false)}</div></div>`;
    const cols = LI("cols", d.cols, (p,i,k) => `${IM(k+".img", p.img, "position:relative;width:80px;height:64px;background:none", {fit:"contain"})}${T(k+".label", p.label, "labS", "margin-top:14px;color:var(--mark)")}${T(k+".title", p.title, "h4", "margin-top:6px")}${T(k+".text", p.text, "xs", "margin-top:8px;color:var(--mu);font-size:16px")}`, "rowN", "grid-template-columns:repeat(3,1fr);gap:36px");
    const cases = LI("cases", d.cases, (p,i,k) => `${IM(k+".img", p.img, "position:relative;width:84px;height:72px;background:none", {fit:"contain"})}${T(k+".label", p.label, "labS", "margin-top:12px;color:var(--mark)")}${T(k+".title", p.title, "", "margin-top:6px;font:500 20px/1.2 FT,serif")}${T(k+".text", p.text, "xs", "margin-top:8px;color:var(--mu);font-size:16px")}`, "rowN", `grid-template-columns:repeat(${d.cases.length},1fr);gap:30px`);
    return `<div class="a" style="left:0;top:0;width:${PW}px;height:${band}px;background:#2b2c30"></div>`
      + `<div class="a" style="left:${m}px;top:36px">${lockup(1, true)}</div>`
      + `<div class="a" style="left:${m}px;top:150px;width:640px">${T("title", d.title, "h1", "color:#fcfcf4;font-size:52px;line-height:1.06")}${T("sub", d.sub, "body", "margin-top:20px;color:#d0cac4;font-size:19px")}</div>`
      + IM("hero", d.hero, `right:${m}px;top:132px;width:250px;height:280px;background:none`, {fit:"contain"})
      + `<div class="a col" style="left:${m}px;top:${band + 40}px;width:${cw}px;height:${PH - 118 - band - 40 - 26}px;justify-content:space-between">
          <div>${T("mfHead", d.mfHead, "", "max-width:"+Math.round(cw*2/3)+"px;font:500 28px/1.18 FT,serif")}<div style="margin-top:20px">${cols}</div></div>
          ${flow}
          <div>${T("casesHead", d.casesHead, "h3")}<div style="margin-top:20px">${cases}</div></div>
        </div>`
      + `<div class="a" style="left:0;top:${PH-118}px;width:${PW}px;height:118px;background:#a9b9a2"></div>`
      + `<div class="a" style="left:${m}px;top:${PH-94}px;width:${cw - 260}px">${T("closeHead", d.closeHead, "h3")}<div class="sm" style="margin-top:6px;color:#41503a">${C("rep", `${CTX.rep.name}, ${CTX.rep.role.replace(/, Ferry$/, "")} · ${CTX.rep.email}`, "")}</div></div>`
      + `<div class="a" style="right:${m}px;top:${PH-62}px;text-align:right">${T("site", d.site, "lab", "color:#2b2c30")}</div>`;
  }});

/* ---------- collaterals ---------- */
/* ---------- build your own: the same model as the post builder ----------
   A page is rows. Each row splits into columns, each column holds a stack of blocks.
   Rows can sit on a colour band (ink, sage, stone, paper); rows next to each other on the same band share it.
   Every size comes from the type scale below, so whatever people build stays on brand. */
const FREE_DIM = {portrait:{w:1080, h:1528, pad:66, k:1}, landscape:{w:1528, h:1080, pad:66, k:1.25}};
const FCOLS = {"1":"1fr","2":"1fr 1fr","3":"1fr 1fr 1fr","4":"1fr 1fr 1fr 1fr","1-2":"1fr 2fr","2-1":"2fr 1fr"};
const FNCOL = {"1":1,"2":2,"3":3,"4":4,"1-2":2,"2-1":2};
const FBLOCKS = {
  title:  {name:"Heading", sizes:{S:22,M:28,L:34,XL:44,XXL:56}, def:"L", hint:"A statement, ending with a full stop"},
  text:   {name:"Text", sizes:{S:15,M:17,L:19,XL:22}, def:"M", hint:"A sentence or two"},
  label:  {name:"Label", sizes:{S:13,M:15}, def:"S", hint:"Small capitals, for a tag or a name"},
  image:  {name:"Photo", sizes:{S:200,M:320,L:460}, def:"M", hint:"From the library or your uploads"},
  object: {name:"Drawing or icon", sizes:{S:64,M:120,L:220,XL:320}, def:"M", hint:"A Ferry drawing"},
  stat:   {name:"Number", sizes:{M:56,L:88}, def:"M", hint:"A big figure and what it counts"},
  quote:  {name:"Quote", sizes:{M:24,L:32}, def:"M", hint:"In someone’s own words"},
  tags:   {name:"Tags", hint:"Short names in small capitals"},
  flow:   {name:"Diagram", hint:"What goes in, Mainframe, who it helps"},
  logos:  {name:"Logos", hint:"Ferry, and who it is prepared for"},
  contact:{name:"Contact", hint:"Your name, role and email"}
};
const FADD = ["title","text","label","image","object","stat","quote","tags","flow","logos","contact"];
const FNEW = {
  title:()=>({t:"title", text:"[A statement that says the point.]", size:"L"}),
  text:()=>({t:"text", text:"[A sentence or two that says more.]", size:"M"}),
  label:()=>({t:"label", text:"[Label]", size:"S"}),
  image:()=>({t:"image", img:null, size:"M"}),
  object:()=>({t:"object", img:null, size:"M"}),
  stat:()=>({t:"stat", num:"[0]", text:"[What it counts]", size:"M"}),
  quote:()=>({t:"quote", text:"“[What they said, in their words.]”", name:"[Name, role, company]", size:"M"}),
  tags:()=>({t:"tags", tags:[{t:"[Tag]"},{t:"[Tag]"}]}),
  flow:()=>({t:"flow", inputs:[{t:"Control systems"},{t:"Historian"},{t:"Business systems"}], core:"Mainframe OS", img:{id:"deck/ems-mf"}, outputs:[{t:"Process engineering"},{t:"Frontline teams"},{t:"Maintenance and reliability"}]}),
  logos:()=>({t:"logos"}),
  contact:()=>({t:"contact", site:"deployferry.io"})
};
const BANDS = [["none","Page"],["ink","Ink"],["stone","Stone"],["paper","Paper"],["sage","Sage"]];
/* the Mainframe diagram: what goes in on the left, Mainframe OS in the middle, the teams it helps on the right (after the deployferry.io diagram, in light).
   K names where each part is kept in the page data, so the builder block and the older fixed one-pager share it */
function flowHTML(K, it, k, dark){
    // inputs on the left, Mainframe OS in the middle, the teams it helps on the right, joined by thin connectors (after the deployferry.io diagram, in light)
    const ins = it.inputs || [], outs = it.outputs || [];
    const many = Math.max(ins.length, outs.length) > 3, H = (many ? 30 : 40)*k, G = (many ? 5 : 6)*k, BW = 56*k, CW = 168*k, side = n => n ? n*H + (n-1)*G : 0, ic = (many ? 22 : 30)*k;
    const TT = Math.max(side(ins.length), side(outs.length), 116*k), CH = Math.min(TT, 150*k);
    const line = dark ? "rgba(252,252,244,.32)" : "#b3aaa3", mark = "#91a389", ink = dark ? "#fcfcf4" : "#2b2c30";
    const cardBg = dark ? "rgba(252,252,244,.06)" : "#f7f6f1", cardLine = dark ? "rgba(252,252,244,.18)" : "#d0cac4";
    const DEF_IN = ["icons/gauge", "icons/server-stack", "icons/binder", "icons/lock"], DEF_OUT = ["icons/document", "icons/hard-hat", "icons/governor", "icons/bar-blocks", "icons/monitor-trend", "icons/alarm"];
    const card = (list, x, i, kk, defs) => {
      const img = x.img !== undefined ? x.img : (defs[i] ? {id:defs[i]} : null);
      return `<div style="height:${H}px;box-sizing:border-box;display:flex;align-items:center;gap:${10*k}px;padding:0 ${12*k}px 0 ${8*k}px;background:${cardBg};border:1px solid ${cardLine};border-radius:4px">${IM(kk+".img", img, `position:relative;flex:none;width:${ic}px;height:${ic}px;background:none`, {fit:"contain"})}<div class="t" data-k="${kk}.t" style="min-width:0;white-space:${many ? "nowrap;overflow:hidden;text-overflow:ellipsis" : "normal"};font:500 ${13*k}px/1.2 Mono,monospace;text-transform:uppercase;letter-spacing:.05em;color:${ink}">${esc(tok(x.t))}</div></div>`; };
    const col = (key, arr, defs) => LI(key, arr, (x,i,kk) => card(key, x, i, kk, defs), "", `flex:1 1 0;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:${G}px`);
    const ys = n => Array.from({length:n}, (_, i) => (TT - side(n))/2 + i*(H+G) + H/2), yc = TT/2, mx = BW/2, sq = 5*k, sw = Math.max(1, 1.2*k);
    const head = (x, y) => `<path d="M${x-6*k} ${y-5*k}L${x} ${y}L${x-6*k} ${y+5*k}" fill="none" stroke="${mark}" stroke-width="${sw*1.3}"/>`;
    const dot = (x, y) => `<rect x="${x-sq/2}" y="${y-sq/2}" width="${sq}" height="${sq}" fill="${mark}"/>`;
    const bus = (yy, into) => { const lo = Math.min(yc, ...yy), hi = Math.max(yc, ...yy);
      const branches = yy.map(y => into ? `<path d="M0 ${y}H${mx}" stroke="${line}" stroke-width="${sw}"/>` : `<path d="M${mx} ${y}H${BW-1}" stroke="${line}" stroke-width="${sw}"/>${head(BW-1, y)}`).join("");
      const trunk = into ? `<path d="M${mx} ${yc}H${BW-1}" stroke="${line}" stroke-width="${sw}"/>${head(BW-1, yc)}` : `<path d="M0 ${yc}H${mx}" stroke="${line}" stroke-width="${sw}"/>`;
      return `<svg width="${BW}" height="${TT}" viewBox="0 0 ${BW} ${TT}" style="flex:none;display:block" aria-hidden="true"><path d="M${mx} ${lo}V${hi}" stroke="${line}" stroke-width="${sw}"/>${branches}${trunk}${yy.map(y => dot(mx, y)).join("")}</svg>`; };
    const core = `<div style="flex:none;width:${CW}px;height:${CH}px;box-sizing:border-box;border:${1.5*k}px solid ${mark};border-radius:6px;background:${dark ? "rgba(145,163,137,.12)" : "#eef1ea"};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${10*k}px">${IM(K.img, !dark && (!it.img || it.img.id === "deck/ems-mf") ? {id:"icons/layered-frame"} : it.img, `position:relative;width:${60*k}px;height:${60*k}px;background:none`, {fit:"contain"})}${T(K.core, it.core, "", `font:500 ${13*k}px/1.2 Mono,monospace;text-transform:uppercase;letter-spacing:.06em;color:${dark ? "#a9b9a2" : "#5b6f53"};text-align:center`)}</div>`;
    return (`<div style="display:flex;align-items:center;height:${TT}px">${col(K.ins, ins, DEF_IN)}${bus(ys(ins.length), true)}${core}${bus(ys(outs.length), false)}${col(K.outs, outs, DEF_OUT)}</div>`);
  
}
function fblock(it, p, k, onBand, center, fill){
  const B = FBLOCKS[it.t] || {}, sz = B.sizes, n = sz ? (sz[it.size] || sz[B.def]) * k : 0;
  const wrap = (inner, st) => `<div class="fb" data-b="${p}" style="min-width:0;${st||""}">${inner}</div>`;
  const slab = n => `font:500 ${n}px/${n >= 34 ? 1.07 : 1.18} ${n >= 34 ? "FS" : "FT"},serif;letter-spacing:${n >= 34 ? "-.01em" : "0"}`;
  if(it.t === "title") return wrap(T(p+".text", it.text, "", slab(n)));
  if(it.t === "text") return wrap(T(p+".text", it.text, "", `font:400 ${n}px/1.5 Fig,sans-serif;color:var(--mu)`));
  if(it.t === "label") return wrap(T(p+".text", it.text, "", `font:500 ${n}px/1.3 Mono,monospace;text-transform:uppercase;letter-spacing:.05em;color:var(--mark)`));
  if(it.t === "stat") return wrap(T(p+".num", it.num, "", `font:500 ${n}px/1 FS,serif;letter-spacing:-.02em;white-space:pre`) + T(p+".text", it.text, "", `margin-top:${10*k}px;font:500 ${14*k}px/1.3 Mono,monospace;text-transform:uppercase;letter-spacing:.05em;color:var(--mark)`));
  if(it.t === "quote") return wrap(T(p+".text", it.text, "", slab(n)) + T(p+".name", it.name, "", `margin-top:${14*k}px;font:500 ${13*k}px/1.3 Mono,monospace;text-transform:uppercase;letter-spacing:.05em;color:var(--mu)`));
  if(it.t === "image") return fill ? wrap(IM(p+".img", it.img, `position:absolute;left:0;top:0;width:100%;height:100%;border-radius:4px`), `flex:1 1 0;min-height:${n}px;position:relative`) : wrap(IM(p+".img", it.img, `position:relative;width:100%;height:${n}px;border-radius:4px`));
  if(it.t === "object") return wrap(IM(p+".img", it.img, `position:relative;width:100%;height:${n}px;background:none`, {fit:"contain", x:center ? 50 : 0}));
  const chip = (key, t) => `<div class="t" data-k="${key}" style="padding:${7*k}px ${11*k}px;border-radius:4px;background:${onBand === "ink" ? "rgba(252,252,244,.1)" : "#ece9e4"};font:500 ${13*k}px/1.2 Mono,monospace;text-transform:uppercase;letter-spacing:.05em;white-space:nowrap">${esc(tok(t))}</div>`;
  if(it.t === "tags") return wrap(LI(p+".tags", it.tags, (x,i,kk) => chip(kk+".t", x.t), "", `display:flex;flex-wrap:wrap;gap:${6*k}px;${center ? "justify-content:center" : ""}`));
  if(it.t === "flow") return wrap(flowHTML({ins:p+".inputs", outs:p+".outputs", img:p+".img", core:p+".core"}, it, k, onBand === "ink"));
  if(it.t === "logos") return wrap(lockup(k, onBand === "ink", center));
  if(it.t === "contact"){
    const r = CTX.rep;
    return wrap(`<div style="display:flex;align-items:baseline;gap:${20*k}px"><div style="flex:1">${C("rep", `${r.name}, ${r.role.replace(/, Ferry$/, "")} · ${r.email}`, "", `font:400 ${17*k}px/1.5 Fig,sans-serif;color:var(--mu)`)}</div>${T(p+".site", it.site, "", `font:500 ${15*k}px/1.3 Mono,monospace;text-transform:uppercase;letter-spacing:.05em`)}</div>`);
  }
  return "";
}
function freeRender(d, v){
  const D = FREE_DIM[v] || FREE_DIM.portrait, k = D.k, pad = D.pad, rows = d.rows || [];
  // consecutive rows on the same band share one band
  const runs = []; rows.forEach((row, R) => { const b = row.band || "none", last = runs[runs.length-1]; if(last && last.band === b && b !== "none") last.rows.push(R); else runs.push({band:b, rows:[R]}); });
  const rowHTML = (R, onBand) => {
    const row = rows[R], n = FNCOL[row.cols] || 1, cells = (row.cells || []).slice(0, n); while(cells.length < n) cells.push({items:[]});

    return `<div class="fr" data-r="${R}" style="display:grid;grid-template-columns:${FCOLS[row.cols]||"1fr"};column-gap:${(row.cols === "4" ? 22 : 36)*k}px;align-items:${row.fill ? "stretch" : row.valign === "middle" ? "center" : row.valign === "bottom" ? "end" : "start"};${row.fill ? "flex:1 1 auto;" : "flex:none;"}">` + cells.map((c, C2) => {
      const base = `rows.${R}.cells.${C2}`, items = c.items || [], center = (c.align || row.align) === "center";
      let cs = `display:flex;flex-direction:column;gap:${10*k}px;min-width:0;${center ? "text-align:center;" : ""}`;
      if(c.box === "line") cs += `border:${Math.max(1, Math.round(k))}px solid ${onBand === "ink" ? "rgba(252,252,244,.22)" : onBand === "sage" ? "#41503a" : "#d0cac4"};border-radius:4px;padding:${28*k}px ${36*k}px ${28*k}px ${28*k}px;`;
      else if(c.box) cs += `background:${onBand === "ink" ? "rgba(252,252,244,.07)" : onBand === "none" || onBand === "stone" ? "#ffffff" : "#fcfcf4"};border-radius:4px;padding:${22*k}px ${24*k}px;`;
      if(!items.length) return `<div class="fc" data-c="${base}" style="${cs}${c.keep ? "position:relative;align-self:stretch;" : ""}"><button type="button" class="fadd ed-only${c.keep ? " keep" : ""}" data-add="${R}.${C2}" style="${c.keep ? "position:absolute;inset:0;" : ""}min-height:${c.keep ? 0 : 80*k}px;border:1.5px dashed currentColor;opacity:${c.keep ? .14 : .35};border-radius:4px;background:none;color:inherit;font:600 ${15*k}px/1.2 Fig">+ Add</button></div>`;
      return `<div class="fc" data-c="${base}" style="${cs}">` + items.map((it, I) => fblock(it, `${base}.items.${I}`, k, onBand, center, row.fill)).join("") + `</div>`;
    }).join("") + `</div>`;
  };
  const gapIn = 24*k, gapOut = 26*k; // rows on the page itself sit at the same spacing as rows inside a band; a band edge gets a little more
  const body = runs.map((run, i) => {
    const inner = run.rows.map(R => rowHTML(R, run.band)).join("");
    const mt = i === 0 ? 0 : run.band === "none" && runs[i-1].band === "none" ? gapIn : gapOut;
    const grow = run.rows.some(R => rows[R].fill) ? "flex:1 1 auto;" : "flex:none;";
    if(run.band === "none") return `<div class="frun" style="margin-top:${mt}px;display:flex;flex-direction:column;gap:${gapIn}px;${grow}">${inner}</div>`;
    const first = i === 0, last = i === runs.length - 1;
    return `<div class="frun band g-${run.band}" style="background:var(--bg);color:var(--tx);margin:${mt}px ${-pad}px 0;padding:${(first ? 48 : last ? 30 : 40)*k}px ${pad}px ${(last ? 32 : 40)*k}px;display:flex;flex-direction:column;gap:${gapIn}px;${grow}">${inner}</div>`;
  }).join("");
  const t0 = runs.length && runs[0].band !== "none" ? 0 : pad, b0 = runs.length && runs[runs.length-1].band !== "none" ? 0 : pad;
  return `<div class="a col zone" style="left:${pad}px;right:${pad}px;top:${t0}px;bottom:${v === "landscape" && b0 ? 92 : b0}px;gap:0">${body}</div>` + (v === "landscape" ? `<div class="a num" style="right:${pad}px;top:${D.h - 86}px;color:var(--mu)">${CTX.pageNo}</div>` : "");
}
function freePresets(c){
  const B = (t, o) => Object.assign(FNEW[t](), o || {}), cell = (items, box) => ({items, box:!!box}), row = (cols, cells, o) => Object.assign({cols, cells}, o || {});
  const ems = [
    {label:"Global agrifeed", title:"Level operations across 20+ mills.", text:"Demand forecasting levels production across 20+ North American mills, all based on biometric feeding data from 20M+ chickens.", img:"deck/ems-chicken"},
    {label:"Top 3 global CPG", title:"Sharper changeovers and troubleshooting.", text:"Ferry optimises changeovers and guides frontline troubleshooting across hundreds of toothpaste SKUs, with 135+ unique set point changes.", img:"deck/ems-conveyor"},
    {label:"Largest private bottler", title:"A global command centre.", text:"The largest private bottler runs Ferry as a frontline co-pilot, finding faults in real time and improving its response to raise OEE.", img:"deck/ems-bottles"}];
  const three = [
    {label:"Data", title:"Your data becomes understanding.", text:"Integrate disparate data sources into one unified contextual layer.", img:"icons/bar-blocks"},
    {label:"Workflows", title:"Your workflows become capability.", text:"Bring frontier intelligence into the flow of work, built for your processes.", img:"icons/magnifier"},
    {label:"Agents", title:"Your intelligence becomes advantage.", text:"Cross-department agents work from the frontline to the planning office, optimising decisions in real time.", img:"icons/monitor-trend"}];
  const card = x => cell([B("object",{img:{id:x.img}, size:"S"}), B("label",{text:x.label}), B("title",{text:x.title, size:"S"}), B("text",{text:x.text, size:"S"})]);
  return {
    brochure:{name:"Brochure", about:"Ferry’s one-pager: the promise, Mainframe, three customers, and how to reach you.", orient:"portrait", rows:[
      row("1",[cell([B("logos")])],{band:"ink"}),
      row("2-1",[cell([B("title",{text:"We are building the future of autonomous operations.", size:"XXL"}), B("text",{text:"Ferry brings frontier intelligence into the physical world, expanding what industrial teams can understand, decide and achieve.", size:"L"})]), cell([B("object",{img:{id:"deck/ems-hero"}, size:"L"})])],{band:"ink", valign:"middle"}),
      row("2-1",[cell([B("title",{text:"Mainframe brings data, workflows and AI together in one platform.", size:"M"})]), {items:[], keep:true}]),
      row("3", three.map(card)),
      row("1",[cell([B("title",{text:"Intelligence that works alongside your teams.", size:"S"}), B("flow")], true)]),
      row("1",[cell([B("title",{text:"Where Ferry already runs.", size:"M"})])]),
      row("3", ems.map(card), {fill:true}),
      row("1",[cell([B("title",{text:"Let’s talk about your process.", size:"M"}), B("contact")])],{band:"sage"})]},
    columns:{name:"Two columns", about:"A heading, then words beside a photo.", rows:[
      row("1",[cell([B("logos")])]),
      row("1",[cell([B("title",{size:"XL"}), B("text",{size:"L"})])]),
      row("2",[cell([B("image",{img:{id:"photos/workshop-planning"}, size:"L"})]), cell([B("text"), B("text",{text:"[Another sentence or two.]"})])],{fill:true}),
      row("1",[cell([B("contact")])],{band:"stone"})]},
    cards:{name:"Three cards", about:"A heading, a photograph and three cards.", rows:[
      row("1",[cell([B("logos")])]),
      row("1",[cell([B("title",{size:"XL"}), B("text",{size:"L"})])]),
      row("1",[cell([B("image",{img:{id:"photos/site-walk-team"}, size:"S"})])],{fill:true}),
      row("3",[1,2,3].map(n => cell([B("label",{text:"[Customer "+n+"]"}), B("title",{text:"[What changed, in a few words.]", size:"S"}), B("text",{text:"[The operation, what Ferry does there, and the result.]", size:"S"})], true))),
      row("1",[cell([B("contact")])],{band:"stone"})]},
    numbers:{name:"Numbers", about:"A heading and four figures.", rows:[
      row("1",[cell([B("logos")])]),
      row("1",[cell([B("title",{size:"XL"}), B("text",{size:"L"})])]),
      row("2",[cell([B("stat",{size:"L"})],true), cell([B("stat",{size:"L"})],true)]),
      row("2",[cell([B("stat",{size:"L"})],true), cell([B("stat",{size:"L"})],true)],{fill:true}),
      row("1",[cell([B("contact")])],{band:"stone"})]},
    photo:{name:"Photo and headline", about:"A photograph across the top, then the point.", rows:[
      row("1",[cell([B("image",{img:{id:"photos/machine-hall"}, size:"L"})])],{band:"ink"}),
      row("1",[cell([B("title",{size:"XL"}), B("text",{size:"L"})])],{fill:true}),
      row("1",[cell([B("logos")])])]},
    quote:{name:"Quote", about:"Someone’s own words, large.", rows:[
      row("1",[cell([B("logos")])]),
      row("1",[cell([B("quote",{size:"L"})])],{fill:true, valign:"middle"}),
      row("1",[cell([B("contact")])])]},
    empty:{name:"Empty page", about:"Start from one empty row.", rows:[row("1",[cell([])],{fill:true})]}
  };
}
def({id:"free", name:"Your own layout", group:"Build your own", free:true,
  variants:[{k:"portrait",name:"A4 portrait",g:"canvas"},{k:"landscape",name:"A4 landscape",g:"canvas"}],
  lists:{"rows.*.cells.*.items.*.tags":{min:1,max:12,blank:{t:"[Tag]"}}, "rows.*.cells.*.items.*.inputs":{min:1,max:5,blank:{t:"[Source]"}}, "rows.*.cells.*.items.*.outputs":{min:1,max:8,blank:{t:"[Team]"}}},
  data:(c, preset) => { const P = freePresets(c)[preset || "brochure"] || freePresets(c).brochure; return {preset:preset || "brochure", rows:JSON.parse(JSON.stringify(P.rows))}; },
  num:false,
  render(d, v){ return freeRender(d, v); }});

const KINDS = [
  {id:"onepager", name:"One-pager", doc:"One-pager", about:"One page to leave behind after a first call.", orient:"portrait", pages:[["free","portrait","brochure"]]},
  {id:"intro", name:"Introduction deck", doc:"Introduction", about:"Five pages: their problem, what Ferry does, the proof and what happens next.", pages:[["cover","bleed"],["problem","list"],["what","cards"],["proof","sage"],["next","close"]]},
  {id:"proposal", name:"Proof of Concept proposal", doc:"Proposal", about:"The full proposal: scope, timeline, measures, fees, data and terms.", pages:[["cover","bleed"],["problem","list"],["what","cards"],["how","light"],["approach","steps"],["scope","table"],["plan","gantt"],["roadmap","stages"],["success","tiles"],["team","portraits"],["fees","table"],["data","table"],["terms","columns"],["next","close"]]},
  {id:"case", name:"Case study", doc:"Case study", about:"A customer story in four pages, told the way the case study pages tell it.", pages:[["case","opener"],["case","read"],["case","quote"],["proof","photo"]]}
];

function render(page, ctx){
  CTX = ctx; const P = PAGES[page.t]; const v = (P.variants.find(x => x.k === page.v) || P.variants[0]);
  const portrait = P.size === "portrait" || (P.free && v.k === "portrait");
  return `<div class="pg g-${v.g}${portrait ? " portrait" : ""}" data-t="${page.t}">${P.render(page.d, v.k)}</div>`;
}
const dims = page => { const P = PAGES[page.t]; return P && (P.size === "portrait" || (P.free && page.v !== "landscape")) ? {w:1080, h:1528, portrait:true} : {w:W, h:H, portrait:false}; };
window.DECK = {FREE:{BLOCKS:FBLOCKS, NEW:FNEW, COLS:FCOLS, NCOL:FNCOL, ADD:FADD, BANDS, presets:freePresets}, tok, dims, PAGES, KINDS, render, W, H, esc};
})();
