(()=>{
const pageName=document.body.dataset.page||'';
const navItems=[['Home','/','home'],['Live','/live','live'],['Timing','/timing','timing'],['Standings','/standings','standings'],['Calendar','/calendar','calendar'],['News','/news-garage','news']];
const paths={
  pad:'M7 6h10c2 0 3 2 4 6l1 5c.6 3-2 4-4 2l-3-3H9l-3 3c-2 2-4.6 1-4-2l1-5q1-6 4-6Z M6 11h4m-2-2v4m7-1h.1m2.5-2h.1',
  gauge:'M4 18a10 10 0 1 1 16 0H4Z M12 15l5-7M5 12h1m2-5 1 1m3-3v1m6 6h1',
  arrow:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',up:'M12 20V4m-7 7 7-7 7 7',down:'M12 4v16m-7-7 7 7 7-7',
  out:'M5 19 19 5M6 5h13v13',close:'M5 5l14 14M5 19 19 5',menu:'M3 7h18M3 16h18',
  date:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2Zm2-3v6m10-6v6M3 11h18M7 15h1m4 0h1m3 0h1',
  play:'M6 4Q6 2 8 3l13 8q1 1 0 2L8 21q-2 1-2-1Z',
  flag:'M4 21V4c5-5 11 4 16-1v11c-5 5-11-4-16 1m5-12v10m6-8v10M4 9c5-5 11 4 16-1',
  expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  chart:'M3 20h18M6 16v-6m6 6V4m6 12v-4',
  light:'M13 2 4 14h7v8l9-12h-7Z',
  wheel:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-5 0a5 5 0 1 1-10 0 5 5 0 0 1 10 0Zm-5-5v10m5-5H7',
  radio:'M9 9a4 4 0 0 0 0 6m6-6a4 4 0 0 1 0 6M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14M12 12h.01',
  mute:'M11 4 6 9H3v6h3l5 5V4Zm5 5 6 6m-6 0 6-6',
  sound:'M11 4 6 9H3v6h3l5 5V4Zm4 5q3 3 0 6m3-9q6 6 0 12',
  motion:'M2 6h13M2 12h7M2 18h4m5 0 8-12m-2 12 5-7.5',
  pause:'M8 5v14m8-14v14'
};
function icon(name){
  return `<svg class="glyph" width="20" height="20" viewBox="0 0 24 24" fill="${name==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]||''}"/></svg>`;
}
const brand=`<a href="/" class="apex-logo" aria-label="Apex home"><svg viewBox="0 0 172 32" aria-hidden="true"><path fill="var(--red)" d="M0 29 19 3h9L9 29Zm14 0L33 3h10L24 29Z"/><path fill="currentColor" fill-rule="evenodd" d="m44 29 22-26h12l4 26H71l-.5-4H58l-3 4Zm19-10h7l-1-8ZM83 29l8-26h27q7 0 5 7l-2 6q-1 5-7 5H96l-2.5 8Zm15-15h13l1-4H99Zm23 15 8-26h24l-2 7h-14l-1 3h12l-2 6h-12l-1 3h14l-2 7Z" transform="translate(-3 0) scale(.92 1)"/><path fill="currentColor" d="M133 29l14-13-6-13h11l3 7 7-7h10l-13 13 6 13h-11l-3-7-7 7Z"/></svg></a>`;
const header=document.querySelector('#siteHeader');
header.innerHTML=`<header class="race-nav shell">${brand}
  <nav class="routes" aria-label="Main navigation" id="routes">${navItems.map(([label,href,key])=>`<a href="${href}" ${pageName===key?'aria-current="page"':''}>${label}</a>`).join('')}</nav>
  <div class="nav-actions"><button id="motion" class="round"></button>
  <a class="fan-link" href="/fan-zone" ${pageName==='fan-zone'?'aria-current="page"':''}>${icon('pad')}Fan Zone</a>
  <button type="button" class="open-routes round" aria-label="Menu" aria-controls="routes" aria-expanded="false">${icon('menu')}</button></div>
</header><div class="scroll-progress"></div>`;
document.querySelector('#siteFooter').innerHTML=`<footer class="pit-footer shell">
 <div>${brand}<p>Independent fan project. Unaffiliated with Formula 1 or the FIA.</p></div>
 <nav aria-label="More links"><a href="/news-garage">News Garage</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/admin">Admin</a></nav>
 <a class="round" href="#top" aria-label="Back to top">${icon('up')}</a></footer>`;
document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
const menuButton=header.querySelector('.open-routes');
function menu(open){
  header.classList.toggle('expanded',open);
  menuButton.setAttribute('aria-expanded',String(open));
  menuButton.innerHTML=icon(open?'close':'menu');
}
menuButton.onclick=()=>menu(!header.classList.contains('expanded'));
document.addEventListener('click',e=>{if(header.classList.contains('expanded')&&(!e.composedPath().includes(header)||e.target.closest('a')))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('expanded')){menu(false);menuButton.focus()}});
const motionButton=header.querySelector('#motion');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function setMotion(on){
  document.documentElement.classList.toggle('still',!on);
  motionButton.setAttribute('aria-pressed',String(on));
  motionButton.title=on?'Reduce motion':'Enable motion';
  motionButton.setAttribute('aria-label',motionButton.title);
  motionButton.innerHTML=icon(on?'motion':'pause');
  window.dispatchEvent(new Event('apex-motion'));
}
let motionPref;
try{motionPref=localStorage.getItem('apex_motion')}catch{}
setMotion(motionPref?motionPref==='on':!reduced.matches);
motionButton.onclick=()=>{
  const on=document.documentElement.classList.contains('still');
  setMotion(on);
  try{localStorage.setItem('apex_motion',on?'on':'off')}catch{}
  toast(on?'Full motion enabled':'Motion reduced');
};
function followScroll(){
  const top=Math.max(0,scrollY);
  header.classList.toggle('moving',top>28);
  header.style.setProperty('--read',Math.min(1,top/Math.max(1,document.documentElement.scrollHeight-innerHeight)));
}
window.addEventListener('scroll',followScroll,{passive:true});
followScroll();
if('IntersectionObserver' in window){
  const reveal=new IntersectionObserver(entries=>{
    for(const e of entries)if(e.isIntersecting){e.target.classList.add('arrived');reveal.unobserve(e.target)}
  },{rootMargin:'0px 0px 45px'});
  for(const section of document.querySelectorAll('.hub-part,.signup,.fan-section-head,.race-clock-grid,.calendar-tools,.page-title-row,.pit-crew-copy,.legal-copy h2')){
    section.classList.add('reveal');
    reveal.observe(section);
  }
}

// Operator announcement strip: one small config read per page load, rendered
// above the site chrome and dismissible for the rest of the session.
async function renderBanner(){
  try{
    const cfg=await api('/api/public/config');
    const banner=cfg.banner||{},text=String(banner.text||'').trim();
    if(!banner.enabled||!text)return;
    try{if(sessionStorage.getItem('apex_banner')===text)return}catch{}
    const node=document.createElement('div');
    node.className='site-banner is-'+(banner.tone==='alert'?'alert':'info');
    node.innerHTML='<span class="site-banner-tag">RACE CONTROL</span><span class="site-banner-text">'+escapeHtml(text)+'</span><button type="button" class="site-banner-close" aria-label="Dismiss announcement">✕</button>';
    node.querySelector('.site-banner-close').addEventListener('click',()=>{try{sessionStorage.setItem('apex_banner',text)}catch{}node.remove()});
    document.body.insertBefore(node,document.body.firstChild);
  }catch{/* an announcement is never worth blocking the page for */}
}
renderBanner();

async function api(path,options={}){
  const response=await fetch(path,{...options,headers:{'Content-Type':'application/json',...(options.headers||{})}});
  const data=await response.json().catch(()=>({error:'Unexpected server response.'}));
  if(!response.ok)throw new Error(data.error||`Request failed (${response.status}).`);
  return data;
}

async function openF1Schedule(){
  const year=new Date().getUTCFullYear(),response=await fetch(`https://api.openf1.org/v1/sessions?year=${year}`);
  if(!response.ok)throw new Error(`OpenF1 schedule unavailable (${response.status}).`);
  const sessions=(await response.json()).filter(s=>!s.is_cancelled&&!/^Day\s+\d+$/i.test(s.session_name||'')&&s.session_type!=='Testing').map(s=>{
    const offset=s.gmt_offset||'00:00:00',[h='0',m='0']=offset.split(':'),mins=Number(h)*60+Math.sign(Number(h)||1)*Number(m),local=iso=>iso?new Date(Date.parse(iso)+mins*60000).toISOString():null;
    return{id:s.session_key,meetingId:s.meeting_key,name:s.session_name,type:s.session_type,event:s.meeting_name||`${s.location||''} Grand Prix`,country:s.country_name,location:s.location,circuit:s.circuit_short_name,circuitKey:s.circuit_key,startsAt:s.date_start,endsAt:s.date_end,offset,localStart:local(s.date_start),localEnd:local(s.date_end),cancelled:false};
  }).sort((a,b)=>Date.parse(a.startsAt)-Date.parse(b.startsAt));
  const now=Date.now(),activeSession=sessions.find(s=>Date.parse(s.startsAt)<=now&&Date.parse(s.endsAt)>=now)||null,nextSession=sessions.find(s=>Date.parse(s.startsAt)>now)||null,latestSession=sessions.filter(s=>Date.parse(s.endsAt)<now).at(-1)||null;
  return{source:'OpenF1',updatedAt:new Date().toISOString(),year,activeSession,nextSession,latestSession,sessions};
}

async function openF1Json(path){const r=await fetch(`https://api.openf1.org/v1/${path}`);if(!r.ok)throw new Error(`OpenF1 returned ${r.status}`);return r.json()}

// Direct-provider fallbacks. The APEX API already chains OpenF1 -> Jolpica on
// the server; these run in the browser as an independent second network path
// when the server can only return a saved snapshot.

async function jolpicaJson(path){const r=await fetch(`https://api.jolpi.ca/ergast/f1/${path}`,{headers:{Accept:'application/json'}});if(!r.ok)throw new Error(`Jolpica returned ${r.status}`);return r.json()}

async function openF1Standings(){
  try{
    const year=new Date().getUTCFullYear();
    const [d,c]=await Promise.all([jolpicaJson(`${year}/driverstandings.json`),jolpicaJson(`${year}/constructorstandings.json`).catch(()=>null)]);
    const list=d?.MRData?.StandingsTable?.StandingsLists?.[0]||{};
    const drivers=(list.DriverStandings||[]).map(row=>{
      const code=row.Driver?.code||'',name=`${row.Driver?.givenName||''} ${row.Driver?.familyName||''}`.trim();
      return{position:Number(row.position),name,code,team:row.Constructors?.[0]?.name||'—',headshotUrl:driverFallbacks[code]||'',points:Number(row.points),wins:Number(row.wins)||0};
    });
    const teams=(c?.MRData?.StandingsTable?.StandingsLists?.[0]?.ConstructorStandings||[]).map(row=>({position:Number(row.position),name:row.Constructor?.name||'—',points:Number(row.points)}));
    return drivers.length?{source:`Jolpica · round ${list.round||''}`,updatedAt:new Date().toISOString().slice(0,10),drivers,teams}:null;
  }catch{return null}
}

async function openF1Timing(){
  try{
    const year=new Date().getUTCFullYear();
    const races=(await jolpicaJson(`${year}/races.json?limit=100`))?.MRData?.RaceTable?.Races||[];
    const past=races.filter(r=>Date.parse(`${r.date}T${(r.time||'23:59:59Z').replace('Z','')}Z`)<Date.now());
    const last=past[past.length-1];if(!last)return null;
    const race=(await jolpicaJson(`${year}/${last.round}/results.json`))?.MRData?.RaceTable?.Races?.[0];
    const rows=(race?.Results||[]).map(x=>{
      const code=x.Driver?.code||'',time=x.Time?.time||'';
      return{position:Number(x.position),code,driver:`${x.Driver?.givenName||''} ${x.Driver?.familyName||''}`.trim(),team:x.Constructor?.name||'—',headshotUrl:driverFallbacks[code]||'',gap:Number(x.position)===1?'WINNER':(time?`+${time.replace('+','')} s`:`${x.status||'—'}`),time:Number(x.position)===1?(time||'—'):`${x.laps||0} laps`};
    }).sort((a,b)=>a.position-b.position);
    return rows.length?{source:'Jolpica · race classification',session:`${race.raceName} · Race classification`,updatedAt:race.date,rows}:null;
  }catch{return null}
}

async function backendHealth(){try{return await api('/api/backends')}catch(e){return{ok:false,error:e.message}}}

const driverFallbacks={
  VER:'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/M/MAXVER01_Max_Verstappen/maxver01.png.transform/1col/image.png',
  HAD:'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/I/ISAHAD01_Isack_Hadjar/isahad01.png.transform/1col/image.png',
  RUS:'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/G/GEORUS01_George_Russell/georus01.png.transform/1col/image.png',
  ANT:'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/K/ANDANT01_Kimi_Antonelli/andant01.png.transform/1col/image.png',
  LEC:'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/C/CHALEC01_Charles_Leclerc/chalec01.png.transform/1col/image.png',
  HAM:'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/L/LEWHAM01_Lewis_Hamilton/lewham01.png.transform/1col/image.png',
  NOR:'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/L/LANNOR01_Lando_Norris/lannor01.png.transform/1col/image.png',
  PIA:'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/O/OSCPIA01_Oscar_Piastri/oscpia01.png.transform/1col/image.png',
  ALO:'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/F/FERALO01_Fernando_Alonso/feralo01.png.transform/1col/image.png',
  STR:'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/L/LANSTR01_Lance_Stroll/lanstr01.png.transform/1col/image.png',
  GAS:'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/P/PIEGAS01_Pierre_Gasly/piegas01.png.transform/1col/image.png',
  COL:'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/F/FRACOL01_Franco_Colapinto/fracol01.png.transform/1col/image.png',
  ALB:'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/A/ALEALB01_Alexander_Albon/alealb01.png.transform/1col/image.png',
  SAI:'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/C/CARSAI01_Carlos_Sainz/carsai01.png.transform/1col/image.png',
  LAW:'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/L/LIALAW01_Liam_Lawson/lialaw01.png.transform/1col/image.png',
  TSU:'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/Y/YUKTSU01_Yuki_Tsunoda/yuktsu01.png.transform/1col/image.png',
  OCO:'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/E/ESTOCO01_Esteban_Ocon/estoco01.png.transform/1col/image.png',
  BEA:'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/O/OLIBEA01_Oliver_Bearman/olibea01.png.transform/1col/image.png',
  HUL:'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/N/NICHUL01_Nico_Hulkenberg/nichul01.png.transform/1col/image.png',
  BOR:'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/G/GABBOR01_Gabriel_Bortoleto/gabbor01.png.transform/1col/image.png',
  BOT:'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/V/VALBOT01_Valtteri_Bottas/valbot01.png.transform/1col/image.png',
  PER:'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/S/SERPER01_Sergio_Perez/serper01.png.transform/1col/image.png'
};

function utcOffset(offset){
  const parts=String(offset||'').match(/^([+-]?)(\d{1,2}):(\d{2})/);
  return parts?(parts[1]||'+')+parts[2].padStart(2,'0')+':'+parts[3]:'+00:00';
}
function teamLogo(team){
  const name=String(team||'').toLowerCase();
  const teams=[
    ['mercedes','mercedes'],
    ['ferrari','ferrari'],
    ['red bull','redbullracing'],
    ['mclaren','mclaren'],
    ['racing bulls','racingbulls'],
    ['rb','racingbulls'],
    ['aston martin','astonmartin'],
    ['williams','williams'],
    ['alpine','alpine'],
    ['haas','haasf1team'],
    ['audi','audi'],
    ['cadillac','cadillac']
  ];
  const match=teams.find(([key])=>name.includes(key));
  if(!match)return'';
  const slug=match[1];
  return '/assets/team-'+slug+'.webp';
}

function driverPhoto(driver){
  return String(driver?.headshotUrl||driver?.headshot_url||driverFallbacks[driver?.code]||'');
}

function imageOrMark(src,alt,className,mark=''){
  const safeMark=escapeHtml(mark||'F1'),fallback=driverFallbacks[mark]||'';
  const chosenSrc=mark==='LIN'?'':Object.hasOwn(driverFallbacks,mark)?'/assets/driver-'+mark+'.png':src||fallback;
  if(!chosenSrc)return`<span class="image-mark ${escapeHtml(className)} is-fallback"><i aria-hidden="true">${safeMark}</i></span>`;
  return`<span class="image-mark ${escapeHtml(className)}"><img src="${escapeHtml(chosenSrc)}" data-fallback="${escapeHtml(fallback)}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async"><i aria-hidden="true">${safeMark}</i></span>`;
}

// Global CSP-safe image error catcher that prevents broken image icons everywhere
window.addEventListener('error',function(e){
  if(e.target&&e.target.tagName==='IMG'){
    const img=e.target;
    if(img.dataset.fallback&&img.src!==img.dataset.fallback){
      img.src=img.dataset.fallback;
      img.dataset.fallback='';
    }else{
      img.style.display='none';
      const markWrap=img.closest('.image-mark')||img.parentElement;
      if(markWrap)markWrap.classList.add('is-fallback');
    }
  }
},true);

function toast(message){const node=document.querySelector('#toast');if(!node)return;node.textContent=message;node.classList.add('show');clearTimeout(window.__toastTimer);window.__toastTimer=setTimeout(()=>node.classList.remove('show'),3000)}
function escapeHtml(value){return String(value??'').replace(/[&<>"']/g,a=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[a]))}


// Display the saved season immediately, then let a newer feed replace it.
let seasonFile;
function archive(){
  return seasonFile??=api('/assets/season-2026.json');
}
const seasonFeeds={calendar:'/api/calendar',standings:'/api/standings',timing:'/api/timing'};
function isUsable(key,info){
  if(key==='calendar')return info?.races?.some(r=>r.sessions?.length&&Number.isFinite(Date.parse(r.startsAt)));
  return Boolean(key==='timing'?info?.rows?.length:info?.drivers?.length);
}
async function seasonFeed(key,preview){
  const local=archive().then(season=>key==='calendar'?season:season[key]).catch(()=>null);
  const fresh=api(seasonFeeds[key],{signal:AbortSignal.timeout(16000)}).catch(()=>null);
  const stored=await local;
  if(stored&&typeof preview==='function')preview(stored);
  const live=await fresh;
  if(!stored)return live;
  if(!isUsable(key,live)||/temporarily unavailable|^snapshot$|saved snapshot/i.test(live.source||''))return stored;
  if(key==='calendar'){
    if(Number(live.year)===stored.year){
      const lookup=new Map(stored.races.map(row=>[row.meetingId,row]));
      if(live.races.length<stored.races.length||live.races.every(r=>r.sessions?.length===1))return stored;
      live.races=live.races.map(r=>{
        const saved=lookup.get(r.meetingId);
        if(!saved)return r;
        return {...saved,...r,name:saved.name,circuit:saved.circuit,country:saved.country,
          circuitDetailedImage:saved.circuitDetailedImage||r.circuitDetailedImage,
          result:r.result?.podium?.length>=3?r.result:saved.result};
      });
    }
    return live;
  }
  if(Date.parse(live.updatedAt)<Date.parse(stored.updatedAt))return stored;
  if(key==='timing'&&stored.updatedAt===live.updatedAt){
    live.session=stored.session;
    for(const d of live.rows){
      const profile=stored.rows.find(p=>p.code===d.code);
      if(!profile)continue;
      if(d.driver?.toLowerCase()===profile.driver.toLowerCase())d.driver=profile.driver;
      if(!Number(d.position)&&d.gap==='—')d.gap=profile.gap;
    }
  }
  if(key==='standings'&&live.drivers?.length){
    for(const d of live.drivers){
      const profile=stored.drivers.find(p=>p.code===d.code);
      if(profile&&d.name?.toLowerCase()===profile.name.toLowerCase())d.name=profile.name;
    }
  }
  return live;
}
function paintStandings(rows,root,kind='drivers'){
  const teamMode=kind==='teams',max=rows[0]?.points||1;
  const colors={mercedes:'00d7b6',ferrari:'ff3346',redbullracing:'4781d7',mclaren:'ff8e24',haasf1team:'c2c7ce',astonmartin:'20b494',williams:'3d91ff',audi:'eb4650',alpine:'fb88cf',racingbulls:'809aff'};
  root.innerHTML=rows.map((d,i)=>{
    const team=teamMode?d.name:d.team,shade=colors[String(team).toLowerCase().replace(/[^a-z]/g,'')];
    const color=/^[0-9a-f]{6}$/i.test(d.teamColour)?d.teamColour:shade||'c1c2cb';
    return `<article class="racer-tile glass" style="--team:#${color};--place:${i}">
      <div class="racer-top"><span>P${String(i+1).padStart(2,'0')}</span>${imageOrMark(teamLogo(team),team,'tile-emblem',team?.slice(0,3)||'F1')}</div>
      <div class="tile-id">${teamMode?'':imageOrMark(d.headshotUrl,d.name,'tile-face',d.code)}
        <div><h3>${escapeHtml(d.name)}</h3><small>${escapeHtml(teamMode?'Constructors':team)}</small></div>
      </div>
      <div class="tile-score"><b>${Number(d.points)} <small>pts</small></b><span>${i===0?'P1':'−'+Number((max-d.points).toFixed(2))+' to P1'}</span></div>
      <div class="tile-rail"><i style="width:${100*d.points/max}%"></i></div>
    </article>`;
  }).join('');
}


window.APEX={api,icon,utcOffset,archive,seasonFeed,paintStandings,toast,escapeHtml,openF1Schedule,openF1Json,openF1Standings,openF1Timing,backendHealth,teamLogo,driverPhoto,imageOrMark,driverFallbacks};
// Expose the provider fallbacks globally too, so page scripts can call them directly.
window.openF1Standings=openF1Standings;
window.openF1Timing=openF1Timing;

const pageScripts={home:'/home.js?v=32',live:'/live.js?v=32',timing:'/timing.js?v=32',standings:'/standings.js?v=32',calendar:'/calendar.js?v=32',news:'/news.js?v=32','fan-zone':'/fan-zone.js?v=32',admin:'/admin.js?v=32',privacy:'/privacy.js?v=32'};
if(pageScripts[pageName]){
  const pageScript=document.createElement('script');
  pageScript.src=pageScripts[pageName];
  pageScript.async=false;
  document.body.appendChild(pageScript);
}
})();

