async function loadShard(u){const r=await fetch(u);return r.json()}
function esc(s){return String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
async function renderDb(el){const d=await loadShard(el.dataset.shard);const db=d.databases[el.dataset.db];if(!db){el.textContent='Database not found in shard.';return}
 el.innerHTML=db.records.map(r=>'<article class="card"><h3>'+esc(r.title||r.id||'Record')+'</h3><p><small>'+esc(r.id||'')+'</small></p><pre>'+esc(JSON.stringify(r,null,1))+'</pre></article>').join('')}
async function aiSearch(el,q){const d=await loadShard(el.dataset.shard);const db=d.databases[el.dataset.db];const terms=q.toLowerCase().split(/\s+/).filter(Boolean);
 const hits=db.records.filter(r=>terms.every(t=>JSON.stringify(r).toLowerCase().includes(t)));
 el.innerHTML='<p>'+hits.length+' matching stored records (on-device local retrieval; cloud not connected on this static page).</p>'+hits.slice(0,20).map(r=>'<article class="card"><h3>'+esc(r.title||r.id)+'</h3><pre>'+esc(JSON.stringify(r,null,1).slice(0,1200))+'</pre></article>').join('')}
function generate(el,seed,slug){let h=0;for(const c of seed+slug)h=(h*31+c.charCodeAt(0))>>>0;const titles=JSON.parse(document.getElementById('seed-titles')?.textContent||'[]');const out=[];
 for(let i=0;i<10;i++){h=(h*1103515245+12345)>>>0;out.push({id:slug+'-GEN-'+(i+1),seed:seed,utilizes_set_record:titles.length?titles[h%titles.length]:null,value:h%100000,label:'generated on this page from set records, labeled generated; not a stored record'})}
 el.innerHTML='<pre>'+esc(JSON.stringify(out,null,1))+'</pre>'}
document.addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('[data-db]').forEach(el=>{if(el.dataset.mode==='records')renderDb(el)});
 const q=document.getElementById('q');if(q)q.addEventListener('input',()=>aiSearch(document.getElementById('out'),q.value));
 const g=document.getElementById('gen');if(g){const run=()=>generate(document.getElementById('out'),document.getElementById('seed').value||'seed',g.dataset.slug);g.addEventListener('click',run);run()}
 const s=document.getElementById('hubsearch');if(s)s.addEventListener('input',()=>{document.querySelectorAll('[data-search]').forEach(c=>c.style.display=c.dataset.search.includes(s.value.toLowerCase())?'':'none')})});
