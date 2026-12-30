(()=>{
const {seasonFeed,paintStandings,escapeHtml:esc,teamLogo,imageOrMark}=window.APEX;
const root=document.querySelector('#standingsTable');
const podium=document.querySelector('#tablePodium');
const buttons=document.querySelectorAll('[data-table]');
let board,kind='drivers';
function paint(){
  buttons.forEach(b=>{b.classList.toggle('active',b.dataset.table===kind);b.setAttribute('aria-pressed',b.dataset.table===kind)});
  if(!board)return;
  const rows=board[kind]||[],drivers=kind==='drivers';
  paintStandings(rows.slice(0,3),podium,kind);
  if(!rows.length){root.textContent='Standings are unavailable right now.';return}
  const max=Number(rows[0].points)||1;
  root.innerHTML=`<div class="data-panel"><div class="table-scroll"><table class="apex-table"><thead>
    <tr><th>Pos</th><th>${drivers?'Driver':'Constructor'}</th>${drivers?'<th>Team</th>':''}<th>Points</th><th>Gap to P1</th></tr></thead>
    <tbody>${rows.map((d,i)=>`<tr style="--row:${Math.min(10,i)}"><td>${String(i+1).padStart(2,'0')}</td>
      <td><div class="standing-identity">${drivers?imageOrMark(d.headshotUrl,d.name,'standing-face',d.code):imageOrMark(teamLogo(d.name),d.name,'standing-team-logo',d.name.slice(0,3))}
      <b>${esc(d.name)}</b>${drivers?`<span class="muted">${esc(d.code)}</span>`:''}</div></td>
      ${drivers?`<td class="standing-team-cell">${imageOrMark(teamLogo(d.team),d.team,'standing-team-logo',d.team?.slice(0,3))} ${esc(d.team)}</td>`:''}
      <td><b>${Number(d.points)}</b></td><td><span class="bar"><i style="width:${Math.round(100*d.points/max)}%"></i></span> ${i?'−'+Number((max-d.points).toFixed(2)):'Leader'}</td></tr>`).join('')}</tbody>
    </table></div></div>`;
  document.querySelector('#standingsUpdated').textContent=board.updatedAt?'Updated '+String(board.updatedAt).slice(0,10):'Latest championship';
}
buttons.forEach(b=>b.onclick=()=>{kind=b.dataset.table;paint()});
function updateBoard(data){if(!data||data===board)return;board=data;paint()}
seasonFeed('standings',updateBoard).then(updateBoard).catch(()=>root.textContent='Standings are unavailable right now.');
})();
