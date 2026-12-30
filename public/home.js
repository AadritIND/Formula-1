(()=>{
const {icon,api,escapeHtml:esc,archive,seasonFeed,paintStandings,imageOrMark}=window.APEX;
const $=s=>document.querySelector(s);
const all=s=>Array.from(document.querySelectorAll(s));
const two=n=>String(n).padStart(2,'0');
const showcase=$('.showcase');
const scenes=all('.scene'),markers=all('.markers button');
const slides=[
 ['Formula 1 Fan Hub','Lights out.','Full send.','Live timing, race weekends and paddock drama. All the F1 chaos your group chat can handle.',['play','Race Control','/live'],['date','Race Calendar','/calendar']],
 ['Fan Zone • Reaction test','No lights.','No excuses.','Five red lights. One chance to launch. Let’s see if those gamer reflexes are real.',['play','Take the start','/fan-zone#lights'],['pad','Fan Zone','/fan-zone']],
 ['Fan Zone • Pit crew','Box, box.','Don’t flop.','Four wheels and a ticking clock. Your driver would love to get back on track this century.',['play','Try a pit stop','/fan-zone#crew'],['chart','Plan a stint','/fan-zone#strategy']]
];
let index=0,burst=0;
function selectSlide(n){
  index=(n+slides.length)%slides.length;
  const [tag,top,em,copy,...actions]=slides[index];
  for(const [i,scene] of scenes.entries()){
    scene.classList.toggle('is-current',index===i);
    markers[i].setAttribute('aria-pressed',i===index);
  }
  $('#sceneTag').textContent=tag;
  $('.pitch h1 span').textContent=top;
  $('.pitch h1 em').textContent=em;
  $('.pitch p').textContent=copy;
  $('#sceneNo').textContent=two(index+1);
  all('.action-row a').forEach((a,i)=>{
    const [glyph,name,url]=actions[i];
    a.innerHTML=icon(glyph)+name;
    a.href=url;
  });
  if(!still()){
    $('.pitch').animate([{opacity:.1,transform:'translateX(-32px)',filter:'blur(7px)'},{opacity:1,transform:'none',filter:'none'}],{duration:440,easing:'cubic-bezier(.2,.75,.15,1)'});
    burst=1;
  }
}
$('#previousScene').onclick=()=>selectSlide(index-1);
$('#nextScene').onclick=()=>selectSlide(index+1);
markers.forEach((button,i)=>button.onclick=()=>selectSlide(i));
showcase.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();selectSlide(index+(e.key==='ArrowRight'?1:-1))}
});
let swipe;
showcase.addEventListener('touchstart',e=>{if(!e.target.closest('button,a'))swipe=e.touches[0]}, {passive:true});
showcase.addEventListener('touchend',e=>{
  if(!swipe)return;
  const dx=e.changedTouches[0].clientX-swipe.clientX,dy=e.changedTouches[0].clientY-swipe.clientY;
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4)selectSlide(index+(dx<0?1:-1));
  swipe=null;
},{passive:true});
showcase.addEventListener('touchcancel',()=>swipe=null);
const canvas=$('.sparks'),ctx=canvas.getContext('2d');
const still=()=>document.documentElement.classList.contains('still');
const rev=$('#rev');
let frame,visible=true,last=0,holding=false,level=0,synth,releaseTimer;
const streaks=Array.from({length:90},()=>({x:Math.random(),y:Math.random(),speed:.05+Math.random()*.29,bright:Math.random(),trail:Math.random()**3}));
const fit=()=>{
  const scale=Math.min(1.5,devicePixelRatio);
  canvas.width=canvas.clientWidth*scale;canvas.height=canvas.clientHeight*scale;
};
new ResizeObserver(fit).observe(canvas);
function draw(now){
  frame=null;
  const dt=Math.min(.05,(now-last)/1000);last=now;
  level+=(Number(holding)-level)*(1-Math.exp(-dt*(holding?2.6:4.2)));
  if(!holding&&level<.002)level=0;
  const rpm=level?Math.floor(1500+level*16500-180*level*Math.sin(now*.076)):0;
  rev.style.setProperty('--throttle',level*360+'deg');
  rev.querySelector('small').textContent=rpm.toLocaleString('en-US')+' RPM';
  const boost=level+burst;
  burst=Math.max(0,burst-dt*1.5);
  if(synth){
    const {context,oscs,gain}=synth;
    oscs.forEach((osc,i)=>osc.frequency.setTargetAtTime((rpm/60)*[1,2.01,4,4.03][i]+35,context.currentTime,.035));
    gain.gain.setTargetAtTime(level*.028,context.currentTime,.033);
  }
  const w=canvas.width,h=canvas.height;
  ctx.clearRect(0,0,w,h);
  if(!still()&&visible){
    showcase.style.setProperty('--power',level);
    ctx.globalCompositeOperation='lighter';
    for(const s of streaks){
      s.x+=dt*s.speed*(1+boost*7);
      if(s.x>1.1){s.x-=1.2;s.y=Math.random()}
      const x=s.x*w,y=h*(s.y-.14*s.x+.05);
      if(s.x<.39||s.y<.17||s.y>.98)continue;
      const alpha=Math.min(1,(s.x-.39)*2)*(s.y>.84||s.x>.9 ? .62 : .14)*(s.bright+.24)*(.65+boost);
      const trail=w*s.trail*(.018+.1*boost)+1;
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+trail,y-trail*.08);
      ctx.strokeStyle=`rgba(255,${s.bright>.8?159:54},19,${alpha})`;ctx.lineWidth=.7+s.bright;ctx.stroke();
    }
  }
  if(!document.hidden&&((visible&&!still())||holding||level>0))frame=requestAnimationFrame(draw);
}
function startFrame(){if(!frame)frame=requestAnimationFrame(draw)}
function engage(){
  if(holding)return;
  holding=true;
  rev.setAttribute('aria-pressed','true');
  rev.querySelector('b').textContent='Release';
  showcase.classList.add('revving');
  clearTimeout(releaseTimer);
  try{
    if(!synth){
      const context=new AudioContext(),gain=context.createGain(),filter=context.createBiquadFilter();
      filter.frequency.value=2400;
      gain.gain.value=0;gain.connect(filter).connect(context.destination);
      const oscs=['sawtooth','triangle','sawtooth','sine'].map(type=>{
        const o=context.createOscillator();o.type=type;o.connect(gain);o.start();return o;
      });
      synth={context,gain,oscs};
    }
    synth.context.resume();
  }catch{}
  startFrame();
}
function release(){
  if(!holding)return;
  holding=false;
  showcase.classList.remove('revving');
  rev.setAttribute('aria-pressed','false');
  rev.querySelector('b').textContent='Hold to rev';
  if(synth){
    const {context,gain}=synth;
    gain.gain.setTargetAtTime(0,context.currentTime,.06);
    releaseTimer=setTimeout(()=>{if(!holding)context.suspend()},1600);
  }
}
rev.onpointerdown=e=>{if(e.button===0){rev.setPointerCapture(e.pointerId);engage()}};
rev.oncontextmenu=e=>e.preventDefault();
rev.onlostpointercapture=rev.onpointercancel=rev.onpointerup=release;
rev.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();engage()}};
rev.onkeyup=e=>{if(['Enter',' '].includes(e.key))release()};
rev.onblur=release;
window.addEventListener('blur',release);
document.addEventListener('visibilitychange',()=>{if(document.hidden)release();else startFrame()});
window.addEventListener('apex-motion',startFrame);
new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting;
  showcase.classList.toggle('parked',!visible);
  if(visible)startFrame();else release();
}).observe(showcase);
showcase.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch'||still())return;
  const r=showcase.getBoundingClientRect();
  showcase.style.setProperty('--px',(e.clientX/r.width-.5)*16+'px');
  showcase.style.setProperty('--py',((e.clientY-r.top)/r.height-.5)*12+'px');
});

let weekends=[],event,clockMode='gp',updateKey='',countTarget;
const map=$('#nextCircuitMap'),dialog=$('#mapDialog');
const local=(iso,offset,opts,device=false)=>{
  const parts=String(offset||'0:0').split(':').map(Number);
  const adjustment=device?0:(parts[0]*60+(parts[0]<0?-1:1)*parts[1])*60000;
  return new Intl.DateTimeFormat('en-GB',{...opts,timeZone:device?undefined:'UTC'}).format(new Date(Date.parse(iso)+adjustment));
};
function renderRace(race,ended){
  event=race;
  const place=[race.circuit,race.location].filter(Boolean).join(' · ');
  const label=ended?'Last race':'Race weekend';
  $('#weekendHeadline').innerHTML=ended?'Weekend <em>recap</em>':'The next <em>chapter</em>';
  $('#stripTitle').textContent=race.name;
  $('#nextRaceName').textContent=race.name;
  $('#nextRaceCircuit').textContent=place;
  const round=two(race.round||weekends.indexOf(race)+1);
  $('#nextRoundLabel').textContent='Round '+round;
  $('#stripTag').textContent=label+' • Round '+round;
  const opts={month:'short',day:'numeric'};
  $('#nextRaceDate').textContent=local(race.startsAt,race.offset,opts)+' – '+local(race.endsAt,race.offset,{...opts,year:'numeric'});
  const btn=$('.circuit-art');
  const src=race.circuitDetailedImage||race.circuitImage;
  if(!src||map.getAttribute('src')!==src||btn.classList.contains('is-fallback')){
    btn.disabled=true;map.hidden=true;
    map.style.display='';
    btn.classList.remove('is-fallback');
    map.alt=place+' track map';
    map.onload=()=>{btn.disabled=false;map.hidden=false};
    map.onerror=()=>{map.hidden=true;btn.disabled=true};
    if(src)map.src=src;
    else api('/api/circuit/'+encodeURIComponent(race.circuitSlug||race.circuitKey||race.location))
      .then(d=>{if(event===race&&d.circuit?.detailedImage)map.src=d.circuit.detailedImage}).catch(()=>btn.classList.add('is-fallback'));
  }
  const result=$('#stripResult');
  if(ended&&race.result?.podium?.length){
    result.innerHTML=race.result.podium.slice(0,3).map((d,i)=>`<span class="strip-driver">${imageOrMark(d.headshotUrl,d.name,'strip-face',d.code)}<span><small>P${i+1}${i===0?' • Winner':''}</small><b>${esc(d.name)}</b></span></span>`).join('');
  }else if(ended)result.textContent='Weekend completed';
}
$('.circuit-art').onclick=()=>{
  dialog.querySelector('h3').textContent=event.circuit||event.name;
  dialog.querySelector('img').src=map.src;
  dialog.showModal();
};
dialog.querySelector('button').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
function tick(){
  if(!weekends.length)return;
  const now=Date.now(),race=weekends.find(r=>Date.parse(r.endsAt)>now)||weekends.at(-1);
  const ended=Date.parse(race.endsAt)<=now;
  const sessions=race.sessions;
  const live=sessions.find(s=>Date.parse(s.startsAt)<=now&&now<Date.parse(s.endsAt));
  const next=sessions.find(s=>now<Date.parse(s.startsAt));
  const key=[race.startsAt,clockMode,live?.startsAt,next?.startsAt,ended].join('/');
  if(key!==updateKey){
    updateKey=key;
    if(event!==race||ended&&countTarget)renderRace(race,ended);
    const focus=live||next;
    countTarget=focus&&Date.parse(live?live.endsAt:next.startsAt);
    if(focus){
      $('#stripResult').innerHTML=`<div><small>${live?'On track':'Next up'}</small><b>${esc(focus.name)}</b></div><div><small>${live?'Ends in':'Starts in'}</small><b id="countdown"></b></div>`;
    }
    const me=clockMode==='me',offset=window.APEX.utcOffset(race.offset);
    $('#nextRaceLocalLabel').textContent=me?Intl.DateTimeFormat().resolvedOptions().timeZone.replaceAll('_',' '):'Track time · UTC'+offset;
    $('#nextWeekendSessions').innerHTML=sessions.map(s=>{
      const status=s===live?'Live':s===next?'Next up':Date.parse(s.endsAt)<=now?'Completed':'Scheduled';
      const fmt=opts=>local(s.startsAt,s.offset||race.offset,opts,me);
      return `<div class="run-row ${s===live||s===next?'soon':status==='Completed'?'past':''}">
        <span>${fmt({weekday:'short'})}<small>${fmt({day:'numeric',month:'short'})}</small></span>
        <strong>${esc(s.name)}</strong>
        <time datetime="${esc(s.startsAt)}">${fmt({hour:'2-digit',minute:'2-digit'})}</time>
        <small>${status}</small></div>`;
    }).join('');
  }
  if(countTarget&&$('#countdown')){
    const t=Math.max(0,Math.ceil((countTarget-now)/1000));
    $('#countdown').textContent=`${Math.floor(t/86400)}d ${two(Math.floor(t/3600)%24)}h ${two(Math.floor(t/60)%60)}m ${two(t%60)}s`;
  }
}
all('[data-clock]').forEach(b=>b.onclick=()=>{
  clockMode=b.dataset.clock;
  all('[data-clock]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  tick();
});
function updateSchedule(data){
  if(!data?.races?.length||weekends[0]===data.races[0])return;
  weekends=data.races.filter(r=>r.sessions?.length&&Date.parse(r.endsAt)).sort((a,b)=>Date.parse(a.startsAt)-Date.parse(b.startsAt));
  weekends.forEach(r=>r.sessions.sort((a,b)=>Date.parse(a.startsAt)-Date.parse(b.startsAt)));
  if(!weekends.length)return;
  updateKey='';event=null;tick();
}
function leaders(data){if(data?.drivers?.length)paintStandings(data.drivers.slice(0,3),$('#homeChamps'))}
archive().then(a=>{updateSchedule(a);leaders(a.standings)}).catch(()=>{});
async function sync(){
  const schedule=await seasonFeed('calendar');
  if(schedule)updateSchedule(schedule);
  if(!weekends.length){
    $('#stripResult').textContent='Schedule unavailable';
    $('#nextRaceCircuit').textContent='Check the calendar for updates.';
    $('#nextWeekendSessions').textContent='Session times are unavailable.';
  }
}
sync().catch(()=>{});
setInterval(tick,1000);
setInterval(()=>{if(!document.hidden)sync().catch(()=>{})},300000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
seasonFeed('standings').then(leaders).catch(()=>{});
api('/api/news').then(({items})=>{
  const stories=items?.filter(item=>/^https?:\/\//i.test(item.url)).slice(0,3);
  if(!stories?.length)return;
  $('#headlinesFeed').innerHTML=stories.map(item=>`<a class="news-card" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">
    <span class="news-thumb">${item.image?`<img src="${esc(item.image)}" alt="" loading="lazy">`:''}<span class="news-badge">${esc(item.source)}</span></span>
    <span class="news-body"><h3 class="news-title">${esc(item.title)}</h3><span class="news-go">Read story ${icon('out')}</span></span></a>`).join('');
}).catch(()=>{});
$('#newsletterForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const form=e.currentTarget,msg=$('#newsletterMessage'),button=form.querySelector('button');
  button.disabled=true;
  try{
    await api('/api/newsletter',{method:'POST',body:JSON.stringify({email:$('#emailInput').value,consent:$('#emailConsent').checked})});
    msg.textContent='You’re on the grid. Check your inbox on race weekends.';
    form.reset();
  }catch(err){msg.textContent=err.message}
  finally{button.disabled=false}
});
})();
