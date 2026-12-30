(()=>{'use strict';
const $=s=>document.querySelector(s), byId=id=>DESTINOS.find(d=>d.id===id), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const photodata=typeof FOTOS!=='undefined'?FOTOS:{};
const credit=(id,compact=false)=>{const p=photodata[id];return p?'<span class="credit">'+esc(p.author)+' · <a target="_blank" rel="noopener" href="'+esc(p.source)+'">'+esc(p.license)+'</a>'+(compact?'':' · Wikimedia Commons')+'</span>':''};
const photo=(id,load='lazy')=>{const d=byId(id),p=photodata[id];return p?'<div class="photo"><img loading="'+load+'" src="'+esc(p.file)+'" alt="'+esc('Fotografia de '+d.nome)+'" onerror="this.parentElement.classList.add(\'no-photo\');this.replaceWith(document.createTextNode(\''+esc(d.nome)+'\'))"></div>':'<div class="photo no-photo">'+esc(d?.nome||'')+'<small>Fotografia em seleção</small></div>'};
const hero=photodata.valega;if(hero){$('#hero-image').style.backgroundImage='url("'+hero.file+'")';$('#hero-credit').innerHTML='<a href="'+esc(hero.source)+'" target="_blank" rel="noopener">'+esc(hero.author)+' · '+esc(hero.license)+'</a>'}
$('#family-cards').innerHTML=['valega','aveiro'].map(id=>{const d=byId(id);return '<article class="family-card">'+photo(id)+'<div class="copy"><p class="kicker">'+(id==='valega'?'Três dias · raízes':'Dois dias · encontros')+'</p><h3>'+d.nome+'</h3><p>'+(id==='valega'?'Casa do avô, antiga escola, Museu Escolar Oliveira Lopes, cemitério e Igreja Matriz. Mais do que visitas, serão dias de convívio e de memória com a família.':'Tempo dedicado aos familiares em Aveiro, à conversa e aos encontros, com passeios pelos canais e pela Costa Nova.')+'</p>'+credit(id)+'</div></article>'}).join('');
$('#schedule-note').textContent=NOTA_ROTEIRO;
const dayRender=filter=>{$('#timeline').innerHTML=DIAS.filter(d=>filter==='all'||d.tipo===filter).map(d=>'<article class="day '+(d.tipo||'')+'"><div class="number"><small>'+'Dia'+'</small>'+d.n+'</div><div><h3>'+esc(d.titulo)+'</h3><p>'+esc(d.texto)+'</p>'+(d.noite?'<p class="night">'+'Pernoite: '+esc(d.noite)+'</p>':'')+'</div>'+(d.dest.length?photo(d.dest[0]):'<div></div>')+'</article>').join('')};
dayRender('all');document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));dayRender(b.dataset.filter)}));
$('#night-list').innerHTML='<div class="night-grid">'+PERNOITES.map(([n,q])=>'<div><span>'+esc(n)+'</span><b>'+q+'</b></div>').join('')+'<div><strong>Total</strong><strong>'+PERNOITES.reduce((sum,[,q])=>sum+q,0)+'</strong></div></div>';
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function renderDestinos(){const query=normalize($('#destination-search').value), list=DESTINOS.filter(d=>normalize(d.nome+' '+d.regiao+' '+d.texto).includes(query));$('#search-count').textContent=list.length+' de 19';$('#dest-grid').innerHTML=list.map(d=>'<article class="dest-card">'+photo(d.id)+'<div class="copy"><span class="num">'+String(d.num).padStart(2,'0')+' · '+esc(d.regiao)+'</span><h3>'+esc(d.nome)+'</h3><p>'+esc(d.texto)+'</p><div class="dest-actions"><button type="button" class="guide-button" data-guide="'+d.id+'">Conhecer o destino →</button><button type="button" data-map="'+d.id+'">Ver no mapa ↗</button></div>'+credit(d.id,true)+'</div></article>').join('')||'<p>Nenhum destino encontrado.</p>';}
renderDestinos();$('#destination-search').addEventListener('input',renderDestinos);
$('#map-select').innerHTML=DESTINOS.map(d=>'<option value="'+d.id+'">'+String(d.num).padStart(2,'0')+' · '+esc(d.nome)+'</option>').join('');
$('#credit-list').innerHTML='<div class="credits-grid">'+DESTINOS.filter(d=>photodata[d.id]).map(d=>{const p=photodata[d.id];return '<div><strong>'+esc(d.nome)+'</strong><br><a href="'+esc(p.source)+'" target="_blank" rel="noopener">'+esc(p.title)+'</a><br>'+esc(p.author)+' · <a href="'+esc(p.licenseUrl||p.source)+'" target="_blank" rel="noopener">'+esc(p.license)+'</a><br>Imagem redimensionada, enquadramento visual por CSS.</div>'}).join('')+'</div><p>Mapas: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>. Biblioteca <a href="https://leafletjs.com/" target="_blank" rel="noopener">Leaflet 1.9.4</a> (BSD-2-Clause). Base geográfica alternativa: <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a> (domínio público). Coordenadas aproximadas dos centros das localidades; linhas esquemáticas.</p>';
let map,markers={},selected,frame;const mapEl=$('#map');
const guideDialog=$('#destination-dialog');let guideIndex=0;
function guideRender(){
 const d=DESTINOS[guideIndex],g=GUIA[d.id];
 $('#guide-content').innerHTML='<div class="guide-hero">'+photo(d.id,'eager')+'<div><span class="kicker dark">'+String(d.num).padStart(2,'0')+' · '+esc(d.regiao)+'</span><h2 id="guide-title">'+esc(d.nome)+'</h2><p>'+esc(d.texto)+'</p>'+credit(d.id,true)+'</div></div><div class="guide-body"><h3>História e identidade</h3><p>'+esc(g.historia)+'</p><h3>O que conhecer</h3><ul class="guide-highlights">'+g.destaques.map(([name,desc])=>'<li><strong>'+esc(name)+'</strong><span>'+esc(desc)+'</span></li>').join('')+'</ul><div class="guide-trip"><h3>No nosso roteiro</h3><p>'+esc(g.roteiro)+'</p></div><p class="guide-source-title">Fontes e leitura complementar</p><ul class="guide-sources">'+g.fontes.map(([name,url])=>'<li><a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(name)+' ↗</a></li>').join('')+'</ul><p class="guide-disclaimer">Destaques sugeridos, não reservas confirmadas. Horários e condições de visita devem ser verificados perto da viagem.</p></div>';
 $('#guide-prev').disabled=guideIndex===0;$('#guide-next').disabled=guideIndex===DESTINOS.length-1;
 guideDialog.scrollTop=0;
}
function openGuide(id){guideIndex=DESTINOS.findIndex(d=>d.id===id);if(guideIndex<0)return;guideRender();if(!guideDialog.open)guideDialog.showModal();}
$('#guide-close').addEventListener('click',()=>guideDialog.close());
$('#guide-prev').addEventListener('click',()=>{if(guideIndex>0){guideIndex--;guideRender()}});
$('#guide-next').addEventListener('click',()=>{if(guideIndex<DESTINOS.length-1){guideIndex++;guideRender()}});
guideDialog.addEventListener('click',e=>{if(e.target===guideDialog)guideDialog.close()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-guide]');if(b)openGuide(b.dataset.guide);});
function labelLayout(){
 if(!map)return;
 const rect=mapEl.getBoundingClientRect(), accepted=[];
 const markerRects=Object.entries(markers).map(([id,m])=>({id,r:m.getElement()?.getBoundingClientRect()})).filter(x=>x.r);
 const ordered=[selected,...DESTINOS.map(d=>d.id).filter(id=>id!==selected)].filter(Boolean);
 const overlaps=(a,b)=>a.left<b.right+2&&a.right>b.left-2&&a.top<b.bottom+2&&a.bottom>b.top-2;
 for(const id of ordered){
  const tooltip=markers[id]?.getTooltip(),el=tooltip?.getElement();if(!el)continue;
  el.classList.toggle('active-label',id===selected);el.classList.remove('label-hidden');
  let placed=false;
  for(const [dir,offset] of [['right',[16,0]],['left',[-16,0]],['top',[0,-16]],['bottom',[0,16]]]){
   tooltip.options.direction=dir;tooltip.options.offset=L.point(offset);tooltip.update();
   const r=el.getBoundingClientRect(),outside=r.left<rect.left+3||r.right>rect.right-3||r.top<rect.top+3||r.bottom>rect.bottom-3;
   const collision=accepted.some(a=>overlaps(r,a))||markerRects.some(m=>m.id!==id&&overlaps(r,m.r));
   if(!outside&&(!collision||id===selected)){accepted.push(r);placed=true;break;}
  }
  if(!placed&&id!==selected)el.classList.add('label-hidden');
 }
}
function queueLabels(){cancelAnimationFrame(frame);frame=requestAnimationFrame(labelLayout);}

const detail=id=>{const d=byId(id);$('#map-detail').innerHTML=photo(id,'eager')+'<div class="detail-copy"><span class="kicker dark">'+String(d.num).padStart(2,'0')+' · '+esc(d.regiao)+'</span><h3>'+esc(d.nome)+'</h3><p>'+esc(d.texto)+'</p>'+credit(id,true)+'<button class="guide-button map-guide" type="button" data-guide="'+d.id+'">Conhecer '+esc(d.nome)+' →</button></div>';$('#map-select').value=id;$('#map-google').href='https://www.openstreetmap.org/?mlat='+d.lat+'&mlon='+d.lng+'#map=13/'+d.lat+'/'+d.lng;selected=id;$('#map-position').textContent=d.num+' de '+DESTINOS.length;$('#map-prev').disabled=d.num===1;$('#map-next').disabled=d.num===DESTINOS.length;Object.entries(markers).forEach(([k,m])=>{m.getElement()?.querySelector('.marker')?.classList.toggle('selected',k===id);m.setZIndexOffset(k===id?1000:0)});queueLabels()};
function choose(id,zoom=true){const d=byId(id);if(!d)return;detail(id);if(map&&zoom)map.setView([d.lat,d.lng],10,{animate:false});}
try{
map=L.map('map',{scrollWheelZoom:false,attributionControl:true}).setView([40,-8.3],7);
map.attributionControl.setPrefix('Leaflet');
map.createPane('baseOffline');map.getPane('baseOffline').style.zIndex='190';
if(typeof GEOGRAFIA!=='undefined')L.geoJSON(GEOGRAFIA,{pane:'baseOffline',interactive:false,style:{color:'#9aa99c',weight:1,fillColor:'#f2edda',fillOpacity:1},attribution:'Natural Earth'}).addTo(map);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
const coords=id=>{const d=byId(id);return [d.lat,d.lng]};
const bounds=L.latLngBounds(DESTINOS.map(d=>[d.lat,d.lng]));
L.polyline([coords('lisboa'),coords('evora'),coords('lisboa')],{color:'#a16c47',weight:3,dashArray:'2 7',opacity:.9}).addTo(map);
L.polyline([coords('lisboa'),coords('porto')],{color:'#427caf',weight:3,dashArray:'9 7',opacity:.9}).addTo(map);
L.polyline([...DESTINOS.slice(2).map(d=>[d.lat,d.lng]),coords('lisboa')],{color:'#476a57',weight:3,opacity:.9}).addTo(map);
DESTINOS.forEach(d=>{const m=L.marker([d.lat,d.lng],{title:d.nome,alt:d.nome,icon:L.divIcon({className:'map-marker-wrapper',html:'<span class="marker '+(d.familia?'family':'')+'">'+d.num+'</span>',iconSize:[29,29],iconAnchor:[14,14]})}).addTo(map);m.bindTooltip(d.nome,{permanent:true,direction:'right',offset:[16,0],opacity:1,className:'destination-label'});m.on('click',()=>choose(d.id,false));markers[d.id]=m;});
map.on('moveend zoomend resize',queueLabels);const reset=()=>{map.fitBounds(bounds,{padding:[32,32],animate:false});detail('lisboa');queueLabels()};window.setTimeout(reset,60);$('#reset-map').addEventListener('click',reset);
}catch(e){mapEl.innerHTML='<div class="no-photo" style="height:100%">Mapa temporariamente indisponível. Selecione um destino abaixo para ver a sua localização.</div>'}
detail('lisboa');
function stepMap(step){const i=DESTINOS.findIndex(d=>d.id===selected),next=DESTINOS[i+step];if(next)choose(next.id);}
$('#map-prev').addEventListener('click',()=>stepMap(-1));$('#map-next').addEventListener('click',()=>stepMap(1));
$('#map-select').addEventListener('change',e=>choose(e.target.value));$('#dest-grid').addEventListener('click',e=>{const b=e.target.closest('[data-map]');if(!b)return;choose(b.dataset.map);$('#mapa').scrollIntoView({behavior:'smooth'});});
})();
