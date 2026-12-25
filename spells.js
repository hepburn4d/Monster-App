const spellStoreKey='dm-companion-spell-library-v1';
let spellState={collection:'all',expanded:null,favourites:[],groups:[]};
const saved=DMStorage.read(spellStoreKey,{});spellState.favourites=Array.isArray(saved.favourites)?saved.favourites:[];spellState.groups=Array.isArray(saved.groups)?saved.groups:[];
function saveSpellState(){if(!DMStorage.write(spellStoreKey,{favourites:spellState.favourites,groups:spellState.groups}))console.warn('Unable to save spell preferences in browser storage.');}
function spellInline(text){return esc(text).replace(/\*\*\*(.+?)\*\*\*/g,'<strong><em>$1</em></strong>').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>');}
function spellDescription(text){return String(text||'').split(/\n\s*\n/).map(block=>{const lines=block.split('\n');if(lines.every(line=>/^\s*-\s+/.test(line)))return '<ul>'+lines.map(line=>'<li>'+spellInline(line.replace(/^\s*-\s+/,''))+'</li>').join('')+'</ul>';return '<p>'+lines.map(spellInline).join('<br>')+'</p>';}).join('');}
function populateSpellFilters(){
 const levels=Array.from({length:10},(_,i)=>i);
 document.getElementById('spellLevelFilter').innerHTML='<option value="">All levels</option>'+levels.map(i=>'<option value="'+i+'">'+(i===0?'Cantrips':'Level '+i)+'</option>').join('');
 const classes=[...new Set(SPELLS.flatMap(s=>s.classes))].sort();
 document.getElementById('spellClassFilter').innerHTML='<option value="">All classes</option>'+classes.map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>').join('');
 const schools=[...new Set(SPELLS.map(s=>s.school))].sort();
 document.getElementById('spellSchoolFilter').innerHTML='<option value="">All schools</option>'+schools.map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>').join('');
}
function renderSpellCollections(){
 const el=document.getElementById('spellCollections');
 let html='<div class="collection-chip-wrap"><button type="button" class="collection-chip '+(spellState.collection==='all'?'active':'')+'" data-collection="all">All spells</button></div>';
 html+='<div class="collection-chip-wrap"><button type="button" class="collection-chip '+(spellState.collection==='favourites'?'active':'')+'" data-collection="favourites">★ Favourites ('+spellState.favourites.length+')</button></div>';
 spellState.groups.forEach(g=>{html+='<div class="collection-chip-wrap"><button type="button" class="collection-chip '+(spellState.collection==='group:'+g.id?'active':'')+'" data-collection="group:'+esc(g.id)+'">'+esc(g.name)+' ('+g.spells.length+')</button><button type="button" class="collection-delete" data-delete-group="'+esc(g.id)+'" aria-label="Delete '+esc(g.name)+' collection" title="Delete collection">×</button></div>';});
 html+='<button type="button" class="collection-create" id="createSpellGroup">＋ New collection</button>';
 el.innerHTML=html;
}
function updateSpellHeading(){
 const title=document.getElementById('spellHeadingTitle');
 if(!title)return;
 const cls=document.getElementById('spellClassFilter').value;
 const level=document.getElementById('spellLevelFilter').value;
 const label=cls?cls+' spells':'Spells';
 title.textContent=label+(level!==''?' ('+(level==='0'?'Cantrips':level)+')':'');
}
function spellSchoolClass(school){
 return 'school-'+String(school||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
}
function renderSpellList(){
 const q=document.getElementById('spellSearch').value.trim().toLowerCase();
 const level=document.getElementById('spellLevelFilter').value;
 const cls=document.getElementById('spellClassFilter').value;
 const school=document.getElementById('spellSchoolFilter').value;
 updateSpellHeading();
 const list=SPELLS.filter(sp=>{
  if(level!==''&&String(sp.level)!==level)return false;
  if(cls&&!sp.classes.includes(cls))return false;
  if(school&&sp.school!==school)return false;
  if(spellState.collection==='favourites'&&!spellState.favourites.includes(sp.name))return false;
  if(spellState.collection.startsWith('group:')){const g=spellState.groups.find(x=>x.id===spellState.collection.slice(6));if(!g||!g.spells.includes(sp.name))return false;}
  if(q&&!([sp.name,sp.school,sp.castingTime,sp.range,sp.components,sp.duration,sp.description,sp.classes.join(' ')].join(' ').toLowerCase().includes(q)))return false;
  return true;
 });
 document.getElementById('spellResultCount').textContent=list.length+' '+(list.length===1?'spell':'spells');
 if(!list.length){document.getElementById('spellList').innerHTML='<div class="spell-empty"><strong>No spells found</strong>Try changing your search or filters.</div>';return;}
 document.getElementById('spellList').innerHTML=list.map(sp=>{
  const expanded=spellState.expanded===sp.name, fav=spellState.favourites.includes(sp.name);
  let detail='';
  if(expanded){
   const groupOptions=spellState.groups.map(g=>'<option value="'+esc(g.id)+'">'+esc(g.name)+'</option>').join('');
   detail='<div class="spell-expanded"><div class="spell-facts"><div class="spell-fact"><b>Casting time</b><span>'+esc(sp.castingTime)+'</span></div><div class="spell-fact"><b>Range</b><span>'+esc(sp.range)+'</span></div><div class="spell-fact"><b>Components</b><span>'+esc(sp.components)+'</span></div><div class="spell-fact"><b>Duration</b><span>'+esc(sp.duration)+'</span></div></div><div class="spell-description">'+spellDescription(sp.description)+'</div><div class="spell-classes">'+sp.classes.map(c=>'<span class="spell-class-tag">'+esc(c)+'</span>').join('')+'</div><div class="spell-group-actions">'+(spellState.groups.length?'<select aria-label="Choose collection" data-group-select="'+esc(sp.name)+'"><option value="">Add to collection…</option>'+groupOptions+'</select><button type="button" data-add-to-group="'+esc(sp.name)+'">Add</button>':'<span class="spell-subtitle">Create a collection above to organise this spell.</span>')+'</div><p class="spell-source">Source: '+esc(sp.source||'Unspecified')+'</p></div>';
  }
  return '<article class="spell-card '+spellSchoolClass(sp.school)+' '+(expanded?'expanded':'')+'"><div class="spell-card-head"><button type="button" class="spell-open dm-expand-trigger" data-spell-open="'+esc(sp.name)+'" aria-expanded="'+expanded+'"><span class="spell-name">'+esc(sp.name)+'</span><span class="spell-subtitle">'+(sp.level===0?'Cantrip':'Level '+sp.level)+' · <span class="spell-school-tag '+spellSchoolClass(sp.school)+'">'+esc(sp.school)+'</span></span></button><button type="button" class="spell-fav dm-favourite-button '+(fav?'is-fav':'')+'" data-spell-fav="'+esc(sp.name)+'" aria-label="'+(fav?'Remove from':'Add to')+' favourites" title="'+(fav?'Remove from favourites':'Add to favourites')+'" aria-pressed="'+fav+'">'+(fav?'★':'☆')+'</button></div><div class="spell-quick"><span>Cast: '+esc(sp.castingTime)+'</span><span>Range: '+esc(sp.range)+'</span><span>'+esc(sp.duration)+'</span></div>'+detail+'</article>';
 }).join('');
}
function refreshSpellLibrary(){renderSpellCollections();renderSpellList();}
function createSpellGroup(){
 const name=prompt('Name this spell collection (for example, Boss Fight or Exploration):');
 if(!name||!name.trim())return;
 const clean=name.trim().slice(0,40);
 if(spellState.groups.some(g=>g.name.toLowerCase()===clean.toLowerCase())){alert('You already have a collection with that name.');return;}
 const id='g'+Date.now().toString(36);spellState.groups.push({id,name:clean,spells:[]});spellState.collection='group:'+id;saveSpellState();refreshSpellLibrary();
}
function openSpellScreen(){populateSpellFilters();refreshSpellLibrary();showAppScreen('spellScreen');}
window.openSpellScreen=openSpellScreen;
document.getElementById('spellSearch').addEventListener('input',renderSpellList);
document.getElementById('spellFiltersToggle').addEventListener('click',()=>{
 const controls=document.getElementById('spellControls');
 const expanded=controls.hidden;
 controls.hidden=!expanded;
 document.getElementById('spellFiltersToggle').setAttribute('aria-expanded',String(expanded));
 document.getElementById('spellFiltersToggle').setAttribute('aria-label',expanded?'Hide filters':'Show filters');
});
['spellLevelFilter','spellClassFilter','spellSchoolFilter'].forEach(id=>document.getElementById(id).addEventListener('change',renderSpellList));
document.getElementById('spellCollections').addEventListener('click',event=>{
 const del=event.target.closest('[data-delete-group]');
 if(del){const g=spellState.groups.find(x=>x.id===del.dataset.deleteGroup);if(g&&confirm('Delete the "'+g.name+'" collection? The spells themselves will remain in the library.')){spellState.groups=spellState.groups.filter(x=>x.id!==g.id);if(spellState.collection==='group:'+g.id)spellState.collection='all';saveSpellState();refreshSpellLibrary();}return;}
 if(event.target.closest('#createSpellGroup')){createSpellGroup();return;}
 const chip=event.target.closest('[data-collection]');if(chip){spellState.collection=chip.dataset.collection;refreshSpellLibrary();}
});
document.getElementById('spellList').addEventListener('click',event=>{
 const open=event.target.closest('[data-spell-open]');
 if(open){spellState.expanded=spellState.expanded===open.dataset.spellOpen?null:open.dataset.spellOpen;renderSpellList();return;}
 const fav=event.target.closest('[data-spell-fav]');
 if(fav){const name=fav.dataset.spellFav;spellState.favourites=spellState.favourites.includes(name)?spellState.favourites.filter(x=>x!==name):[...spellState.favourites,name];saveSpellState();refreshSpellLibrary();return;}
 const add=event.target.closest('[data-add-to-group]');
 if(add){const name=add.dataset.addToGroup;const select=add.parentElement.querySelector('[data-group-select]');const g=spellState.groups.find(x=>x.id===select?.value);if(!g){alert('Choose a collection first.');return;}if(!g.spells.includes(name))g.spells.push(name);saveSpellState();refreshSpellLibrary();}
});



populateSpellFilters();
renderSpellCollections();
renderSpellList();

