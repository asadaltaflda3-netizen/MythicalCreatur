const creatures = [
  {id:'griffin', name:'Griffin', type:'beast', img:'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=60', short:'Lion-eagle guardian', desc:'A majestic hybrid creature — body of a lion, head and wings of an eagle.'},
  {id:'kitsune', name:'Kitsune', type:'spirit', img:'https://images.unsplash.com/photo-1543786084-1b0e8b3d9f0d?auto=format&fit=crop&w=900&q=60', short:'Shapeshifting fox', desc:'A cunning fox spirit known for shapeshifting and illusions.'},
  {id:'dragon', name:'Eastern Dragon', type:'dragon', img:'https://images.unsplash.com/photo-1517949908116-5b39f0f1e9a5?auto=format&fit=crop&w=900&q=60', short:'Serpentine wisdom', desc:'A wise serpentine dragon associated with weather and luck.'},
  {id:'phoenix', name:'Phoenix', type:'spirit', img:'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=900&q=60', short:'Rebirth flame', desc:'A bird of flame that regenerates from its ashes.'},
  {id:'minotaur', name:'Minotaur', type:'beast', img:'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=900&q=60', short:'Labyrinth brute', desc:'A powerful bull-headed guardian of labyrinths.'},
  {id:'banshee', name:'Banshee', type:'spirit', img:'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=900&q=60', short:'Wailing omen', desc:'A mournful spirit whose wail foretells events.'}
];

const STORAGE_VIEWED = 'beaut_viewed';
const STORAGE_FAV = 'beaut_favs';
let viewed = new Set(JSON.parse(localStorage.getItem(STORAGE_VIEWED) || '[]'));
let favs = new Set(JSON.parse(localStorage.getItem(STORAGE_FAV) || '[]'));

const grid = document.getElementById('grid');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');

function renderGrid(list = creatures){
  grid.innerHTML = '';
  list.forEach((c, idx) => {
    const el = document.createElement('div'); el.className = 'card'; el.tabIndex = 0; el.setAttribute('data-id', c.id);
    el.innerHTML = `
      <div class="thumb"><img src="${c.img}" alt="${c.name}"></div>
      <h3>${c.name}</h3>
      <div class="meta">${c.short}</div>
    `;
    const badge = document.createElement('div'); badge.className='badge';
    if(favs.has(c.id)){ badge.classList.add('favorite'); badge.textContent='Favorite'; }
    else if(viewed.has(c.id)){ badge.classList.add('viewed'); badge.textContent='Viewed'; }
    else { badge.classList.add('new'); badge.textContent='New'; }
    el.appendChild(badge);

    el.addEventListener('click', () => openDetail(c));
    el.addEventListener('keydown', (e)=>{ if(e.key==='Enter') openDetail(c); });
    grid.appendChild(el);
  });
}

function openDetail(c){
  viewed.add(c.id); persistViewed(); updateProgress(); renderGrid();
  modalBody.innerHTML = `
    <div class="modal-body">
      <div class="art"><img src="${c.img}" alt="${c.name}"></div>
      <div class="info">
        <h2>${c.name}</h2>
        <p class="meta">${c.short}</p>
        <p>${c.desc}</p>
        <div style="margin-top:12px">
          <button id="favBtn" class="btn-small">${favs.has(c.id)?'★ Favorited':'☆ Add favorite'}</button>
          <button id="openInGrid" class="btn-small" style="margin-left:8px">Close</button>
        </div>
      </div>
    </div>
  `;
  modal.classList.remove('hidden');
  document.getElementById('favBtn').addEventListener('click', ()=>{ toggleFav(c.id); });
  document.getElementById('openInGrid').addEventListener('click', ()=>{ closeModal(); });
}

function closeModal(){ modal.classList.add('hidden'); }

function updateProgress(){ const pct = Math.round((viewed.size / creatures.length) * 100); progressFill.style.width = pct + '%'; progressText.textContent = pct + '%'; }

function persistViewed(){ localStorage.setItem(STORAGE_VIEWED, JSON.stringify(Array.from(viewed))); }
function persistFavs(){ localStorage.setItem(STORAGE_FAV, JSON.stringify(Array.from(favs))); }

function toggleFav(id){ if(favs.has(id)) favs.delete(id); else favs.add(id); persistFavs(); renderGrid(); }

// controls
document.getElementById('btn-home').addEventListener('click', ()=>{ show('home'); });
document.getElementById('btn-creatures').addEventListener('click', ()=>{ show('creatures'); renderGrid(); });
document.getElementById('start-explore').addEventListener('click', ()=>{ document.getElementById('btn-creatures').click(); });

document.getElementById('search').addEventListener('input', (e)=>{
  const q = e.target.value.toLowerCase().trim(); const t = document.getElementById('filter-type').value; const s = document.getElementById('filter-status').value;
  let filtered = creatures.filter(c=> (t==='all' || c.type===t) && (c.name.toLowerCase().includes(q) || c.short.toLowerCase().includes(q)) );
  if(s==='viewed') filtered = filtered.filter(c=> viewed.has(c.id));
  if(s==='unviewed') filtered = filtered.filter(c=> !viewed.has(c.id));
  if(s==='favorite') filtered = filtered.filter(c=> favs.has(c.id));
  renderGrid(filtered);
});

document.getElementById('filter-type').addEventListener('change', ()=>{ document.getElementById('search').dispatchEvent(new Event('input')); });
document.getElementById('filter-status').addEventListener('change', ()=>{ document.getElementById('search').dispatchEvent(new Event('input')); });

document.getElementById('reset').addEventListener('click', ()=>{ if(confirm('Reset progress and favorites?')){ viewed.clear(); favs.clear(); persistViewed(); persistFavs(); updateProgress(); renderGrid(); } });

document.getElementById('export-json').addEventListener('click', ()=>{
  const data = { viewed:Array.from(viewed), favs:Array.from(favs) };
  const blob = new Blob([JSON.stringify(data,null,2)],{type:'application/json'}); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'mythical-progress.json'; a.click(); URL.revokeObjectURL(url);
});

// helper to show views
function show(id){ document.querySelectorAll('.view').forEach(v=>v.classList.add('hidden')); document.getElementById(id).classList.remove('hidden'); document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active')); if(id==='home') document.getElementById('btn-home').classList.add('active'); else document.getElementById('btn-creatures').classList.add('active'); }

// init
document.getElementById('year').textContent = new Date().getFullYear(); renderGrid(); updateProgress();

// expose goto function
window.gotoCreature = (id)=>{ const c = creatures.find(x=>x.id===id); if(c){ show('creatures'); setTimeout(()=>{ const el = document.querySelector(`.card[data-id="${id}"]`); if(el){ el.scrollIntoView({behavior:'smooth',block:'center'}); el.focus(); } openDetail(c); }, 150); } };
