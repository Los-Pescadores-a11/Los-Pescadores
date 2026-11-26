const $ = (id) => document.getElementById(id);
const players = CLUB_DATA.players || [];
const matches = CLUB_DATA.matches || [];
const trophies = CLUB_DATA.trophies || [];
$("year").textContent = new Date().getFullYear();
$("founded-year").textContent = CLUB_DATA.foundedYear || "—";
$("club-history").textContent = CLUB_DATA.history || "";
$("trophy-count").textContent = trophies.length;

function renderPlayers() {
  const query = $("player-search").value.trim().toLowerCase();
  const position = $("position-filter").value;
  const filtered = players.filter(p => p.name.toLowerCase().includes(query) && (!position || p.position === position));
  $("player-grid").innerHTML = filtered.length ? filtered.map(p => `
    <article class="player-card" data-number="${escapeHtml(p.number ?? '—')}">
      <div class="player-number">${escapeHtml(p.number ?? '—')}</div>
      <div class="player-name">${escapeHtml(p.name)}</div>
      <div class="player-position">${escapeHtml(p.position || 'Posição não informada')}</div>
    </article>`).join("") : `<div class="empty-state">${players.length ? "Nenhum jogador encontrado com esse filtro." : "O elenco será anunciado em breve. Adicione os jogadores no arquivo data.js."}</div>`;
}
function escapeHtml(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function formatDate(date) { if (!date) return "Data a definir"; const d = new Date(date+"T12:00:00"); return d.toLocaleDateString("pt-BR",{day:"2-digit",month:"short",year:"numeric"}).replace(".","").toUpperCase(); }
function renderMatches() {
  const upcoming = matches.filter(m => m.status === "upcoming").sort((a,b)=>a.date.localeCompare(b.date));
  const past = matches.filter(m => m.status === "played").sort((a,b)=>b.date.localeCompare(a.date));
  const card = (m, isPast) => `<div class="match-item"><div><div class="match-opponent">LOS PESCADORES × ${escapeHtml(m.opponent)}</div><div class="match-meta">${formatDate(m.date)}${m.venue ? " · "+escapeHtml(m.venue) : ""}</div></div><div><div class="match-score">${isPast ? `${m.homeScore} — ${m.awayScore}` : "VS"}</div><div class="match-status">${isPast ? (m.homeScore > m.awayScore ? "VITÓRIA" : m.homeScore < m.awayScore ? "DERROTA" : "EMPATE") : "AGENDADO"}</div></div></div>`;
  $("upcoming-matches").innerHTML = upcoming.length ? upcoming.map(m=>card(m,false)).join("") : `<div class="empty-state">Nenhum próximo jogo cadastrado.</div>`;
  $("past-matches").innerHTML = past.length ? past.map(m=>card(m,true)).join("") : `<div class="empty-state">Os resultados aparecerão aqui após o cadastro das partidas.</div>`;
  const wins=past.filter(m=>m.homeScore>m.awayScore).length, draws=past.filter(m=>m.homeScore===m.awayScore).length, losses=past.length-wins-draws;
  $("stats-grid").innerHTML = [["JOGOS",past.length],["VITÓRIAS",wins],["EMPATES",draws],["DERROTAS",losses]].map(([label,value])=>`<div class="stat"><strong>${value}</strong><span>${label}</span></div>`).join("");
}
function renderScorers() {
  const goals = {};
  players.forEach(p=>goals[p.name]=0);
  matches.filter(m=>m.status==="played").forEach(m=>(m.scorers||[]).forEach(s=>{goals[s.name]=(goals[s.name]||0)+Number(s.goals||1)}));
  const sorted=Object.entries(goals).sort((a,b)=>b[1]-a[1]).filter(x=>x[1]>0);
  $("scorer-table").innerHTML=sorted.length?sorted.map(([name,count],i)=>`<tr><td>${String(i+1).padStart(2,"0")}</td><td>${escapeHtml(name)}</td><td>${count}</td></tr>`).join(""):`<tr><td colspan="3" style="text-align:center;color:#888;font:12px var(--body);padding:28px">A artilharia será preenchida conforme os gols forem cadastrados em data.js.</td></tr>`;
}
$("player-search").addEventListener("input",renderPlayers);
$("position-filter").addEventListener("change",renderPlayers);
$("menu-toggle").addEventListener("click",()=>$("main-nav").classList.toggle("open"));
document.querySelectorAll("#main-nav a").forEach(a=>a.addEventListener("click",()=>$("main-nav").classList.remove("open")));
renderPlayers(); renderMatches(); renderScorers();