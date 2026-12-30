(()=>{
const {seasonFeed,escapeHtml:esc,teamLogo,imageOrMark}=window.APEX;
const table=document.querySelector('#timingTable');
const tabs=document.querySelectorAll('[data-session]');
const data={};
let mode='race';

// An unclassified result has no finishing position. Keep it after the finishers.
function position(row){
  return Number(row.position)>0?Number(row.position):Infinity;
}
function raceTime(value){
  const match=String(value||'').match(/^(\d{2,}):(\d\d\.\d+)$/);
  if(!match||Number(match[1])<60)return value;
  return Math.floor(match[1]/60)+':'+String(match[1]%60).padStart(2,'0')+':'+match[2];
}
function paint(){
  const season=mode==='season';
  const feed=data[season?'standings':'timing'];
  for(const tab of tabs){
    tab.classList.toggle('active',tab.dataset.session===mode);
    tab.setAttribute('aria-pressed',tab.dataset.session===mode);
  }
  document.querySelector('#timingSession').innerHTML=season?'Season <em>leaders</em>':'Race <em>classification</em>';
  document.querySelector('#timingStamp').textContent=feed?(season?'Updated ':'Classified · ')+(feed.updatedAt||''):'Loading results…';
  if(!feed){table.textContent='Waiting for the classification…';return}
  const rows=[...(season?feed.drivers:feed.rows)||[]].sort((a,b)=>position(a)-position(b));
  if(!rows.length){table.textContent='Race results are unavailable.';return}
  const title=season?String(feed.updatedAt||'').slice(0,4)+' driver standings':feed.session||'Race result';
  table.innerHTML=`<div class="data-panel-head"><span>${esc(title)}</span>
    <strong>${season?'Championship points':'Final classification'}</strong></div>
    <div class="table-scroll"><table class="apex-table">
    <thead><tr><th>Pos</th><th>Driver</th><th>Team</th>${season?'<th>Points</th>':'<th>Gap</th><th>Result</th>'}</tr></thead>
    <tbody>${rows.map((r,i)=>{
      const name=season?r.name:r.driver;
      const pos=position(r);
      return `<tr style="--row:${Math.min(i,10)}">
        <td>${Number.isFinite(pos)?String(pos).padStart(2,'0'):'—'}</td>
        <td class="standing-identity">${imageOrMark(r.headshotUrl,name,'standing-face',r.code)}
        <b>${esc(name)}</b> <span class="muted">${esc(r.code)}</span></td>
        <td class="standing-team-cell">${imageOrMark(teamLogo(r.team),r.team,'standing-team-logo',(r.team||'F1').slice(0,3))}${esc(r.team)}</td>
        ${season?`<td><b>${esc(r.points)}</b></td>`:`<td class="muted">${esc(r.gap)}</td><td>${esc(raceTime(r.time))}</td>`}
      </tr>`;
    }).join('')}</tbody></table></div>`;
}
for(const tab of tabs)tab.onclick=()=>{mode=tab.dataset.session;paint()};
for(const key of ['timing','standings']){
  const update=feed=>{
    if(feed===data[key])return;
    data[key]=feed||{};
    if((mode==='race')===(key==='timing'))paint();
  };
  seasonFeed(key,update).then(update).catch(()=>{if(!data[key])update({})});
}
})();
