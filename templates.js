/* Ferry post builder: templates.
   Every layout is drawn once and coloured by the ground (Ink, Sage, Stone), so a post changes ground in one click.
   Coordinates come from the Figma social kit (file JPSHlYkaPAj6sbLYPpyX3W, page "Linkedin Assets"), 1080 x 1350 posts. */
(function(){
const GROUNDS = {
  ink:   {name:"Ink",   bg:"#2B2C31", fg:"#F9F9EF", logo:"light", line:"#94A289", lineOp:.5,  card:"rgba(249,249,239,.07)", card2:"rgba(249,249,239,.14)", ph:"rgba(249,249,239,.09)", acc:"#94A289", ctaBg:"#F9F9EF", ctaFg:"#2B2C31"},
  sage:  {name:"Sage",  bg:"#94A289", fg:"#2B2C31", logo:"dark",  line:"#2B2C31", lineOp:.32, card:"rgba(43,44,49,.08)",   card2:"rgba(43,44,49,.15)",   ph:"rgba(43,44,49,.10)",   acc:"rgba(43,44,49,.72)", ctaBg:"#2B2C31", ctaFg:"#F9F9EF"},
  stone: {name:"Stone", bg:"#D0CAC4", fg:"#2B2C31", logo:"dark",  line:"#2B2C31", lineOp:.28, card:"rgba(43,44,49,.06)",   card2:"rgba(43,44,49,.12)",   ph:"rgba(43,44,49,.08)",   acc:"rgba(43,44,49,.72)", ctaBg:"#2B2C31", ctaFg:"#F9F9EF"}
};
const SIZES = { post:{w:1080,h:1350,label:"4:5 post"}, link:{w:1200,h:627,label:"Link preview"}, link630:{w:1200,h:630,label:"Link preview"}, wide:{w:1920,h:1080,label:"16:9"}, square:{w:1080,h:1080,label:"1:1 post"} };

const esc = s => String(s==null?"":s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const B = (x,y,w,h) => `left:${x}px;top:${y}px;width:${w}px;height:${h}px;`;
const fs = n => `font-size:calc(var(--s,1)*var(--t,1)*${n}px);`;
const WORDS = ["no","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"];
const word = n => WORDS[n] || String(n);

/* text: key = data path, cls = type style */
const STY = {
  disp:  "font-family:'Ferry Slab';font-weight:400;line-height:1.08;letter-spacing:-.012em;",
  title: "font-family:'Ferry Slab';font-weight:400;line-height:1.06;letter-spacing:-.01em;",
  slab:  "font-family:'Ferry Slab';font-weight:400;line-height:1.12;letter-spacing:-.006em;",
  light: "font-family:'Ferry Slab';font-weight:300;line-height:1.18;",
  textL: "font-family:'Ferry Slab Text';font-weight:300;line-height:1.38;",
  text:  "font-family:'Ferry Slab Text';font-weight:400;line-height:1.34;",
  big:   "font-family:'Ferry Slab';font-weight:300;line-height:.92;letter-spacing:-.03em;",
  textM: "font-family:'Ferry Slab Text';font-weight:500;line-height:1.15;",
  sans:  "font-family:'Ferry Sans',system-ui,sans-serif;font-weight:400;line-height:1.35;",
  meta:  "font-family:'Ferry Mono';font-weight:500;font-size:22px;line-height:1.3;letter-spacing:.06em;text-transform:uppercase;"
};
function tx(key, val, sty, size, extra){ // editable text
  return `<div class="tx" data-k="${key}" style="${STY[sty]}${sty==="meta"?"font-size:calc(var(--t,1)*22px);":fs(size)}${extra||""}">${esc(val)}</div>`;
}
function cx(goto, val, sty, size, extra){ // computed text: clicking it opens the field it comes from
  return `<div class="tx cx" data-goto="${goto}" style="${STY[sty]}${sty==="meta"?"font-size:calc(var(--t,1)*22px);":fs(size)}${extra||""}">${esc(val)}</div>`;
}
function zone(style, inner, o){ o=o||{};
  return `<div class="a zone" data-fit style="${style}display:flex;flex-direction:column;justify-content:${o.j||"flex-end"};gap:${o.gap==null?24:o.gap}px;${o.center?"align-items:center;text-align:center;":""}">${inner}</div>`;
}
function logo(x,y,w,color,center){
  return `<div class="a logo" style="left:${x}px;top:${y}px;width:${w}px;color:${color||"var(--fg)"}${center?";transform:translateX(-50%)":""}">${window.PB_LOGO||""}</div>`;
}
const onPhoto = "#F9F9EF";
function shade(h){ return `<div class="a" style="${B(0,0,1080,h)}background:linear-gradient(rgba(20,20,22,.55),rgba(20,20,22,0));pointer-events:none"></div>`; }
function im(key, v, box, o){ o=o||{};
  const vid = !!(v && window.PB_VID && window.PB_VID(v));
  const src = v && window.PB_SRC ? (vid && window.PB_STATIC ? window.PB_POSTER(v) : window.PB_SRC(v)) : null;
  const r = o.r ? `border-radius:${o.r}px;` : "";
  const more = (vid ? " vid" : "") + (o.float ? " fl" : "");
  if(!src){
    const cls = o.fit==="contain" ? "ph ph-line" : "ph";
    return `<div class="a im ${cls}${more}" data-i="${key}" style="${box}${r}${o.extra||""}"><span style="${STY.meta}opacity:.6">${esc(o.ph||"[Photo]")}</span></div>`;
  }
  const x = v.x==null?50:v.x, y = v.y==null?50:v.y, z = v.z||1;
  const fit = o.fit||"cover";
  const st = `width:100%;height:100%;object-fit:${fit};object-position:${fit==="cover"?x+"% "+y+"%":"50% 50%"};transform:scale(${z});transform-origin:${x}% ${y}%`;
  const media = vid && !window.PB_STATIC
    ? `<video src="${esc(src)}" muted loop autoplay playsinline preload="auto" disablepictureinpicture style="display:block;${st}"></video>`
    : `<img src="${esc(src)}" alt="" draggable="false" style="${st}">`;
  return `<div class="a im${more}" data-i="${key}" data-fit-mode="${fit}" style="${box}${r}${o.extra||""}">${media}</div>`;
}
function grid(g, o){ o=o||{};
  const x=o.x||0, y=o.y||0, w=o.w||1080, h=o.h||1350, s=Math.tan(Math.PI/6), step=252;
  let d=""; for(let c=-s*w-step; c<h+step; c+=step){ d+=`M0 ${c.toFixed(1)}L${w} ${(c+s*w).toFixed(1)}M0 ${(c+s*w).toFixed(1)}L${w} ${c.toFixed(1)}`; }
  const id = "f"+Math.random().toString(36).slice(2,8);
  const fade = o.fade===false ? "" : `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g.bg}"/><stop offset=".5" stop-color="${g.bg}" stop-opacity=".55"/><stop offset="1" stop-color="${g.bg}" stop-opacity="0"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#${id})"/>`;
  return `<svg class="a grid" style="${B(x,y,w,h)}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><g opacity="${o.op||.3}"><path d="${d}" stroke="${g.line}" stroke-opacity="${g.lineOp}" stroke-width="1.5" fill="none"/></g>${fade}</svg>`;
}
function cta(key, val, y, x, w){
  return `<div class="a" style="${B(x||60,y,w||960,98)}background:var(--ctaBg);color:var(--ctaFg);border-radius:10px;display:flex;align-items:center;justify-content:center">${tx(key,val,"meta",22,"text-align:center")}<span style="${STY.meta}margin-left:14px">→</span></div>`;
}
function line(key, val, y, op){ // "Apply at ..." line at the foot
  return `<div class="a" style="${B(60,y,960,29)}display:flex;gap:14px;${op?"opacity:"+op:""}">${tx(key,val,"meta",22)}<span style="${STY.meta}">→</span></div>`;
}
const PIN = `<svg width="16" height="23" viewBox="0 3 16 23" style="flex:none;margin-right:10px;margin-top:-2px" aria-hidden="true"><path d="M7.7 3.5C3.44 3.5 0 6.94 0 11.2 0 16.98 7.7 25.5 7.7 25.5S15.4 16.98 15.4 11.2C15.4 6.94 11.96 3.5 7.7 3.5Z" stroke="currentColor" stroke-opacity=".6" stroke-width="1.76" fill="none"/><circle cx="7.7" cy="11.2" r="2.75" fill="currentColor"/></svg>`;
function cities(key, val, extra, span){
  const list = String(val||"").split(",").map(s=>s.trim()).filter(Boolean);
  return `<div class="tx cx" data-goto="${key}" style="display:flex;flex-wrap:wrap;gap:10px 28px;${extra||""}">${list.map(c=>`<span style="display:flex;align-items:center;${STY.meta}${span||""}">${PIN}${esc(c)}</span>`).join("")}</div>`;
}
const quoted = s => { s=String(s||"").trim(); if(!s) return s; return /^[“"]/.test(s) ? s : `“${s.replace(/^["“]|["”]$/g,"")}”`; };

/* ------------------------------------------------------------------ templates */
const T = [];
const def = t => (T.push(t), t);
const P = {}; // photos used as defaults
const img = (id, y, x) => ({id, x:x==null?50:x, y:y==null?45:y, z:1});

/* ---------- Hiring ---------- */
def({ id:"roles-cover", fam:"hiring", name:"Roles cover", size:"post",
  variants:[["photo","Photo"],["object","Object"],["framed","Framed photo"]],
  grid:true,
  fields:[
    {k:"headline", label:"Headline", type:"para", hint:"Six words or fewer reads best"},
    {k:"sub", label:"Line under it", type:"para"},
    {k:"photo", label:"Photo", type:"img", cats:["photos"], only:["photo","framed"]},
    {k:"object", label:"Object", type:"img", cats:["objects","icons"], only:["object"], fit:"contain"}],
  sample:{headline:"We’re hiring across every team", sub:"10 open roles in London, New York and Toronto", photo:img("photos/team-on-the-floor",40), object:img("objects/field-case")},
  html(d,v,g){
    let h="";
    if(v==="photo") h += im("photo", d.photo, B(0,0,1080,820)) + shade(260);
    if(v==="object") h += im("object", d.object, B(270,140,540,600), {fit:"contain", ph:"[Object]"});
    if(v==="framed") h += im("photo", d.photo, B(60,170,960,640), {r:10});
    h += logo(60,64,190, v==="photo"?onPhoto:null);
    h += zone(`left:60px;right:60px;top:${v==="object"?760:850}px;bottom:114px;`, tx("headline",d.headline,"disp",100)+tx("sub",d.sub,"light",40,"opacity:.75"));
    return h;
  }});

def({ id:"roles-team", fam:"hiring", name:"Team and its roles", size:"post",
  variants:[["photo","Photo header"],["icon","Icon"]],
  grid:false,
  fields:[
    {k:"team", label:"Team", type:"text"},
    {k:"roles", label:"Roles", type:"list", min:1, max:6, add:"Add a role", item:[
      {k:"title", label:"Role", type:"text"},
      {k:"line", label:"What the job is, one line (optional)", type:"para"},
      {k:"cities", label:"Cities", type:"text", hint:"Separate with commas"}]},
    {k:"photo", label:"Photo", type:"img", cats:["photos"], only:["photo"]},
    {k:"icon", label:"Icon", type:"img", cats:["icons","objects"], only:["icon"], fit:"contain"},
    {k:"apply", label:"Apply line", type:"text"}],
  sample:{team:"Deployment", photo:img("photos/site-walk-team",35), icon:img("icons/hard-hat"), apply:"Apply at careers.deployferry.io",
    roles:[{title:"Forward Deployed Engineer", line:"Works embedded with customers, connecting their plant systems and building the workflows and agents they rely on every shift.", cities:"London, New York, Toronto"},
           {title:"Forward Deployed Strategist", line:"Turns customers’ hardest problems into deployments with measurable impact, from proof of concept to global expansion.", cities:"London, New York, Toronto"}]},
  html(d,v,g){
    const roles = d.roles||[], n = roles.length, top = v==="photo" ? 400 : 200;
    let h="";
    if(v==="photo") h += im("photo", d.photo, B(0,0,1080,360)) + shade(200);
    else h += im("icon", d.icon, B(790,140,230,230), {fit:"contain", ph:"[Icon]"});
    h += logo(60,64,190, v==="photo"?onPhoto:null);
    h += `<div class="a" style="left:60px;top:${top}px;width:${v==="photo"?960:700}px">${tx("team",d.team,"slab",72)}${cx("roles",`${n} open role${n===1?"":"s"}`,"meta",22,"opacity:.7;margin-top:6px")}</div>`;
    const detailed = roles.some(r => (r.line||"").length > 60);
    const cards = roles.map((r,i) => {
      const t = tx(`roles.${i}.title`, r.title, "slab", detailed?42:38);
      const l = r.line ? tx(`roles.${i}.line`, r.line, "text", detailed?26:24, "opacity:.75;margin-top:8px") : "";
      if(detailed) return `<div class="card" style="flex:1 1 0;min-height:0;max-height:337px;background:var(--card);border-radius:10px;padding:32px 36px 30px;display:flex;flex-direction:column">${t}${l}<div style="flex:1"></div>${cities(`roles.${i}.cities`, r.cities, "margin-top:18px")}</div>`;
      return `<div class="card" style="flex:1 1 0;min-height:0;max-height:166px;background:var(--card);border-radius:10px;padding:24px 36px;display:flex;align-items:center;gap:24px"><div style="flex:1;min-width:0">${t}${l}</div>${cities(`roles.${i}.cities`, r.cities, "flex:none;max-width:330px;justify-content:flex-end")}</div>`;
    }).join("");
    h += zone(`left:60px;right:60px;top:${top+132}px;bottom:120px;`, cards, {j:"flex-start", gap:14});
    h += line("apply", d.apply, 1264);
    return h;
  }});

def({ id:"roles-apply", fam:"hiring", name:"Apply page", size:"post", variants:[["icon","Icon"]], grid:true,
  fields:[{k:"icon", label:"Icon", type:"img", cats:["icons","objects"], fit:"contain"},{k:"headline",label:"Headline",type:"para"},{k:"cta",label:"Button",type:"text"}],
  sample:{icon:img("icons/cursor"), headline:"Find your role and apply in a few minutes", cta:"careers.deployferry.io"},
  html(d,v,g){
    return logo(60,64,190) + im("icon", d.icon, B(415,283,250,250), {fit:"contain", ph:"[Icon]"})
      + zone("left:60px;right:60px;top:560px;bottom:400px;", tx("headline",d.headline,"disp",100), {j:"center", center:true})
      + cta("cta", d.cta, 969);
  }});

def({ id:"cohort", fam:"hiring", name:"Cohort intake", size:"post", variants:[["object","Object"],["photo","Photo"]], grid:v=>v==="object",
  fields:[{k:"headline",label:"Headline",type:"para"},
    {k:"dates",label:"Dates",type:"list",min:3,max:3,item:[{k:"label",label:"Label",type:"text"},{k:"value",label:"Date",type:"text"}]},
    {k:"object",label:"Object",type:"img",cats:["objects","icons"],only:["object"],fit:"contain"},
    {k:"photo",label:"Photo",type:"img",cats:["photos"],only:["photo"]},
    {k:"apply",label:"Apply line",type:"text"}],
  sample:{headline:"Our next Forward Deployed Engineer cohort starts in [Month]", object:img("objects/field-case"), photo:img("photos/floor-briefing",40), apply:"Apply at careers.deployferry.io",
    dates:[{label:"Applications close",value:"[Date]"},{label:"Interviews",value:"[Dates]"},{label:"Cohort starts",value:"[Date]"}]},
  html(d,v,g){
    let h="";
    if(v==="object") h += im("object", d.object, B(560,140,460,500), {fit:"contain", ph:"[Object]"}) + logo(60,64,190);
    else h += im("photo", d.photo, B(0,0,1080,640)) + shade(200) + logo(60,64,190,onPhoto);
    h += zone(`left:60px;width:${v==="object"?620:960}px;top:${v==="object"?660:680}px;bottom:350px;`, tx("headline",d.headline,"slab",60));
    h += `<div class="a" style="${B(60,1059,960,1.5)}background:var(--fg)"></div>`;
    (d.dates||[]).slice(0,3).forEach((it,i)=>{ const x=60+i*330;
      h += `<div class="a" style="${B(x,1052,16,16)}border-radius:50%;background:var(--fg)"></div><div class="a" style="left:${x}px;top:1092px;width:300px">${tx(`dates.${i}.label`,it.label,"meta",22,"opacity:.7")}${tx(`dates.${i}.value`,it.value,"text",34,"margin-top:8px")}</div>`; });
    return h + line("apply", d.apply, 1264);
  }});

/* ---------- People ---------- */
def({ id:"welcome", fam:"people", name:"Welcome a new joiner", size:"post",
  variants:[["room","The room"],["collage","Collage"],["plate","Name plate"],["band","Bottom band"]], grid:v=>v!=="collage",
  fields:[{k:"first",label:"First name",type:"text"},{k:"last",label:"Last name",type:"text",only:["room","collage"]},
    {k:"role",label:"Role",type:"text",only:["collage","plate","band"]},{k:"team",label:"Team",type:"text",only:["collage"]},{k:"city",label:"City",type:"text",only:["collage"]},
    {k:"joined",label:"Joined",type:"text",hint:"Month and year",only:["collage","plate","band"]},
    {k:"photo",label:"Portrait",type:"img",cats:["portraits","photos"],hint:"A portrait the joiner sends, shoulders up"}],
  sample:{first:"[First name]", last:"[Last name]", role:"[Role]", team:"[Team]", city:"[City]", joined:"[Month year]", photo:img("portraits/sample-3",30)},
  html(d,v,g){
    const first=d.first||"", full=`${first} ${d.last||""}`.trim(); let h="";
    if(v==="room"){
      h += grid(g,{op:.35, fade:false});
      h += zone("left:60px;right:60px;top:40px;height:200px;", cx("first,last",`Welcome to Ferry,\n${full}`,"slab",76), {j:"center", center:true});
      h += im("photo", d.photo, B(186,283,708,885), {ph:"[Portrait]"});
      h += logo(540,1250,190,null,true);
    }
    if(v==="collage"){
      h += im("photo", d.photo, B(524,0,556,1350), {ph:"[Portrait]"});
      h += logo(60,64,190);
      h += zone("left:59px;width:430px;top:300px;height:240px;", cx("first",`Welcome,\n${first}`,"slab",62), {j:"flex-end"});
      h += `<svg class="a" style="${B(392,377,97,82)}" viewBox="0 0 97 82" fill="none" aria-hidden="true"><path d="M4 76C18 38 46 18 86 12M86 12L70 4M86 12L76 26" stroke="#94A289" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      const rows=[["first",`${first} ${d.last||""}`],["role",d.role],["team",d.team],["city",d.city],["joined",`Joined ${d.joined||""}`]];
      h += `<div class="a" style="${B(0,870,540,480)}background:#FCFCF4;border:1px solid #2B2C31;border-radius:4px;color:#2B2C31;overflow:hidden">`
        + [104,167,229,292,355,417].map(t=>`<div class="a" style="${B(0,t,540,1)}background:rgba(179,170,163,.7)"></div>`).join("")
        + `<div class="a" style="${B(56,0,2,480)}background:rgba(183,138,113,.5)"></div>`
        + rows.map(([k,val],i)=>`<div class="a" style="left:77px;top:${121+i*62.6}px;width:440px">${(k==="first"||k==="joined")?cx(k==="first"?"first,last":k,val,"meta",22):tx(k,val,"meta",22)}</div>`).join("") + `</div>`;
    }
    if(v==="plate"||v==="band"){
      const plate = v==="plate";
      if(plate){ h += grid(g,{w:300,op:.35}); h += `<div class="a" style="${B(300,24,756,1302)}border-radius:6px;overflow:hidden">${im("photo", d.photo, B(0,0,756,1302), {ph:"[Portrait]"})}</div>`; h += logo(60,64,161); h += `<div class="a" style="${B(0,1012,760,338)}background:var(--bg)"></div>`; }
      else { h += grid(g,{y:650,h:700,op:.35}); h += `<div class="a" style="${B(24,24,1032,983)}border-radius:6px;overflow:hidden">${im("photo", d.photo, B(0,0,1032,983), {ph:"[Portrait]"})}</div>`; h += logo(859,1262,161); }
      h += zone(`left:60px;width:${plate?660:760}px;top:${plate?1040:1047}px;bottom:${plate?96:89}px;`,
        cx("first",`Welcome, ${first}!`,"slab",78) + `<div style="display:flex;gap:56px;color:${g.acc}">${tx("joined",`Joined ${d.joined||""}`.trim(),"meta",22)}${tx("role",d.role,"meta",22)}</div>`, {gap:28});
    }
    return h;
  },
  // the joined/first rows are computed; editing them on the canvas goes to their fields
  computed:{joined:s=>s.replace(/^joined\s*/i,"")}
});

def({ id:"cohort-welcome", fam:"people", name:"Welcome a cohort", size:"post", variants:[["grid","Portraits"]], grid:false,
  fields:[{k:"month",label:"Cohort label",type:"text"},{k:"headline",label:"Headline",type:"text"},
    {k:"sub",label:"Line under it",type:"para",hint:"{count} becomes the number of people"},
    {k:"people",label:"People",type:"list",min:2,max:4,add:"Add a person",item:[{k:"name",label:"Name",type:"text"},{k:"role",label:"Role",type:"text"},{k:"city",label:"City",type:"text"},{k:"photo",label:"Portrait",type:"img",cats:["portraits","photos"]}]}],
  sample:{month:"[Month] cohort", headline:"Welcome to Ferry", sub:"Say hello to the {count} people who joined us this month",
    people:[{name:"[Name]",role:"[Role]",city:"[City]",photo:img("portraits/sample-4",30)},{name:"[Name]",role:"[Role]",city:"[City]",photo:img("portraits/sample-2",30)},{name:"[Name]",role:"[Role]",city:"[City]",photo:img("portraits/sample-1",30)}]},
  html(d,v,g){
    const ps=d.people||[], n=ps.length; let h = logo(60,64,190);
    h += `<div class="a" style="${B(560,76,460,29)}text-align:right">${tx("month",d.month,"meta",22)}</div>`;
    h += tx("headline",d.headline,"title",80,`position:absolute;left:60px;top:170px;width:960px`);
    h += `<div class="a" style="left:60px;top:266px;width:960px">${cx("sub",String(d.sub||"").replace("{count}",word(n)),"light",38,"opacity:.75")}</div>`;
    const cols = n===4?2:n, gap=20, w=(960-gap*(cols-1))/cols, rows=n===4?2:1;
    const rowH = rows===2 ? (1290-406-24)/2 : 884, ph = rowH-100;
    ps.forEach((p,i)=>{ const c=i%cols, r=Math.floor(i/cols), x=60+c*(w+gap), y=406+r*(rowH+24);
      h += im(`people.${i}.photo`, p.photo, B(x,y,w,ph), {r:10, ph:"[Portrait]"});
      h += `<div class="a" style="left:${x}px;top:${y+ph+14}px;width:${w}px">${tx(`people.${i}.name`,p.name,"light",46)}${cx(`people.${i}.role,people.${i}.city`,[p.role,p.city].filter(Boolean).join(" · "),"meta",22,"opacity:.7;margin-top:6px")}</div>`; });
    return h;
  }});

def({ id:"team-moment", fam:"people", name:"Team moment", size:"post", variants:[["photos","Photos"]], grid:false,
  fields:[{k:"photos",label:"Photos",type:"list",min:2,max:4,add:"Add a photo",item:[{k:"photo",label:"Photo",type:"img",cats:["photos"]}]},
    {k:"meta",label:"Place and date",type:"text"},{k:"line",label:"What the team did",type:"para",hint:"One line, in plain words"}],
  sample:{meta:"[Place] · [Month year]", line:"[One line on what the team did, in plain words]",
    photos:[{photo:img("photos/machine-shop-crew")},{photo:img("photos/floor-standup")},{photo:img("photos/whiteboard-sketch")}]},
  html(d,v,g){
    const ps=d.photos||[], n=ps.length; let h = logo(60,64,190);
    const L = n===2 ? [[60,170,470,871],[550,170,470,871]] : n===3 ? [[60,170,600,871],[680,170,340,426],[680,615,340,426]] : [[60,170,470,426],[550,170,470,426],[60,615,470,426],[550,615,470,426]];
    ps.slice(0,4).forEach((p,i)=>{ h += im(`photos.${i}.photo`, p.photo, B(...L[i]), {r:10}); });
    h += zone("left:60px;right:60px;top:1075px;bottom:60px;", tx("meta",d.meta,"meta",22,"opacity:.7")+tx("line",d.line,"slab",56), {j:"flex-start", gap:16});
    return h;
  }});

/* ---------- Events ---------- */
function detailCards(d, g){
  return (d.details||[]).slice(0,3).map((it,i)=>{ const x=60+i*326.5;
    return `<div class="a zone" data-fit style="${B(x,1080,307,150)}background:var(--card);border-radius:10px;padding:24px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:flex-start;gap:0">${tx(`details.${i}.label`,it.label,"meta",22,"opacity:.7")}${tx(`details.${i}.value`,it.value,"text",30,"margin-top:8px")}</div>`; }).join("");
}
def({ id:"meet", fam:"events", name:"Meet us at", size:"post", variants:[["object","Object"],["photo","Photo"]], grid:v=>v==="object",
  fields:[{k:"headline",label:"Headline",type:"para"},
    {k:"details",label:"Details",type:"list",min:3,max:3,item:[{k:"label",label:"Label",type:"text"},{k:"value",label:"Value",type:"text"}]},
    {k:"object",label:"Object",type:"img",cats:["objects"],only:["object"],fit:"contain"},
    {k:"photo",label:"Event photo",type:"img",cats:["photos"],only:["photo"]},
    {k:"elogo",label:"Event logo",type:"img",cats:["upload"],fit:"contain",optional:true,hint:"Upload the event’s logo, one colour, transparent background"},
    {k:"cta",label:"Foot line",type:"text"}],
  sample:{headline:"Meet us at [Event name]", object:img("objects/cutaway-02"), photo:img("photos/mezzanine-overview"), cta:"Book a meeting at [URL]",
    details:[{label:"Dates",value:"[Dates]"},{label:"City",value:"[City]"},{label:"Find us",value:"[Booth number]"}]},
  html(d,v,g){
    let h="";
    if(v==="photo") h += im("photo", d.photo, B(0,0,1080,700)) + shade(220) + logo(60,64,190,onPhoto);
    else h += logo(60,64,190) + im("object", d.object, B(120,420,840,600), {fit:"contain", ph:"[Object]"});
    h += im("elogo", d.elogo, B(760,44,260,84), {fit:"contain", r:10, ph:"[Event logo]", extra:`background:${v==="photo"?"rgba(249,249,239,.92);color:#2B2C31":"var(--card2)"};padding:14px 20px;box-sizing:border-box;`});
    h += zone(`left:60px;right:60px;top:${v==="photo"?730:170}px;height:${v==="photo"?320:240}px;`, tx("headline",d.headline,"disp",100), {j:"flex-start"});
    return h + detailCards(d,g) + line("cta", d.cta, 1264);
  }});

function speaker(d,v,g,W,H){
  const wide = W>1080, left = v==="left";
  let h = grid(g, wide?{y:-1320,w:1920,h:2400,op:.55*.3}:{}) + logo(wide?80:60, wide?72:64, 190);
  h += `<div class="a" style="${B(wide?1440:620, wide?84:76, 400, 29)}text-align:right">${tx("event",d.event,"meta",22)}</div>`;
  h += zone(wide?"left:80px;width:1180px;top:180px;height:420px;":"left:60px;right:60px;top:170px;height:500px;", cx("talk",quoted(d.talk),"slab",wide?96:92), {j:"flex-start"});
  const px = wide ? 1400 : (left?60:580), pw = 440, py = wide?420:710, ph = wide?580:560;
  h += im("photo", d.photo, B(px,py,pw,ph), {r:10, ph:"[Portrait]"});
  const tx0 = wide ? 80 : (left?540:60), tw = wide?900:480;
  h += zone(`left:${tx0}px;width:${tw}px;top:${wide?620:1000}px;bottom:${wide?80:80}px;`, tx("name",d.name,"slab",52)+tx("role",d.role,"text",32,"opacity:.8")+tx("when",d.when,"meta",22,"opacity:.7;margin-top:18px"), {gap:6});
  return h;
}
const speakerFields = [{k:"event",label:"Event",type:"text"},{k:"talk",label:"Talk title",type:"para",hint:"As it appears in the programme. Quote marks are added for you"},
  {k:"name",label:"Name",type:"text"},{k:"role",label:"Role",type:"text"},{k:"when",label:"Day, time, stage",type:"text"},{k:"photo",label:"Portrait",type:"img",cats:["portraits","photos"]}];
const speakerSample = {event:"Speaking at [Event]", talk:"[Talk title, as it appears in the programme]", name:"[Name]", role:"[Role] at Ferry", when:"[Day] · [Time] · [Stage]", photo:img("portraits/sample-4",30)};
def({ id:"speaker", fam:"events", name:"Speaker card", size:"post", variants:[["left","Portrait left"],["right","Portrait right"]], grid:true,
  fields:speakerFields, sample:speakerSample, html(d,v,g){ return speaker(d,v,g,1080,1350); }});
def({ id:"speaker-wide", fam:"events", name:"Speaker card 16:9", size:"wide", variants:[["right","Portrait right"]], grid:true,
  fields:speakerFields, sample:speakerSample, html(d,v,g){ return speaker(d,v,g,1920,1080); }});

/* ---------- Explainer carousel ---------- */
def({ id:"ex-cover", fam:"explainer", name:"Cover", size:"post", variants:[["object","Object"],["photo","Photo"]], grid:true,
  fields:[{k:"headline",label:"Headline",type:"para",hint:"A clear claim, under ten words"},{k:"swipe",label:"Swipe prompt",type:"text"},
    {k:"object",label:"Object",type:"img",cats:["objects","icons"],only:["object"],fit:"contain"},{k:"photo",label:"Photo",type:"img",cats:["photos"],only:["photo"]}],
  sample:{headline:"[A clear claim about how factories will run]", swipe:"Swipe", object:img("objects/exploded-02"), photo:img("photos/valve-check-tablet",40)},
  html(d,v,g){
    let h = v==="photo" ? im("photo", d.photo, B(0,0,1080,760)) + shade(220) + logo(60,64,190,onPhoto) : im("object", d.object, B(270,160,540,580), {fit:"contain",ph:"[Object]"}) + logo(60,64,190);
    return h + zone("left:60px;right:60px;top:790px;bottom:133px;", tx("headline",d.headline,"disp",104)) + line("swipe", d.swipe, 1257, .7);
  }});
def({ id:"ex-statement", fam:"explainer", name:"Statement", size:"post", variants:[["text","Text"]], grid:true,
  fields:[{k:"text",label:"Statement",type:"para",hint:"One sentence, under twenty words"}],
  sample:{text:"[One sentence that states the problem plainly. Keep it under twenty words.]"},
  html(d){ return logo(60,64,190) + zone("left:60px;right:60px;top:200px;bottom:200px;", tx("text",d.text,"slab",96), {j:"center"}); }});
def({ id:"ex-body", fam:"explainer", name:"Body text", size:"post", variants:[["photo","With photo"],["text","Text only"]], grid:v=>v==="text",
  fields:[{k:"headline",label:"Headline",type:"text"},{k:"body",label:"Body",type:"para",rows:6,hint:"Two short paragraphs at most"},{k:"photo",label:"Photo",type:"img",cats:["photos","product"],only:["photo"]}],
  sample:{headline:"[Headline for this page]", body:"[Body text, two short paragraphs at most. Say what is true today, then what changes. Write it the way an engineer would explain it to a plant manager.]\n\n[Second paragraph with one concrete example from a real deployment.]", photo:img("photos/control-room-night")},
  html(d,v){ const ph=v==="photo";
    return logo(60,64,190) + tx("headline",d.headline,"title",80,"position:absolute;left:60px;top:190px;width:960px")
      + zone(`left:60px;width:900px;top:314px;bottom:${ph?620:120}px;`, tx("body",d.body,"textL",42,"opacity:.85"), {j:"flex-start"})
      + (ph ? im("photo", d.photo, B(60,769,960,461), {r:10}) : "");
  }});
def({ id:"ex-number", fam:"explainer", name:"Big number", size:"post", variants:[["number","Number"]], grid:false,
  fields:[{k:"number",label:"Number",type:"text",hint:"Short: 73%, 4x, £1.2m"},{k:"what",label:"What it measures",type:"para"},{k:"source",label:"Source",type:"text"},{k:"icon",label:"Icon",type:"img",cats:["icons","objects"],fit:"contain",optional:true}],
  sample:{number:"[73%]", what:"[What the number measures, in one line]", source:"Source: [Source, year]", icon:img("icons/bar-blocks")},
  html(d){ return logo(60,64,190) + im("icon", d.icon, B(700,170,320,320), {fit:"contain",ph:"[Icon]"})
    + zone("left:40px;right:40px;top:520px;bottom:100px;", tx("number",d.number,"big",340,"white-space:nowrap")+tx("what",d.what,"light",46,"margin-left:20px")+tx("source",d.source,"meta",22,"opacity:.6;margin:8px 0 0 20px"), {gap:18}); }});
def({ id:"ex-diagram", fam:"explainer", name:"How it works", size:"post", variants:[["layers","Layers"]], grid:false,
  fields:[{k:"headline",label:"Headline",type:"para"},{k:"layers",label:"Layers",type:"list",min:2,max:4,add:"Add a layer",item:[{k:"name",label:"Name",type:"text"},{k:"what",label:"What happens here",type:"para"},{k:"icon",label:"Icon",type:"img",cats:["icons","objects"],fit:"contain"}]}],
  sample:{headline:"[How it works, in one line]", layers:[{name:"Data",what:"[What happens at this layer, in one line]",icon:img("icons/server-stack")},{name:"Workflows",what:"[What happens at this layer, in one line]",icon:img("icons/layered-frame")},{name:"Agents",what:"[What happens at this layer, in one line]",icon:img("icons/cursor")}]},
  html(d){ const L=d.layers||[]; let cards = L.map((it,i)=>`${i?`<div style="${STY.light}font-size:46px;text-align:center;opacity:.6;line-height:1;flex:none">↓</div>`:""}<div class="card" style="position:relative;flex:1 1 0;min-height:0;max-height:230px;background:var(--card2);border-radius:10px;padding:34px 40px;display:flex;align-items:center;gap:28px"><div style="width:320px;flex:none">${cx("layers",String(i+1),"meta",22,"opacity:.6")}${tx(`layers.${i}.name`,it.name,"slab",60,"margin-top:4px")}</div>${tx(`layers.${i}.what`,it.what,"textL",28,"opacity:.75;flex:1")}<div style="width:150px;height:150px;flex:none;position:relative">${im(`layers.${i}.icon`,it.icon,B(0,0,150,150),{fit:"contain",ph:"[Icon]"})}</div></div>`).join("");
    return logo(60,64,190) + zone("left:60px;right:60px;top:190px;height:190px;", tx("headline",d.headline,"title",80), {j:"flex-start"}) + zone("left:60px;right:60px;top:414px;bottom:120px;", cards, {j:"flex-start",gap:8}); }});
def({ id:"ex-steps", fam:"explainer", name:"Three points", size:"post", variants:[["points","Points"]], grid:false,
  fields:[{k:"headline",label:"Headline",type:"para"},{k:"points",label:"Points",type:"list",min:2,max:4,add:"Add a point",item:[{k:"point",label:"Point",type:"text"},{k:"back",label:"Backed up by",type:"para"},{k:"icon",label:"Icon",type:"img",cats:["icons","objects"],fit:"contain"}]}],
  sample:{headline:"[Three things that change]", points:[{point:"[Point 1 in a few words]",back:"[One sentence that backs it up.]",icon:img("icons/gauge")},{point:"[Point 2 in a few words]",back:"[One sentence that backs it up.]",icon:img("icons/lock")},{point:"[Point 3 in a few words]",back:"[One sentence that backs it up.]",icon:img("icons/monitor-trend")}]},
  html(d){ const L=d.points||[]; const cards=L.map((it,i)=>`<div class="card" style="flex:1 1 0;min-height:0;max-height:262px;background:var(--card);border-radius:10px;padding:40px;display:flex;gap:40px;align-items:flex-start"><div style="width:80px;flex:none">${cx("points",String(i+1),"slab",64,"opacity:.6;line-height:1")}</div><div style="flex:1;min-width:0">${tx(`points.${i}.point`,it.point,"light",48)}${tx(`points.${i}.back`,it.back,"textL",30,"opacity:.75;margin-top:12px")}</div><div style="width:160px;height:160px;flex:none;position:relative">${im(`points.${i}.icon`,it.icon,B(0,0,160,160),{fit:"contain",ph:"[Icon]"})}</div></div>`).join("");
    return logo(60,64,190) + zone("left:60px;right:60px;top:190px;height:190px;", tx("headline",d.headline,"title",80), {j:"flex-start"}) + zone("left:60px;right:60px;top:406px;bottom:120px;", cards, {j:"flex-start",gap:20}); }});
def({ id:"ex-compare", fam:"explainer", name:"Before and after", size:"post", variants:[["cols","Two columns"]], grid:false,
  fields:[{k:"headline",label:"Headline",type:"para"},{k:"left",label:"Left label",type:"text"},{k:"right",label:"Right label",type:"text"},
    {k:"rows",label:"Lines",type:"list",min:2,max:4,add:"Add a line",item:[{k:"a",label:"Left",type:"text"},{k:"b",label:"Right",type:"text"}]}],
  sample:{headline:"[Before and after, side by side]", left:"[Today]", right:"[With Ferry]", rows:[{a:"[Line 1]",b:"[Line 1]"},{a:"[Line 2]",b:"[Line 2]"},{a:"[Line 3]",b:"[Line 3]"}]},
  html(d){ const R=d.rows||[]; const col=(side,x,bg)=>`<div class="a zone" data-fit style="${B(x,406,470,794)}background:${bg};border-radius:10px;padding:32px;box-sizing:border-box;display:flex;flex-direction:column;gap:0">${tx(side,d[side],"meta",22,"opacity:.7")}<div style="flex:1;display:flex;flex-direction:column;justify-content:space-around">${R.map((r,i)=>tx(`rows.${i}.${side==="left"?"a":"b"}`,side==="left"?r.a:r.b,"light",48)).join("")}</div></div>`;
    return logo(60,64,190) + zone("left:60px;right:60px;top:190px;height:190px;", tx("headline",d.headline,"title",80), {j:"flex-start"}) + col("left",60,"var(--card)") + col("right",550,"var(--card2)"); }});
def({ id:"ex-quote", fam:"explainer", name:"Quote", size:"post", variants:[["portrait","With portrait"],["text","Text only"]], grid:v=>v==="text",
  fields:[{k:"quote",label:"Quote",type:"para",hint:"One or two sentences, in their own words. Quote marks are added for you"},{k:"who",label:"Name, role, company",type:"text"},{k:"photo",label:"Portrait",type:"img",cats:["portraits","photos"],only:["portrait"]}],
  sample:{quote:"[A customer or engineer quote, one or two sentences, in their own words]", who:"[Name], [Role], [Company]", photo:img("portraits/sample-2",25)},
  html(d,v){ return logo(60,64,190) + (v==="portrait" ? im("photo", d.photo, B(60,447,180,180), {r:90, ph:"[ ]"}) : "")
    + zone("left:60px;right:60px;top:660px;bottom:120px;", cx("quote",quoted(d.quote),"slab",72)+tx("who",d.who,"meta",22,"opacity:.7;margin-top:16px"), {j:"flex-start"}); }});
def({ id:"ex-summary", fam:"explainer", name:"Summary", size:"post", variants:[["list","List"]], grid:false,
  fields:[{k:"headline",label:"Headline",type:"text"},{k:"items",label:"Takeaways",type:"list",min:2,max:4,add:"Add a takeaway",item:[{k:"text",label:"Takeaway",type:"text"}]}],
  sample:{headline:"[What to remember]", items:[{text:"[Takeaway 1, one line]"},{text:"[Takeaway 2, one line]"},{text:"[Takeaway 3, one line]"}]},
  html(d){ const L=d.items||[]; const cards=L.map((it,i)=>`<div class="card" style="flex:1 1 0;min-height:0;max-height:240px;background:var(--card);border-radius:10px;padding:36px 40px;display:flex;gap:40px;align-items:flex-start">${cx("items",String(i+1),"meta",22,"opacity:.6;width:60px;flex:none;margin-top:16px")}${tx(`items.${i}.text`,it.text,"light",60,"flex:1")}</div>`).join("");
    return logo(60,64,190) + tx("headline",d.headline,"title",80,"position:absolute;left:60px;top:190px;width:960px") + zone("left:60px;right:60px;top:340px;bottom:120px;", cards, {j:"flex-start",gap:20}); }});
def({ id:"ex-end", fam:"explainer", name:"End page", size:"post", variants:[["follow","Follow"]], grid:true,
  fields:[{k:"line",label:"Line",type:"text"},{k:"cta",label:"Button",type:"text"}],
  sample:{line:"Follow Ferry for more", cta:"deployferry.io"},
  html(d){ return logo(540,470,418,null,true) + `<div class="a" style="left:60px;top:617px;width:960px;text-align:center">${tx("line",d.line,"light",46)}</div>` + cta("cta", d.cta, 1000); }});

/* ---------- Single posts ---------- */
function headBlock(d, big, top){ // headline + one line + CTA, sitting above the CTA bar
  return zone(`left:60px;right:60px;top:${top}px;bottom:${d.cta!=null?200:120}px;`, tx("headline",d.headline,big?"disp":"title",big?100:80)+(d.sub!=null?tx("sub",d.sub,"text",34,"opacity:.75"):""), {gap:20}) + (d.cta!=null?cta("cta",d.cta,1172):"");
}
def({ id:"launch", fam:"posts", name:"Product launch", size:"post", variants:[["object","Object"],["screen","Screenshot"]], grid:false,
  fields:[{k:"headline",label:"Feature name, what it does",type:"para"},{k:"sub",label:"Who it is for",type:"text"},{k:"object",label:"Object",type:"img",cats:["objects"],only:["object"],fit:"contain"},{k:"screen",label:"Screenshot",type:"img",cats:["product","upload"],only:["screen"]},{k:"cta",label:"Button",type:"text"}],
  sample:{headline:"[Feature name, what it does]", sub:"[One line on who it is for]", object:img("objects/cutaway-05"), screen:img("product/operations-state-2",0,0), cta:"See it at deployferry.io"},
  html(d,v){ return logo(60,64,190) + (v==="object" ? im("object", d.object, B(160,170,760,600), {fit:"contain",ph:"[Object]"}) + headBlock(d,true,790) : im("screen", d.screen, B(60,170,960,620), {r:10, ph:"[Product screenshot]"}) + headBlock(d,false,830)); }});
def({ id:"blog", fam:"posts", name:"Blog promo", size:"post", variants:[["icon","Icon"],["photo","Photo"]], grid:false,
  fields:[{k:"headline",label:"Article title, as published",type:"para"},{k:"sub",label:"Why it matters",type:"text"},{k:"icon",label:"Icon",type:"img",cats:["icons","objects"],only:["icon"],fit:"contain"},{k:"photo",label:"Photo",type:"img",cats:["photos"],only:["photo"]},{k:"cta",label:"Button",type:"text"}],
  sample:{headline:"[Article title, as published]", sub:"[One line on why it matters to a plant manager]", icon:img("icons/document"), photo:img("photos/whiteboard-sketch"), cta:"Read it at deployferry.io"},
  html(d,v){ return logo(60,64,190) + (v==="icon" ? im("icon", d.icon, B(60,190,240,240), {fit:"contain",ph:"[Icon]"}) + headBlock(d,true,470) : im("photo", d.photo, B(60,170,960,600), {r:10}) + headBlock(d,false,830)); }});
def({ id:"quote", fam:"posts", name:"Quote", size:"post", variants:[["text","Text"],["photo","Photo and name"]], grid:v=>v==="text",
  fields:[{k:"quote",label:"Quote",type:"para",hint:"Quote marks are added for you"},{k:"name",label:"Name",type:"text"},{k:"role",label:"Role",type:"text"},{k:"photo",label:"Portrait",type:"img",cats:["portraits","photos"],only:["photo"]}],
  sample:{quote:"[A point of view, one or two sentences, in their own words]", name:"[First name Last name]", role:"[Role], Ferry", photo:img("portraits/sample-2",25)},
  html(d,v){ const t=v==="text"; return logo(60,64,190) + (t?"":im("photo", d.photo, B(60,170,420,520), {r:10, ph:"[Portrait]"}))
    + zone(`left:60px;right:60px;top:${t?300:730}px;bottom:60px;`, cx("quote",quoted(d.quote),t?"disp":"title",t?100:80)+`<div style="margin-top:32px">${tx("name",d.name,"light",46)}${tx("role",d.role,"meta",22,"opacity:.75;margin-top:8px")}</div>`, {gap:0}); }});
def({ id:"stat", fam:"posts", name:"Stat", size:"post", variants:[["number","Number"],["long","Long number"]], grid:false,
  fields:[{k:"number",label:"Number",type:"text",hint:"Number: 73%. Long number: a short phrase"},{k:"what",label:"What it measures",type:"para"},{k:"source",label:"Source",type:"text"},{k:"icon",label:"Icon",type:"img",cats:["icons","objects"],fit:"contain",optional:true}],
  sample:{number:"[73%]", what:"[What the number measures, in one line]", source:"Source: [Source, year]", icon:img("icons/monitor-trend")},
  html(d,v){ const n=v==="number"; return logo(60,64,190) + im("icon", d.icon, n?B(820,170,200,200):B(60,190,240,240), {fit:"contain",ph:"[Icon]"})
    + zone("left:60px;right:60px;top:470px;bottom:60px;", tx("number",d.number,n?"big":"disp",n?300:100,n?"white-space:nowrap":"")+tx("what",d.what,"light",46,"margin-top:12px")+tx("source",d.source,"meta",22,"opacity:.6;margin-top:28px"), {gap:0}); }});
def({ id:"milestone", fam:"posts", name:"Milestone", size:"post", variants:[["number","Number"],["news","Photo news"],["partner","Partnership"]], grid:v=>v==="number",
  fields:[{k:"number",label:"Number",type:"text",only:["number"]},{k:"headline",label:"Headline",type:"para"},{k:"sub",label:"Detail",type:"text",only:["news","partner"]},
    {k:"date",label:"Date",type:"text",only:["number"]},{k:"photo",label:"Photo",type:"img",cats:["photos"],only:["news"]},
    {k:"plogo",label:"Partner logo",type:"img",cats:["upload"],only:["partner"],fit:"contain",hint:"One colour, transparent background"},{k:"cta",label:"Button",type:"text",only:["news"]}],
  sample:{number:"[10]", headline:"[plants now run Ferry agents]", sub:"[One line with the detail]", date:"[Month year]", photo:img("photos/refinery-at-dusk",60), cta:"Read more at deployferry.io"},
  html(d,v){ let h=logo(60,64,190);
    if(v==="number") return h + zone("left:60px;right:60px;top:400px;bottom:60px;", tx("number",d.number,"big",300,"white-space:nowrap")+tx("headline",d.headline,"title",80,"margin-top:8px")+tx("date",d.date,"meta",22,"opacity:.6;margin-top:40px"), {gap:0});
    if(v==="news") return h + im("photo", d.photo, B(60,170,960,600), {r:10}) + headBlock({headline:d.headline, sub:d.sub, cta:d.cta}, false, 830);
    return h + logo(92,400,361) + `<div class="a" style="${B(500,401,80,84)}${STY.title}font-size:80px;text-align:center;opacity:.6">+</div>`
      + im("plogo", d.plogo, B(628,368,360,150), {fit:"contain", r:10, ph:"[Partner logo]", extra:"border:2px solid currentColor;box-sizing:border-box;padding:20px;"})
      + zone("left:60px;right:60px;top:700px;bottom:60px;", tx("headline",d.headline,"title",80)+tx("sub",d.sub,"text",34,"opacity:.75"), {gap:24});
  }});
def({ id:"screenshot", fam:"posts", name:"Product screenshot", size:"post", variants:[["standard","Standard"],["speaker","Speaker inset"]], grid:false,
  fields:[{k:"screen",label:"Screenshot",type:"img",cats:["product","upload"]},{k:"headline",label:"What this screen shows",type:"para"},{k:"sub",label:"The job it does",type:"text",only:["standard"]},
    {k:"who",label:"Name, role",type:"text",only:["speaker"]},{k:"photo",label:"Speaker",type:"img",cats:["portraits","photos"],only:["speaker"]}],
  sample:{screen:img("product/operations-state-1",0,0), headline:"[What this screen shows]", sub:"[One line on the job it does]", who:"[First name], [Role]", photo:img("portraits/sample-1",25)},
  html(d,v){ const s=v==="speaker"; return logo(60,64,190) + im("screen", d.screen, B(60,170,960,820), {r:10, ph:"[Product screenshot]"})
    + (s ? im("photo", d.photo, B(760,800,240,240), {r:120, ph:"[ ]", extra:"border:10px solid var(--bg);box-sizing:content-box;margin:-10px"}) : "")
    + zone(`left:60px;width:${s?660:960}px;top:1030px;bottom:60px;`, tx("headline",d.headline,"title",80)+(s?tx("who",d.who,"meta",22,"opacity:.75"):tx("sub",d.sub,"text",34,"opacity:.75")), {gap:20}); }});
def({ id:"ad", fam:"posts", name:"Paid ad", size:"post", variants:[["object","Object"],["photo","Site photo"]], grid:false,
  fields:[{k:"headline",label:"Headline",type:"para",hint:"Six words at most"},{k:"object",label:"Object",type:"img",cats:["objects"],only:["object"],fit:"contain"},{k:"photo",label:"Photo",type:"img",cats:["photos"],only:["photo"]},{k:"cta",label:"Button",type:"text"}],
  sample:{headline:"[Headline, six words at most]", object:img("objects/cutaway-11"), photo:img("photos/plant-hall-wide"), cta:"[Call to action]"},
  html(d,v){ return logo(60,64,190) + (v==="object" ? im("object", d.object, B(160,170,760,600), {fit:"contain",ph:"[Object]"}) + headBlock({headline:d.headline,cta:d.cta}, true, 790) : im("photo", d.photo, B(60,170,960,700), {r:10}) + headBlock({headline:d.headline,cta:d.cta}, false, 900)); }});

/* ---------- Single-role posts and field posts (Figma "Open roles posts" and "LinkedIn posts") ---------- */
const CREAM = "#F9F9EF", INKC = "#2B2C31";
// concentric rings around an object; they ripple when the page is set to move
function rings(cx, cy, o){ o=o||{}; const W=o.w||1080, H=o.h||1350;
  const R=[[728,500],[1064,731],[1400,963],[1734,1192],[2072,1424]];
  return `<svg class="a rings" style="${B(o.x||0,o.y||0,W,H)}" viewBox="0 0 ${W} ${H}" aria-hidden="true">${R.map(([w,h],i)=>`<ellipse class="rg" style="animation-delay:${(i*.3-3.2).toFixed(2)}s" cx="${cx}" cy="${cy}" rx="${w/2}" ry="${h/2}" fill="none" stroke="currentColor" stroke-opacity=".22" stroke-width="2"/>`).join("")}</svg>`;
}
const RF = {
  title:{k:"title", label:"Role", type:"para"},
  cities:{k:"cities", label:"Cities", type:"text", hint:"Separate with commas"},
  object:{k:"object", label:"Object", type:"img", cats:["objects","icons"], fit:"contain"},
  url:{k:"url", label:"Link line", type:"text"}
};
const onCard = `color:${INKC};`;
def({ id:"role-order", fam:"hiring", name:"Work order", size:"post", motion:true, variants:[["plain","Object"],["rings","Object and rings"]], grid:false,
  card:INKC, pad:82,
  fields:[{k:"lead",label:"Line above the role",type:"text"}, RF.title, RF.object,
    {k:"l1",label:"First label",type:"text"},{k:"v1",label:"First detail",type:"text"},{k:"l2",label:"Second label",type:"text"},{k:"v2",label:"Second detail",type:"text"}, RF.url],
  vsample:{rings:{object:img("objects/gpu-server")}},
  sample:{lead:"We’re hiring a", title:"Applied AI Scientist", object:img("objects/edge-computer"), l1:"Sites", v1:"London, New York", l2:"Team", v2:"Engineering", url:"careers.deployferry.io"},
  html(d,v){
    let h = `<div class="a" style="${B(26,27,1029,1296)}background:${CREAM};border-radius:6px;overflow:hidden;${onCard}">${v==="rings"?rings(515,732):""}</div>`;
    h += logo(860,72,147,INKC);
    h += `<div class="a" style="left:82px;top:82px;width:700px;${onCard}">${tx("lead",d.lead,"meta",22)}</div>`;
    h += zone(`left:78px;width:815px;top:106px;height:200px;${onCard}`, tx("title",d.title,"slab",90), {j:"flex-start", gap:0});
    h += im("object", d.object, v==="rings"?B(215,474,620,438):B(181,377,718,597), {fit:"contain", ph:"[Object]", float:true});
    h += `<div class="a" style="left:82px;top:1122px;width:480px;${onCard}">${tx("l1",d.l1,"meta",22,"opacity:.6")}${tx("v1",d.v1,"slab",36,"margin-top:12px")}</div>`;
    h += `<div class="a" style="left:606px;top:1122px;width:400px;${onCard}">${tx("l2",d.l2,"meta",22,"opacity:.6")}${tx("v2",d.v2,"slab",36,"margin-top:12px")}</div>`;
    h += `<div class="a" style="left:82px;top:1254px;width:600px;${onCard}">${tx("url",d.url,"meta",22)}</div>`;
    return h;
  }});
def({ id:"role-look", fam:"hiring", name:"Ferry is looking for", size:"post", motion:true, variants:[["object","Object"]], grid:true,
  fields:[{k:"lead",label:"Line at the top",type:"text"}, RF.title, RF.object, RF.cities, RF.url],
  sample:{lead:"is looking for", title:"Forward Deployed Engineer", object:img("objects/field-case"), cities:"London, New York, Toronto", url:"careers.deployferry.io"},
  html(d){
    return `<div class="a" style="left:60px;top:46px;width:960px;display:flex;align-items:baseline;gap:.26em;${STY.slab}${fs(58)}"><span>Ferry</span>${tx("lead",d.lead,"light",58,"opacity:.6")}</div>`
      + im("object", d.object, B(178,199,723,825), {fit:"contain", ph:"[Object]", float:true})
      + zone("left:60px;width:760px;top:1000px;bottom:60px;", tx("title",d.title,"slab",64), {gap:0})
      + `<div class="a" style="left:800px;width:220px;top:1080px;height:166px;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-end">${cities("cities",d.cities,"flex-direction:column;align-items:flex-end;gap:12px;opacity:.85")}</div>`
      + `<div class="a" style="left:620px;top:1268px;width:400px;text-align:right">${tx("url",d.url,"meta",22,"opacity:.85")}</div>`;
  }});
def({ id:"role-list", fam:"hiring", name:"We’re hiring, every role", size:"post", motion:true, variants:[["object","Object"]], grid:false,
  fields:[{k:"headline",label:"Headline",type:"text"},{k:"sub",label:"Line under it",type:"para"},
    {k:"roles",label:"Roles",type:"list",min:1,max:6,add:"Add a role",item:[{k:"title",label:"Role",type:"text"},{k:"cities",label:"Cities",type:"text",hint:"Separate with commas"}]},
    RF.object, {k:"apply",label:"Apply line",type:"text"}],
  sample:{headline:"We’re hiring", sub:"The applied AI laboratory for industrial operations. Open now in London, New York and Toronto.", object:img("objects/gpu-server-cutaway"), apply:"Apply at careers.deployferry.io",
    roles:[{title:"Forward Deployed Engineer",cities:"London, New York, Toronto"},{title:"Forward Deployed Strategist",cities:"London, New York, Toronto"},{title:"Applied AI Scientist",cities:"London, New York"},{title:"Frontend Engineer",cities:"London, New York"},{title:"Platform Engineer",cities:"London, New York"}]},
  html(d){
    const R = d.roles||[];
    const cards = R.map((r,i)=>`<div class="card" style="flex:1 1 0;min-height:0;max-height:180px;background:${CREAM};${onCard}border-radius:6px;padding:0 48px;display:flex;flex-direction:column;justify-content:center;gap:12px">${tx(`roles.${i}.title`,r.title,"textM",34)}${cities(`roles.${i}.cities`,r.cities,"gap:8px 30px;opacity:.55","letter-spacing:.01em")}</div>`).join("");
    return `<div class="a" style="left:56px;top:46px;width:700px">${tx("headline",d.headline,"slab",64)}</div>` + logo(826,71,190)
      + `<div class="a" style="left:60px;top:160px;width:617px">${tx("sub",d.sub,"sans",26,"opacity:.85")}</div>`
      + zone("left:56px;right:64px;top:271px;bottom:147px;", cards, {j:"flex-start", gap:8})
      + im("object", d.object, B(540,703,770,623), {fit:"contain", ph:"[Object]", float:true})
      + `<div class="a" style="left:60px;top:1250px;width:440px;display:flex;align-items:flex-end;gap:14px">${tx("apply",d.apply,"meta",22)}<span style="${STY.meta}">→</span></div>`;
  }});
def({ id:"role-object", fam:"hiring", name:"One role, one object", size:"post", motion:true, variants:[["object","Object"],["tall","Tall object"]], grid:false,
  fields:[RF.title,{k:"sub",label:"Line under it",type:"text",optional:true}, RF.cities, RF.object, {k:"apply",label:"Apply line",type:"text"}],
  sample:{title:"Platform Engineer", sub:"Data Infrastructure & Edge Compute", cities:"London, New York", object:img("objects/edge-computer-rail"), apply:"Apply at careers.deployferry.io"},
  html(d,v){ const tall = v==="tall";
    return rings(540,712) + logo(60,64,190)
      + `<div class="a" style="left:470px;width:550px;top:76px;display:flex;justify-content:flex-end">${cities("cities",d.cities,"justify-content:flex-end;opacity:.75")}</div>`
      + im("object", d.object, tall?B(290,226,500,734):B(196,318,685,618), {fit:"contain", ph:"[Object]", float:true})
      + zone("left:60px;right:60px;top:940px;bottom:133px;", tx("title",d.title,"slab",80,"letter-spacing:0;line-height:1.29")+(d.sub?tx("sub",d.sub,"light",46,"opacity:.6;letter-spacing:-.02em;line-height:1.28"):""), {gap:0})
      + line("apply", d.apply, 1264);
  }});
def({ id:"role-is", fam:"hiring", name:"Ferry is hiring", size:"post", motion:true, variants:[["object","Object"]], grid:false,
  fields:[{k:"lead",label:"Line next to the logo",type:"text"}, RF.title, RF.cities, RF.object, RF.url],
  sample:{lead:"is hiring", title:"Applied AI Scientist", cities:"London, New York", object:img("objects/gpu-server"), url:"careers.deployferry.io"},
  html(d){
    return rings(540,712) + logo(60,66,190)
      + `<div class="a" style="left:278px;top:68px;width:600px">${tx("lead",d.lead,"sans",34,"opacity:.6;line-height:1.2")}</div>`
      + im("object", d.object, B(206,423,645,455), {fit:"contain", ph:"[Object]", float:true})
      + zone("left:60px;right:60px;top:960px;bottom:131px;", tx("title",d.title,"slab",80,"letter-spacing:0;line-height:1.29"), {gap:0})
      + `<div class="a" style="left:60px;top:1262px;width:540px">${cities("cities",d.cities,"opacity:.75")}</div>`
      + `<div class="a" style="left:560px;top:1264px;width:460px;display:flex;justify-content:flex-end;gap:14px;opacity:.85">${tx("url",d.url,"meta",22)}<span style="${STY.meta}">→</span></div>`;
  }});
def({ id:"field-quote", fam:"posts", name:"Full photo and quote", size:"post", variants:[["panel","Quote panel"]], grid:false,
  fields:[{k:"quote",label:"Quote",type:"para",hint:"Quote marks are added for you"},{k:"who",label:"Who said it",type:"text"},{k:"photo",label:"Photo",type:"img",cats:["photos","portraits"]}],
  sample:{quote:"[A line from someone on site, in their own words]", who:"[Role, site]", photo:img("photos/control-room-day",35)},
  html(d){
    return im("photo", d.photo, B(0,0,1080,1350), {ph:"[Photo]"})
      + `<div class="a" style="${B(22,897,1037,439)}background:var(--bg);border-radius:6px"></div>`
      + zone("left:60px;width:800px;top:926px;height:210px;", cx("quote",quoted(d.quote),"slab",52), {j:"flex-start",gap:0})
      + `<div class="a" style="left:60px;top:1234px;width:560px">${tx("who",d.who,"meta",22,"opacity:.75")}</div>`
      + logo(828,1242,190);
  }});
def({ id:"half-photo", fam:"posts", name:"Line over a photo", size:"post", variants:[["half","Half and half"]], grid:false,
  fields:[{k:"line",label:"The line",type:"para"},{k:"who",label:"Who said it, or where",type:"text"},{k:"photo",label:"Photo",type:"img",cats:["photos","portraits"]}],
  sample:{line:"[One sentence people remember, in plain words]", who:"[Role, site]", photo:img("photos/control-room-night",45)},
  html(d){
    return zone("left:60px;right:80px;top:44px;height:420px;", tx("line",d.line,"slab",64)+tx("who",d.who,"meta",22,"opacity:.75;margin-top:30px"), {j:"flex-start",gap:0})
      + logo(60,528,190) + im("photo", d.photo, B(0,652,1080,698), {ph:"[Photo]"});
  }});
def({ id:"illustration", fam:"posts", name:"Line and illustration", size:"post", motion:true, variants:[["framed","Illustration"],["bleed","Big illustration and link"]], grid:false,
  fields:[{k:"line",label:"The line",type:"para"},{k:"who",label:"Who said it, or where",type:"text"},{k:"object",label:"Illustration",type:"img",cats:["objects"],fit:"contain"},{k:"cta",label:"Link line",type:"text",only:["bleed"]}],
  sample:{line:"[One sentence people remember, in plain words]", who:"[Role, site]", object:img("objects/cutaway-05"), cta:"Read the case study"},
  html(d,v){ const b = v==="bleed";
    let h = zone(`left:60px;right:80px;top:44px;height:${b?300:250}px;`, tx("line",d.line,"slab",b?64:54)+tx("who",d.who,"meta",22,"opacity:.75;margin-top:26px"), {j:"flex-start",gap:0});
    if(!b) return h + im("object", d.object, B(66,320,948,900), {fit:"contain", ph:"[Illustration]", float:true}) + logo(64,1248,190);
    return h + im("object", d.object, B(-52,347,1185,1185), {fit:"contain", ph:"[Illustration]", float:true})
      + `<div class="a" style="${B(37,1212,1006,98)}background:${CREAM};${onCard}border-radius:8px;display:flex;align-items:center;justify-content:space-between;padding:0 50px 0 38px;box-sizing:border-box">${tx("cta",d.cta,"meta",22)}<div class="logo" style="width:172px;flex:none">${window.PB_LOGO||""}</div></div>`;
  }});

/* ---------- Link previews ---------- */
def({ id:"careers-link", fam:"links", name:"Careers link preview", size:"link630", variants:[["object","Object"],["photo","Photo"]], grid:v=>v==="object",
  fields:[{k:"headline",label:"Headline",type:"text"},{k:"sub",label:"Line under it",type:"para"},{k:"object",label:"Object",type:"img",cats:["objects"],only:["object"],fit:"contain"},{k:"photo",label:"Photo",type:"img",cats:["photos"],only:["photo"]}],
  sample:{headline:"Careers at Ferry", sub:"10 open roles in London, New York and Toronto", object:img("objects/field-case"), photo:img("photos/site-visit",40)},
  html(d,v,g){ const o=v==="object"; return (o?grid(g,{y:-870,w:1200,h:1500,op:.55*.3}) + im("object", d.object, B(730,105,420,420), {fit:"contain",ph:"[Object]"}) : im("photo", d.photo, B(640,0,560,630)))
    + logo(60,60,190) + zone(`left:60px;width:${o?640:520}px;top:140px;bottom:60px;`, tx("headline",d.headline,"slab",96)+tx("sub",d.sub,"textL",34,"opacity:.8"), {j:"center",gap:20}); }});
def({ id:"job-link", fam:"links", name:"Job link preview", size:"link", variants:[["object","Object"],["photo","Photo"]], grid:v=>v==="object",
  fields:[{k:"title",label:"Role",type:"para"},{k:"cities",label:"Cities",type:"text",hint:"Separate with commas"},{k:"object",label:"Object",type:"img",cats:["objects","icons"],only:["object"],fit:"contain"},{k:"photo",label:"Photo",type:"img",cats:["photos"],only:["photo"]}],
  sample:{title:"[Role title]", cities:"London, New York", object:img("objects/figure-rack"), photo:img("photos/control-room-day")},
  html(d,v,g){ const o=v==="object"; return (o?grid(g,{y:-873,w:1200,h:1500,op:.55*.3}) + im("object", d.object, B(740,110,400,400), {fit:"contain",ph:"[Object]"}) : im("photo", d.photo, B(640,0,560,627)))
    + logo(60,60,190) + zone(`left:60px;width:${o?640:540}px;top:150px;bottom:66px;`, tx("title",d.title,"slab",88)+cities("cities",d.cities,"margin-top:20px"), {gap:0}); }});

/* ------------------------------------------------------------------ build your own
   A page made of rows. Each row splits into columns, each column holds a stack of blocks
   (title, text, label, photo, object, number, quote, button). Sizes, margins, type and
   colours all come from the guide, so anything people build still looks like Ferry. */
const FREE_SIZES = {
  post:  {k:1,   pad:60, logo:190, lg:56},
  square:{k:.92, pad:60, logo:180, lg:48},
  link:  {k:.62, pad:56, logo:160, lg:36},
  wide:  {k:1.05,pad:80, logo:220, lg:56}
};
const COLS = {"1":"1fr","2":"1fr 1fr","3":"1fr 1fr 1fr","4":"1fr 1fr 1fr 1fr","1-2":"1fr 2fr","2-1":"2fr 1fr"};
const NCOL = {"1":1,"2":2,"3":3,"4":4,"1-2":2,"2-1":2};
const BLOCKS = {
  title: {name:"Title",  sizes:{S:48,M:64,L:84,XL:104}, def:"L"},
  text:  {name:"Text",   sizes:{S:30,M:38,L:46}, def:"M"},
  label: {name:"Label",  sizes:{S:22,M:28}, def:"S"},
  image: {name:"Photo"},
  object:{name:"Object or icon", sizes:{S:.45,M:.65,L:.85,XL:1}, def:"XL"},
  stat:  {name:"Number", sizes:{M:140,L:200,XL:260}, def:"L"},
  quote: {name:"Quote",  sizes:{M:48,L:62}, def:"M"},
  button:{name:"Button"}
};
const BLOCK_NEW = {
  title:()=>({t:"title", text:"[Headline]", size:"L"}),
  text:()=>({t:"text", text:"[A sentence or two that says more]", size:"M"}),
  label:()=>({t:"label", text:"[Label]", size:"S"}),
  image:()=>({t:"image", img:null}),
  object:()=>({t:"object", img:null, size:"L"}),
  stat:()=>({t:"stat", num:"[Number]", text:"[What it measures]", size:"L"}),
  quote:()=>({t:"quote", text:"“[What they said, in their words]”", name:"[Name, role]", size:"M"}),
  button:()=>({t:"button", text:"[deployferry.io]"})
};
const hasMedia = row => (row.cells||[]).some(c => (c.items||[]).some(it => it.t==="image"||it.t==="object"));

/* one block (title, text, photo...) at type scale k; used by "build your own" rows and by blocks added to templates */
function blockHTML(it, p, k, kk, center, bleed){
  const sz = (BLOCKS[it.t]||{}).sizes, n = sz ? (sz[it.size]||sz[BLOCKS[it.t].def]) * k : 0;
  const wrap = inner => `<div class="fb" data-b="${p}" style="min-width:0;${center?"":"align-self:stretch;"}">${inner}</div>`;
  if(it.t==="title") return wrap(tx(p+".text", it.text, "disp", n));
  if(it.t==="text") return wrap(tx(p+".text", it.text, "textL", n, "opacity:.8"));
  if(it.t==="label") return wrap(tx(p+".text", it.text, "meta", 22, fs(n)+"opacity:.72"));
  if(it.t==="stat") return wrap(tx(p+".num", it.num, "big", n) + tx(p+".text", it.text, "text", 30*kk, "opacity:.8;margin-top:"+Math.round(14*kk)+"px"));
  if(it.t==="quote") return wrap(tx(p+".text", it.text, "light", n) + tx(p+".name", it.name, "meta", 22, fs(22*kk)+"opacity:.72;margin-top:"+Math.round(26*kk)+"px"));
  if(it.t==="button") return `<div class="fb" data-b="${p}" style="align-self:${center?"center":"flex-start"};background:var(--ctaBg);color:var(--ctaFg);border-radius:10px;height:${Math.round(88*kk)}px;padding:0 ${Math.round(40*kk)}px;display:flex;align-items:center;gap:14px">${tx(p+".text", it.text, "meta", 22, fs(22*kk)+"white-space:nowrap")}<span style="${STY.meta}${fs(22*kk)}">→</span></div>`;
  if(it.t==="image"||it.t==="object"){
    const o = it.t==="object", f = o ? (BLOCKS.object.sizes[it.size]||1) : 1, pc = Math.round(f*100);
    const box = f < 1 ? `position:relative;left:auto;top:auto;flex:none;width:${pc}%;height:${pc}%;min-height:0;margin:auto` : "position:relative;left:auto;top:auto;flex:1;min-height:0;width:100%";
    return `<div class="fb" data-b="${p}" style="flex:1 1 0;min-height:0;display:flex;align-self:stretch">` + im(p+".img", it.img, "", {fit:o?"contain":"cover", ph:o?"[Object]":"[Photo]", r:(bleed||o)?0:8, extra:box}) + `</div>`;
  }
  return "";
}
function itemFields(it, p){
  const nm = (BLOCKS[it.t]||{}).name || "Block";
  if(it.t==="image") return [{k:p+".img", label:"Photo", type:"img", cats:["photos","product","portraits"]}];
  if(it.t==="object") return [{k:p+".img", label:"Object or icon", type:"img", cats:["objects","icons"], fit:"contain"}];
  const out = [];
  if(it.t==="stat") out.push({k:p+".num", label:"Number", type:"text"});
  out.push({k:p+".text", label:nm, type:it.t==="text"||it.t==="quote"?"para":"text"});
  if(it.t==="quote") out.push({k:p+".name", label:"Name and role", type:"text"});
  return out;
}
const TYPE_K = {post:1, square:.92, link:.62, link630:.62, wide:1.05};
function freeHTML(sizeKey){
  const S = SIZES[sizeKey], F = FREE_SIZES[sizeKey], W = S.w, H = S.h, k = F.k, kk = Math.max(.62, k);
  return function(d, v, g){
    const rows = d.rows||[], pad = F.pad, lw = F.logo, lh = Math.round(lw*.215);
    const lp = d.logo||"tl", top = lp[0]==="t", center = d.align==="center";
    const T0 = top ? pad + lh + F.lg : pad, B0 = top ? pad : pad + lh + F.lg;
    const first = rows[0], last = rows[rows.length-1];
    const photoTop = top && first && first.bleed && hasMedia(first), photoBot = !top && last && last.bleed && hasMedia(last);
    const J = {top:"flex-start", middle:"center", bottom:"flex-end"}[d.valign||"top"];
    let h = "";
    const rowsHTML = rows.map((row, R) => {
      const L = COLS[row.cols]||"1fr", n = NCOL[row.cols]||1, fill = hasMedia(row) || row.fill;
      const cells = (row.cells||[]).slice(0, n);
      while(cells.length < n) cells.push({items:[]});
      let st = `display:grid;grid-template-columns:${L};column-gap:${Math.round(24*kk)}px;min-width:0;`;
      st += fill ? `flex:${row.grow||1} 1 0;min-height:0;` : "flex:none;";
      if(row.bleed){ st += `margin-left:-${pad}px;margin-right:-${pad}px;`; if(R===0) st += `margin-top:-${T0}px;`; if(R===rows.length-1) st += `margin-bottom:-${B0}px;`; }
      const inner = cells.map((c, C) => {
        const items = c.items||[], base = `rows.${R}.cells.${C}`;
        const media = items.some(it => it.t==="image"||it.t==="object");
        let cs = `display:flex;flex-direction:column;gap:${Math.round(18*kk)}px;min-width:0;min-height:0;justify-content:${media?"flex-start":(fill?J:"flex-start")};`;
        if(center) cs += "align-items:center;text-align:center;";
        if(c.box) cs += `background:var(--card);border-radius:10px;padding:${Math.round(34*kk)}px ${Math.round(38*kk)}px;`;
        if(!items.length) return `<div class="fc" data-c="${base}" style="${cs}"><button type="button" class="fadd ed-only" data-add="${R}.${C}" style="flex:1;align-self:stretch;width:100%;min-height:${Math.round(110*kk)}px;font:600 ${Math.round(26*kk)}px/1.2 system-ui,sans-serif">+ Add</button></div>`;
        return `<div class="fc${c.box?" boxed":""}" data-c="${base}" style="${cs}">` + items.map((it, I) => blockHTML(it, `${base}.items.${I}`, k, kk, center, row.bleed)).join("") + `</div>`;
      }).join("");
      return `<div class="fr${fill?" fill":""}" data-r="${R}" style="${st}">${inner}</div>`;
    }).join("");
    if(photoTop) h += `<div class="a" style="${B(0,0,W,Math.round(H*.2))}background:linear-gradient(rgba(20,20,22,.5),rgba(20,20,22,0));z-index:1;pointer-events:none"></div>`;
    h += `<div class="a zone" data-fit style="left:${pad}px;right:${pad}px;top:${T0}px;bottom:${B0}px;display:flex;flex-direction:column;justify-content:${J};gap:${Math.round(28*kk)}px">${rowsHTML}</div>`;
    const lx = lp[1]==="l" ? pad : lp[1]==="r" ? W - pad - lw : W/2, ly = top ? pad + 4 : H - pad - lh;
    h += `<div style="position:absolute;inset:0;z-index:2;pointer-events:none">${logo(lx, ly, lw, (photoTop||photoBot) ? onPhoto : null, lp[1]==="c")}</div>`;
    return h;
  };
}
function freeFields(d){
  const out = [];
  (d.rows||[]).forEach((row, R) => (row.cells||[]).slice(0, NCOL[row.cols]||1).forEach((c, C) => (c.items||[]).forEach((it, I) => out.push(...itemFields(it, `rows.${R}.cells.${C}.items.${I}`)))));
  return out;
}
/* ready-made starting layouts; each is a function of the size so wide formats sit side by side */
const B_ = (t, o) => Object.assign(BLOCK_NEW[t](), o||{});
const cell = (items, box) => ({items, box:!!box});
const rowOf = (cols, cells, o) => Object.assign({cols, cells}, o||{});
const FREE_PRESETS = [
  {id:"headline-photo", name:"Photo and headline", make:wide => wide
    ? {logo:"tl", valign:"bottom", rows:[rowOf("2-1",[cell([B_("title",{size:"L"}),B_("text",{size:"S"})]), cell([B_("image",{img:img("photos/control-room-day")})])])]}
    : {logo:"tl", valign:"bottom", rows:[rowOf("1",[cell([B_("image",{img:img("photos/machine-hall")})])],{bleed:true}), rowOf("1",[cell([B_("title"),B_("text",{size:"S"})])])]}},
  {id:"statement", name:"One strong line", make:wide => ({logo:"tl", valign:"middle", rows:[rowOf("1",[cell([B_("label"),B_("title",{size:"XL", text:"[One sentence people remember]"})])]), rowOf("1",[cell([B_("button")])])]})},
  {id:"two-cols", name:"Two columns", make:wide => ({logo:"tl", valign:"top", rows:[rowOf("1",[cell([B_("title",{size:"M"})])]), rowOf("2",[cell([B_("image",{img:img("photos/workshop-planning")})]), cell([B_("text",{size:"S"}), B_("text",{size:"S", text:"[Another sentence or two]"})])])]})},
  {id:"three-cards", name:"Three cards", make:wide => ({logo:"tl", valign:"top", rows:[rowOf("1",[cell([B_("title",{size:"M"})])]), rowOf("3",[1,2,3].map(n => cell([B_("object",{img:img(["icons/gauge","icons/lock","icons/server-stack"][n-1])}), B_("title",{size:"S", text:"[Point "+n+"]"}), B_("text",{size:"S", text:"[One line about it]"})], true)))]})},
  {id:"four-numbers", name:"Four numbers", make:wide => ({logo:"tl", valign:"top", rows:wide
    ? [rowOf("1",[cell([B_("title",{size:"M"})])]), rowOf("4",[1,2,3,4].map(() => cell([B_("stat",{size:"M"})], true)), {fill:true})]
    : [rowOf("1",[cell([B_("title",{size:"M"})])]), rowOf("2",[cell([B_("stat",{size:"M"})],true), cell([B_("stat",{size:"M"})],true)],{fill:true}), rowOf("2",[cell([B_("stat",{size:"M"})],true), cell([B_("stat",{size:"M"})],true)],{fill:true})]})},
  {id:"photo-grid", name:"Photo grid", make:wide => ({logo:"tl", valign:"top", rows:[rowOf("2",[cell([B_("image",{img:img("photos/floor-briefing")})]), cell([B_("image",{img:img("photos/site-walk-team")})])]), rowOf(wide?"2-1":"1",[cell([B_("title",{size:"M"})])].concat(wide?[cell([])]:[]))]})},
  {id:"object-number", name:"Object and number", make:wide => ({logo:"tl", valign:"bottom", rows:[rowOf("1",[cell([B_("object",{img:img("objects/field-case")})])]), rowOf("1",[cell([B_("stat"), ])])]})},
  {id:"quote", name:"Quote", make:wide => ({logo:"bl", valign:"middle", rows:[rowOf("1",[cell([B_("quote",{size:"L"})])])]})},
  {id:"empty", name:"Empty page", make:wide => ({logo:"tl", valign:"top", rows:[rowOf("1",[cell([])])]})}
];
[["post","free","Your own layout"],["square","free-square","Your own layout, square"],["link","free-link","Your own link preview"],["wide","free-wide","Your own 16:9"]].forEach(([size, id, name]) => def({
  id, fam:"free", name, size, free:true, variants:[["free","Free"]], grid:false,
  fields:freeFields, sample:FREE_PRESETS[0].make(size==="link"||size==="wide"),
  html:freeHTML(size)
}));
const FREE_FORMATS = [["post","free","4:5 post","Best in the feed"],["square","free-square","Square","1080 × 1080"],["link","free-link","Link preview","1200 × 627"],["wide","free-wide","16:9","Slides and screens"]];

/* ------------------------------------------------------------------ families and starting points */
const FAMILIES = [
  ["hiring","Hiring"],["people","People"],["events","Events"],["explainer","Explainer carousel"],["posts","Single posts"],["links","Link previews"]
];
const pg = (tpl, variant, data) => ({tpl, v:variant, d:data||null});
const STARTERS = [
  {id:"roles", fam:"hiring", name:"All roles, team by team", desc:"Every open role, team by team, with an apply page", pages:[
    pg("roles-cover","photo"),
    pg("roles-team","photo"),
    pg("roles-team","icon",{team:"Engineering", icon:img("icons/server-stack"), apply:"Apply at careers.deployferry.io", photo:img("photos/control-room-night"), roles:[
      {title:"Applied AI Scientist",line:"",cities:"London, New York"},{title:"Applied AI Engineer",line:"",cities:"London, New York"},
      {title:"Platform Engineer",line:"Data Infrastructure & Edge Compute",cities:"London, New York"},{title:"Platform Engineer",line:"Systems and Security",cities:"London, New York"},
      {title:"Frontend Engineer",line:"",cities:"London, New York"}]}),
    pg("roles-team","photo",{team:"Commercial", photo:img("photos/workshop-planning",40), icon:img("icons/monitor-trend"), apply:"Apply at careers.deployferry.io", roles:[
      {title:"Account Executive",line:"Own the market. Close the deals that put AI on the factory floor.",cities:"New York"},
      {title:"Sales Development Representative",line:"Be the first conversation that brings industrial AI into the world’s factories.",cities:"New York"},
      {title:"Founding Content Marketing Lead",line:"Ferry is changing how factories run. Tell the story, and build the function that tells it.",cities:"New York"}]}),
    pg("roles-apply","icon")]},
  {id:"role-order", fam:"hiring", name:"One role on a card", desc:"One role, its sites and team, on a card", pages:[pg("role-order","plain")]},
  {id:"role-look", fam:"hiring", name:"One role and its cities", desc:"One role, one object and the cities", pages:[pg("role-look","object")]},
  {id:"role-list", fam:"hiring", name:"All roles on one page", desc:"Every open role on one page", pages:[pg("role-list","object")]},
  {id:"role-object", fam:"hiring", name:"One role under a big object", desc:"A big role title under a Ferry object", one:true, pages:[pg("role-object","object")]},
  {id:"role-is", fam:"hiring", name:"One role next to the logo", desc:"The role, its cities and an object", pages:[pg("role-is","object")]},
  {id:"role-founding", fam:"hiring", name:"Founding team role", desc:"A tall object and the team it joins", one:true, pages:[pg("role-object","tall",{title:"Sales Development Rep", sub:"Founding Team", cities:"[Location]", object:img("objects/field-radio")})]},
  {id:"welcome", fam:"people", name:"Welcome a new joiner", desc:"Their portrait, their name, big", pages:[pg("welcome","room")]},
  {id:"cohort-welcome", fam:"people", name:"Welcome a cohort", desc:"Two to four people who joined this month", pages:[pg("cohort-welcome","grid")]},
  {id:"cohort", fam:"hiring", name:"FDE cohort intake", desc:"The next FDE cohort and its dates", pages:[pg("cohort","object")]},
  {id:"team-moment", fam:"people", name:"Team moment", desc:"Two to four photos and one line", pages:[pg("team-moment","photos")]},
  {id:"meet", fam:"events", name:"Meet us at an event", desc:"Dates, city and where to find us", pages:[pg("meet","object")]},
  {id:"speaker", fam:"events", name:"Speaker card", desc:"Talk title, speaker and slot", pages:[pg("speaker","left")]},
  {id:"speaker-wide", fam:"events", name:"Speaker card 16:9", desc:"For event screens and slides", pages:[pg("speaker-wide","right")]},
  {id:"explainer", fam:"explainer", name:"Explainer carousel", desc:"Ten pages: claim, problem, how it works, proof, close", pages:[
    pg("ex-cover","object"),pg("ex-statement","text"),pg("ex-body","photo"),pg("ex-number","number"),pg("ex-diagram","layers"),pg("ex-steps","points"),pg("ex-compare","cols"),pg("ex-quote","portrait"),pg("ex-summary","list"),pg("ex-end","follow")]},
  {id:"field-quote", fam:"posts", name:"Full photo and quote", desc:"A photo from the field and what they said", pages:[pg("field-quote","panel")]},
  {id:"half-photo", fam:"posts", name:"Line over a photo", desc:"One sentence on top, a photo underneath", pages:[pg("half-photo","half")]},
  {id:"illustration", fam:"posts", name:"Line and illustration", desc:"One sentence and a Ferry illustration", pages:[pg("illustration","framed")]},
  {id:"launch", fam:"posts", name:"Product launch", desc:"A feature, what it does, who it is for", pages:[pg("launch","object")]},
  {id:"blog", fam:"posts", name:"Blog promo", desc:"An article, as published", pages:[pg("blog","icon")]},
  {id:"quote", fam:"posts", name:"Quote", desc:"A point of view in someone’s own words", pages:[pg("quote","text")]},
  {id:"stat", fam:"posts", name:"Stat", desc:"One number and what it measures", pages:[pg("stat","number")]},
  {id:"milestone", fam:"posts", name:"Milestone or news", desc:"A number, a photo story or a partnership", pages:[pg("milestone","number")]},
  {id:"screenshot", fam:"posts", name:"Product screenshot", desc:"A screen and the job it does", pages:[pg("screenshot","standard")]},
  {id:"ad", fam:"posts", name:"Paid ad", desc:"Six words and a call to action", pages:[pg("ad","object")]},
  {id:"careers-link", fam:"links", name:"Careers link preview", desc:"1200 × 630, for careers.deployferry.io", pages:[pg("careers-link","object")]},
  {id:"job-link", fam:"links", name:"Job link preview", desc:"1200 × 627, one per role", pages:[pg("job-link","object")]}
];

window.PBT = { GROUNDS, SIZES, T, BYID:Object.fromEntries(T.map(t=>[t.id,t])), FAMILIES, STARTERS, esc, word, quoted, FREE:{PRESETS:FREE_PRESETS, FORMATS:FREE_FORMATS, BLOCKS, BLOCK_NEW, COLS, NCOL, hasMedia, blockHTML, itemFields, TYPE_K, PAD:{post:60,square:60,link:56,link630:56,wide:80}} };
})();
