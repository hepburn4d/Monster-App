/* Locations world builder — reference discovery, quick creation and campaign library. */
(function(){
'use strict';
const root=document.getElementById('shopsScreen');
if(!root)return;
const source='Forgotten Realms: Heroes of Faerûn';
const references=[
 {name:'Sword Coast',type:'region',region:'Sword Coast',summary:'A cosmopolitan region known for its large cities and the threats that endanger them. The Lords’ Alliance helps its major settlements maintain trade, peace and mutual defence.',places:['Baldur’s Gate','Candlekeep','Elturel','High Moor','Undermountain','Waterdeep','Daggerford','Amphail'],tags:'Lords’ Alliance, urban crime syndicates, the Dead Three'},
 {name:'Baldur’s Gate',type:'city',region:'Sword Coast',summary:'A major coastal city on the Sword Coast. The setting supports gritty urban fantasy, where everyone and everything has a price.',tags:'Lords’ Alliance, urban intrigue'},
 {name:'Waterdeep',type:'city',region:'Sword Coast',summary:'One of the Sword Coast’s great coastal cities and a member of the Lords’ Alliance.',tags:'Lords’ Alliance, trade'},
 {name:'Candlekeep',type:'landmark',region:'Sword Coast',summary:'The greatest library in Faerûn, located on the Sword Coast.',tags:'Knowledge, books, research'},
 {name:'Elturel',type:'city',region:'Sword Coast',summary:'A named landmark and settlement of the Sword Coast region.',tags:'Elturgard'},
 {name:'Daggerford',type:'settlement',region:'Sword Coast',summary:'A city included among the Lords’ Alliance, maintaining trade ties and mutual peace with its fellow members.',tags:'Lords’ Alliance'},
 {name:'Amphail',type:'settlement',region:'Sword Coast',summary:'A settlement included among the Lords’ Alliance members on the Sword Coast.',tags:'Lords’ Alliance'},
 {name:'The North',type:'region',region:'The North',summary:'A northern region whose major settlements cooperate through the Lords’ Alliance. The High Road links Luskan, Neverwinter and Waterdeep.',places:['Luskan','Neverwinter','Mirabar','Silverymoon','Menzoberranzan'],tags:'High Road, Lords’ Alliance'},
 {name:'Neverwinter',type:'city',region:'The North',summary:'The City of Skilled Hands is rebuilding under Lord Dagult Neverember after volcanic devastation and the sealing of a great chasm to the Underdark.',tags:'Dagult Neverember, High Road'},
 {name:'Luskan',type:'city',region:'The North',summary:'The City of Sails is a troubled port ruled by five pirate lords known as High Captains. The Hosttower of the Arcane rises above its docks.',tags:'High Captains, Arcane Brotherhood'},
 {name:'Mirabar',type:'city',region:'The North',summary:'A wealthy city on the Mirar River, with a dwarven undercity of tunnels, forges, foundries and mines.',tags:'Council of Sparkling Stones, Axe of Mirabar'},
 {name:'Silverymoon',type:'city',region:'The North',summary:'The Gem of the North is a cosmopolitan haven of learning, music and culture, protected by the Knights in Silver and magical defences.',tags:'Lords’ Alliance, Knights in Silver'},
 {name:'Vilhon Reach',type:'region',region:'Vilhon Reach',summary:'A subtropical region southwest of the Sea of Fallen Stars. Nature is highly respected, in part due to the Emerald Enclave’s influence and the region’s history of natural disasters.',places:['Alaghôn','Arrabar','Chondalwood','Gulthmere','Ilighôn','Ormpetarr','Orsraun Mountains'],tags:'Emerald Enclave, plagues, volcanic activity'},
 {name:'Arrabar',type:'city',region:'Vilhon Reach',summary:'The capital of Chondath, determined to preserve the last vestiges of its former splendour. Lady Udriana Wianar rules from the grand palace called the Generon.',tags:'Chondath, Lady Udriana Wianar, Generon'},
 {name:'Chondalwood',type:'landmark',region:'Vilhon Reach',summary:'A forest where rumours tell of the hidden wood-elf city-state of Rucien-Xan. Those searching have encountered monsters, satyrs, territorial druids and Ghostwise halflings.',tags:'Rucien-Xan, druids, Ghostwise halflings'},
 {name:'Ilighôn',type:'landmark',region:'Vilhon Reach',summary:'An island in the Vilhon Reach where, according to whispered accounts, no divination magic can find those seeking refuge from the Red Wizards.',tags:'Emerald Enclave, Red Wizards'},
 {name:'Calimshan',type:'region',region:'Calimshan',summary:'A high-magic setting where the elemental power of desert genies contrasts with the sophisticated wonders of Calimport, a city thousands of years old.',places:['Calimport'],tags:'Genies, elemental magic'},
 {name:'Calimport',type:'city',region:'Calimshan',summary:'A city thousands of years old, known for the sophisticated wonders of Calimshan.',tags:'Calimshan, high magic'},
 {name:'Moonshae Isles',type:'region',region:'Moonshae Isles',summary:'An island setting for fairy tales and adventure at sea, threatened by a corrupting magical curse.',tags:'Sea travel, magical curse'}
];
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let activeTab='discover';
function activeId(){return typeof activeCampaignIdForLibrary==='function'?activeCampaignIdForLibrary():null;}
function scopeForNew(){return $('locationCampaignScope')?.value||activeId()||'all';}
function visible(item){return typeof isVisibleInActiveCampaign==='function'?isVisibleInActiveCampaign(item):true;}
function setTab(tab){
 activeTab=tab;
 ['discover','create','library'].forEach(name=>{
  const button=root.querySelector('[data-location-tab="'+name+'"]'),view=$('location'+name[0].toUpperCase()+name.slice(1)+'View');
  if(button){button.classList.toggle('active',name===tab);button.setAttribute('aria-selected',String(name===tab));}
  if(view)view.hidden=name!==tab;
 });
 if(tab==='library')renderLibrary();
}
function typeLabel(type){return ({region:'Region',city:'City',settlement:'Settlement',landmark:'Landmark',shop:'Shop',tavern:'Tavern / inn',poi:'Point of interest'})[type]||'Location';}
function renderDiscover(){
 const q=($('locationSearch')?.value||'').trim().toLowerCase(),region=$('locationRegionFilter')?.value||'';
 const items=references.filter(x=>(!region||x.region===region)&&(!q||(x.name+' '+x.region+' '+x.summary+' '+(x.tags||'')+' '+(x.places||[]).join(' ')).toLowerCase().includes(q)));
 $('locationDiscoverList').innerHTML=items.length?items.map((item,i)=>'<article class="location-reference-card"><div class="location-card-meta"><span>'+esc(typeLabel(item.type))+'</span><span>'+esc(item.region)+'</span></div><h4>'+esc(item.name)+'</h4><p>'+esc(item.summary)+'</p>'+(item.places?.length?'<div class="location-place-tags">'+item.places.map(p=>'<span>'+esc(p)+'</span>').join('')+'</div>':'')+(item.tags?'<small>'+esc(item.tags)+'</small>':'')+'<button type="button" class="location-add-button" data-import-location="'+i+'">＋ Add to campaign</button></article>').join(''):'<div class="location-empty">No matching reference locations. Try another search.</div>';
}
function renderLibrary(){
 const q=($('locationLibrarySearch')?.value||'').trim().toLowerCase(),scope=$('locationLibraryScope')?.value||'current';
 const records=(Array.isArray(savedShops)?savedShops:[]).filter(x=>(scope==='all'||visible(x))&&(!q||(x.title+' '+(x.area||'')+' '+(x.summary||'')+' '+(x.notes||'')).toLowerCase().includes(q)));
 $('locationLibraryCount').textContent=records.length;
 $('locationLibraryList').innerHTML=records.length?records.map(item=>'<article class="location-saved-card" data-location-card="'+esc(item.id)+'"><div class="location-card-meta"><span>'+esc(typeLabel(item.locationType==='shop'?'shop':item.locationType==='tavern'?'tavern':item.locationType==='settlement'?'settlement':item.locationType==='reference'?(item.referenceType||'landmark'):item.locationType==='poi'?'poi':item.locationType))+'</span><span>'+esc(item.area||'')+'</span></div><h4>'+esc(item.title)+'</h4><p>'+esc(item.summary||'No description yet.')+'</p>'+(item.source?'<small class="location-source-label">From '+esc(item.source)+'</small>':'')+'<details class="location-notes"><summary>Campaign notes</summary><textarea data-location-note="'+esc(item.id)+'" rows="2" placeholder="Add a note…">'+esc(item.notes||'')+'</textarea></details><div class="location-card-actions"><select data-location-scope="'+esc(item.id)+'" aria-label="Location campaign assignment">'+campaignOptions(item.campaignId||'all')+'</select><button type="button" data-delete-location="'+esc(item.id)+'" aria-label="Delete '+esc(item.title)+'">Delete</button></div></article>').join(''):'<div class="location-empty">No locations here yet. Discover a place from the reference library or create your own.</div>';
}
function campaignOptions(selected){
 let data=DMStorage.read('dm-companion-campaign-journal-v1',null),campaigns=Array.isArray(data?.campaigns)?data.campaigns:(data?.id?[data]:[]);
 return '<option value="all"'+(selected==='all'?' selected':'')+'>All campaigns</option>'+campaigns.map(c=>'<option value="'+esc(c.id)+'"'+(selected===c.id?' selected':'')+'>'+esc(c.name||'Untitled Campaign')+'</option>').join('');
}
function addRecord(record){
 if(typeof saveShop!=='function'){alert('Location storage is unavailable.');return;}
 saveShop({...record,campaignId:record.campaignId||scopeForNew()});
 if(typeof refreshHomeBadges==='function')refreshHomeBadges();
}
function importReference(index){
 const item=references[index];if(!item)return;
 const existing=savedShops.find(x=>x.referenceKey===item.name&&x.campaignId===scopeForNew());
 if(existing){alert('This reference is already in your location library.');return;}
 addRecord({title:item.name,summary:item.summary,area:item.region,locationType:'reference',referenceType:item.type,source,sourceDetail:item.tags||'',referenceKey:item.name,notes:'',campaignId:scopeForNew()});
 setTab('library');
}
function createLocation(event){
 event.preventDefault();
 const title=$('locationName').value.trim();if(!title)return;
 addRecord({title,locationType:$('locationType').value,area:$('locationArea').value.trim(),summary:$('locationDescription').value.trim(),campaignId:scopeForNew(),notes:''});
 $('locationCreateForm').reset();
 const scope=$('locationCampaignScope');if(scope)scope.value=activeId()||'all';
 setTab('library');
}
function openShopScreen(){if(typeof populateShopSelects==='function')populateShopSelects();if(typeof renderShopCatalogue==='function')renderShopCatalogue();if(typeof populateCampaignVisibilitySelects==='function')populateCampaignVisibilitySelects();setTab('discover');renderDiscover();renderLibrary();showAppScreen('shopsScreen');}
function openSavedLocationById(id){openShopScreen();setTab('library');requestAnimationFrame(()=>{const card=root.querySelector('[data-location-card="'+CSS.escape(id)+'"]');if(card){card.scrollIntoView({behavior:'smooth',block:'center'});card.classList.add('campaign-link-highlight');setTimeout(()=>card.classList.remove('campaign-link-highlight'),1600);}});}
window.openShopScreen=openShopScreen;window.openSavedLocationById=openSavedLocationById;
root.querySelectorAll('[data-location-tab]').forEach(b=>b.addEventListener('click',()=>setTab(b.dataset.locationTab)));
$('locationSearch').addEventListener('input',renderDiscover);
$('locationRegionFilter').innerHTML='<option value="">All regions</option>'+[...new Set(references.map(x=>x.region))].sort().map(x=>'<option value="'+esc(x)+'">'+esc(x)+'</option>').join('');
$('locationRegionFilter').addEventListener('change',renderDiscover);
$('locationCreateForm').addEventListener('submit',createLocation);
$('locationLibrarySearch').addEventListener('input',renderLibrary);
$('locationLibraryScope').addEventListener('change',renderLibrary);
$('locationDiscoverList').addEventListener('click',e=>{const b=e.target.closest('[data-import-location]');if(b)importReference(Number(b.dataset.importLocation));});
$('locationLibraryList').addEventListener('change',e=>{const s=e.target.closest('[data-location-scope]');if(!s)return;const item=savedShops.find(x=>x.id===s.dataset.locationScope);if(item){item.campaignId=s.value;DMStorage.write('dm-companion-saved-shops-v1',savedShops);renderLibrary();if(typeof refreshHomeBadges==='function')refreshHomeBadges();}});
$('locationLibraryList').addEventListener('input',e=>{const t=e.target.closest('[data-location-note]');if(!t)return;const item=savedShops.find(x=>x.id===t.dataset.locationNote);if(item){item.notes=t.value;DMStorage.write('dm-companion-saved-shops-v1',savedShops);}});
$('locationLibraryList').addEventListener('click',e=>{const b=e.target.closest('[data-delete-location]');if(!b)return;if(!confirm('Delete this location?'))return;savedShops=savedShops.filter(x=>x.id!==b.dataset.deleteLocation);DMStorage.write('dm-companion-saved-shops-v1',savedShops);renderLibrary();if(typeof refreshHomeBadges==='function')refreshHomeBadges();});

function mountSpecialistTools(){
 const mount=$('locationSpecialistTools');
 if(!mount)return;
 const tools=[
  ['shopCatalogue','Shop catalogue & stock','Browse standard stock, search items and save a shop to this campaign.'],
  ['shopGenerator','Generate a shop','Create a shop with a business type, proprietor, local lore, featured stock and unusual finds.'],
  ['shopTavernPanel','Create a tavern or inn','Generate an atmosphere, proprietor, food, drink and a memorable feature.']
 ];
 tools.forEach(([id,title,description])=>{
  const panel=$(id);if(!panel)return;
  panel.hidden=false;
  const details=document.createElement('details');
  details.className='location-specialist-card';
  const summary=document.createElement('summary');
  summary.textContent=title;
  const intro=document.createElement('p');
  intro.className='location-specialist-description';
  intro.textContent=description;
  details.append(summary,intro,panel);
  mount.appendChild(details);
 });
 const legacy=$('locationLegacyTools');
 if(legacy)legacy.hidden=true;
 mount.addEventListener('click',event=>{
  const button=event.target.closest('#saveCatalogueShop,#saveGeneratedShop,#saveTavern');
  if(!button)return;
  const scope=$('locationCampaignScope')?.value||activeId()||'all';
  ['catalogueCampaignVisibility','tavernCampaignVisibility','generatedShopCampaignVisibility'].forEach(id=>{
   const select=$(id);if(select)select.value=scope;
  });
 },true);
 mount.addEventListener('click',event=>{
  if(event.target.closest('#saveCatalogueShop,#saveGeneratedShop,#saveTavern')){
   renderLibrary();
   if(typeof refreshHomeBadges==='function')refreshHomeBadges();
  }
 });
}

$('locationCampaignScope').innerHTML=campaignOptions(activeId()||'all');
mountSpecialistTools();
renderDiscover();renderLibrary();
})();
