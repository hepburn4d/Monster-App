/* Locations world builder — reference discovery, quick creation and campaign library. */
(function(){
'use strict';
const root=document.getElementById('shopsScreen');
if(!root)return;
const references=[
 {id:'faerun',name:'Faerûn',type:'setting',parentId:null,summary:'The continent of Faerûn is home to many distinct regions, realms and cultures.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'north',name:'The North',type:'region',parentId:'faerun',summary:'Harsh weather, Underdark menaces and isolation threaten the people of Icewind Dale and other settlements in this dangerous land.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'sword-coast',name:'Sword Coast',type:'region',parentId:'faerun',summary:'Some of Faerûn’s largest and best-known cities lie along the west coast, connected by trade and shared history.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'heartlands',name:'Heartlands',type:'region',parentId:'faerun',summary:'The rich and powerful realms of Cormyr and Sembia surround the frontier settlements of the Dalelands and a legendary elven ruin.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'lands-intrigue',name:'Lands of Intrigue',type:'region',parentId:'faerun',summary:'Amn, Calimshan and Tethyr have avoided war for centuries, concealing a long history of political schemes.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'vilhon-reach',name:'Vilhon Reach',type:'region',parentId:'faerun',summary:'The Emerald Enclave’s mystic island of Ilighôn lies at the entrance to the Vilhon Reach. Wielding arcane magic is a crime in most of the region.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'anauroch',name:'Anauroch',type:'region',parentId:'faerun',summary:'An inhospitable desert and adjoining glacier crossed by nomads and trade caravans.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'arcane-empires',name:'Arcane Empires',type:'region',parentId:'faerun',summary:'Three eastern realms are ruled by wielders of arcane magic: Rashemen, Aglarond and Thay.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'forgotten-lands',name:'Forgotten Lands',type:'region',parentId:'faerun',summary:'The remote northeast of Faerûn, known for mineral wealth and long-lost magical secrets.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'old-empires',name:'Old Empires',type:'region',parentId:'faerun',summary:'The ancient realms of Chessenta, Mulhorand and Unther are ruled by living gods.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'trackless-sea',name:'Trackless Sea',type:'region',parentId:'faerun',summary:'Island nations isolated from one another but united by their dependence on the sea.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'icewind-dale',name:'Icewind Dale',type:'area',parentId:'north',summary:'A harsh northern region of lakeside settlements, mines, pine forests and snowy plains. Its people contend with the cold and dangers hidden in the wilderness.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'ten-towns',name:'Ten-Towns',type:'area',parentId:'icewind-dale',summary:'A scattering of settlements on the rocky shores of Maer Dualdon, Lac Dinneshere and Redwaters. Not all are large enough to be called towns.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'bremen',name:'Bremen',type:'settlement',parentId:'ten-towns',summary:'A sleepy fishing and trapping village at the mouth of the Shaengarne River. Summer floods draw visitors searching the floodplain for treasure.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'bremen-buried-treasure',name:'Buried Treasure',type:'inn',parentId:'bremen',summary:'Bremen’s single inn caters to treasure hunters during the summer and is nearly empty for the rest of the year. It is run by Cora Mulphoon.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'bremen-ewins-trinkets',name:'Ewin’s Trinkets',type:'shop',parentId:'bremen',summary:'A place where unusual valuables found in the floodplain can turn up for sale as junk.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'bremen-five-tavern',name:'Five-Tavern Center',type:'tavern',parentId:'bremen',summary:'A local venue where unusual valuables from the floodplain might be wagered.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'bremen-shaengarne-street',name:'Shaengarne Street, docks and warehouses',type:'landmark',parentId:'bremen',summary:'The street follows the river from the floodplain past the settlement founder’s statue to the docks and warehouses at the north end of the village.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'caer-dineval',name:'Caer-Dineval',type:'settlement',parentId:'ten-towns',summary:'An embattled village where residents have turned to Auril for protection from fiends and other monsters. Its homes are barred and most businesses are closed.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'dinevs-rest',name:'Dinev’s Rest',type:'inn',parentId:'caer-dineval',summary:'The village’s sole inn and tavern: a drafty old building with a bent weather vane shaped like a rearing dragon. Roark keeps the inn and Karou Salafan cooks.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'frostshrine',name:'Frostshrine',type:'temple',parentId:'caer-dineval',summary:'Once the Uphill Climb tavern, this building is now a shrine to Auril and a guardhouse defending the village against the castle.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'caer-watchtower',name:'The Watchtower',type:'landmark',parentId:'caer-dineval',summary:'The old harbor watchtower became the speaker’s house and now safeguards the village’s food stores and armory.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'caer-konig',name:'Caer-Konig',type:'settlement',parentId:'ten-towns',summary:'A tiny, isolated settlement on the far shore of Lac Dinneshere, built in terraces rising from its docks and natural harbor.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'frozenfar-expeditions',name:'Frozenfar Expeditions',type:'shop',parentId:'caer-konig',summary:'A supplier of adventuring gear, dogsleds and sled dogs, run by the experienced dwarf guide Jarthra Farzassh.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'hook-line-sinker',name:'Hook, Line, and Sinker',type:'tavern',parentId:'caer-konig',summary:'A tavern run by Eglendar “Glen” Korr, known for its free half-pint, generous drink and a drinking contest at last call.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'bryn-shander',name:'Bryn Shander',type:'settlement',parentId:'ten-towns',summary:'The largest of the Ten-Towns and a hub for trade and travel.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'dougans-hole',name:'Dougan’s Hole',type:'settlement',parentId:'ten-towns',summary:'The smallest and most desperate of the Ten-Towns, troubled by a bloody curse.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'easthaven',name:'Easthaven',type:'settlement',parentId:'ten-towns',summary:'A Ten-Towns settlement whose unusual attraction is the remains of a chardalyn dragon that attacked it.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'good-mead',name:'Good Mead',type:'settlement',parentId:'ten-towns',summary:'Bee cultivation and mead production drive trade and travel to this settlement.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'lonelywood',name:'Lonelywood',type:'settlement',parentId:'ten-towns',summary:'A village in which every citizen hides a secret.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'targos',name:'Targos',type:'settlement',parentId:'ten-towns',summary:'A prosperous fishing town taken over by the Zhentarim.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'termalaine',name:'Termalaine',type:'settlement',parentId:'ten-towns',summary:'A settlement where access to the Underdark has revitalised the mining industry.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'shadowdale',name:'Shadowdale Town',type:'settlement',parentId:'heartlands',summary:'A Dalelands town associated with heroes such as Elminster and Storm Silverhand. It has temples, shops, workshops, a mill and farms.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'druids-grove',name:'Druid’s Grove',type:'landmark',parentId:'shadowdale',summary:'A circle of ancient menhirs north of town, once used by druids. Fey dwell nearby and the border with the Feywild is thin.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'house-of-lady',name:'House of the Lady',type:'temple',parentId:'shadowdale',summary:'A temple to Tymora at the west end of town that also serves as a gambling hall and tavern. It is overseen by the halfling priest Marigold Gambol.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'morningdawn-hall',name:'Morningdawn Hall',type:'temple',parentId:'shadowdale',summary:'A replacement for Shadowdale’s original temple to Lathander, with a tall spire, east-facing prayer hall and adjoining clergy buildings.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'elminster-tower',name:'Elminster’s Tower',type:'landmark',parentId:'shadowdale',summary:'A former windmill on the southern edge of the Old Skull, restored after an attack and now locked and abandoned.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'baldurs-gate',name:'Baldur’s Gate',type:'city',parentId:'sword-coast',summary:'A major coastal city on the Sword Coast, suited to gritty urban fantasy and intrigue.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'waterdeep',name:'Waterdeep',type:'city',parentId:'sword-coast',summary:'One of the Sword Coast’s great coastal cities and a member of the Lords’ Alliance.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'candlekeep',name:'Candlekeep',type:'landmark',parentId:'sword-coast',summary:'The greatest library in Faerûn, located on the Sword Coast.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'elturel',name:'Elturel',type:'city',parentId:'sword-coast',summary:'A named settlement of the Sword Coast region.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'daggerford',name:'Daggerford',type:'settlement',parentId:'sword-coast',summary:'A settlement included among the Lords’ Alliance members.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'amphail',name:'Amphail',type:'settlement',parentId:'sword-coast',summary:'A settlement included among the Lords’ Alliance members.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'neverwinter',name:'Neverwinter',type:'city',parentId:'north',summary:'The City of Skilled Hands is rebuilding under Lord Dagult Neverember after volcanic devastation and the sealing of a great chasm to the Underdark.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'luskan',name:'Luskan',type:'city',parentId:'north',summary:'The City of Sails is a troubled port ruled by five pirate lords known as High Captains. The Hosttower of the Arcane rises above its docks.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'mirabar',name:'Mirabar',type:'city',parentId:'north',summary:'A wealthy city on the Mirar River, with a dwarven undercity of tunnels, forges, foundries and mines.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'silverymoon',name:'Silverymoon',type:'city',parentId:'north',summary:'The Gem of the North is a cosmopolitan haven of learning, music and culture, protected by the Knights in Silver and magical defences.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'arrabar',name:'Arrabar',type:'city',parentId:'vilhon-reach',summary:'The capital of Chondath, ruled from the grand palace called the Generon.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'chondalwood',name:'Chondalwood',type:'landmark',parentId:'vilhon-reach',summary:'A forest associated with rumours of the hidden wood-elf city-state of Rucien-Xan.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'ilighon',name:'Ilighôn',type:'landmark',parentId:'vilhon-reach',summary:'A mystic island at the entrance to the Vilhon Reach.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'calimshan-realm',name:'Calimshan',type:'realm',parentId:'lands-intrigue',summary:'A high-magic realm where desert genies contrast with the sophisticated wonders of Calimport.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'calimport',name:'Calimport',type:'city',parentId:'calimshan-realm',summary:'A city thousands of years old, known for the sophisticated wonders of Calimshan.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'cormyr',name:'Cormyr',type:'realm',parentId:'heartlands',summary:'One of the rich and powerful realms of the Heartlands.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'sembia',name:'Sembia',type:'realm',parentId:'heartlands',summary:'One of the rich and powerful realms of the Heartlands.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'dalelands',name:'Dalelands',type:'area',parentId:'heartlands',summary:'Frontier settlements lie among the powerful Heartlands realms of Cormyr and Sembia.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'amn',name:'Amn',type:'realm',parentId:'lands-intrigue',summary:'A realm of the Lands of Intrigue, whose long political history sits beneath centuries without war between its neighbours.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'tethyr',name:'Tethyr',type:'realm',parentId:'lands-intrigue',summary:'A realm of the Lands of Intrigue, alongside Amn and Calimshan.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'rashemen',name:'Rashemen',type:'realm',parentId:'arcane-empires',summary:'An eastern realm ruled by masked witches.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'aglarond',name:'Aglarond',type:'realm',parentId:'arcane-empires',summary:'An eastern realm ruled by sorcerers.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'thay',name:'Thay',type:'realm',parentId:'arcane-empires',summary:'An eastern realm ruled by the infamous Red Wizards.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'chessenta',name:'Chessenta',type:'realm',parentId:'old-empires',summary:'One of the ancient realms of the Old Empires.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'mulhorand',name:'Mulhorand',type:'realm',parentId:'old-empires',summary:'One of the ancient realms of the Old Empires, ruled by living gods.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'unther',name:'Unther',type:'realm',parentId:'old-empires',summary:'One of the ancient realms of the Old Empires, ruled by living gods.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'menzoberranzan',name:'Menzoberranzan',type:'city',parentId:'north',summary:'A named place associated with the North in the reference library.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'high-moor',name:'High Moor',type:'landmark',parentId:'sword-coast',summary:'A named wilderness landmark associated with the Sword Coast reference.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'undermountain',name:'Undermountain',type:'landmark',parentId:'sword-coast',summary:'A named landmark associated with the Sword Coast reference.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'alaghoon',name:'Alaghôn',type:'city',parentId:'vilhon-reach',summary:'A named place in the Vilhon Reach.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'gulthmere',name:'Gulthmere',type:'landmark',parentId:'vilhon-reach',summary:'A named place in the Vilhon Reach.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'ormpetarr',name:'Ormpetarr',type:'settlement',parentId:'vilhon-reach',summary:'A named place in the Vilhon Reach.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'orsraun-mountains',name:'Orsraun Mountains',type:'landmark',parentId:'vilhon-reach',summary:'A named mountain range in the Vilhon Reach.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'moonshea-isles',name:'Moonshae Isles',type:'area',parentId:'trackless-sea',summary:'An island setting for fairy tales and adventure at sea, threatened by a corrupting magical curse.',source:'Forgotten Realms: Heroes of Faerûn'}
];
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let activeTab='discover';
let currentNodeId='faerun';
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
function typeLabel(type){return ({setting:'Setting',region:'Region',realm:'Realm',area:'Area',city:'City',settlement:'Settlement',landmark:'Landmark',shop:'Shop',inn:'Inn / tavern',tavern:'Tavern',temple:'Temple',poi:'Point of interest'})[type]||'Location';}
function childrenOf(id){return references.filter(x=>x.parentId===id);}
function nodePath(item){const path=[];let current=item;while(current){path.unshift(current);current=current.parentId?references.find(x=>x.id===current.parentId):null;}return path;}
function regionOf(item){let current=item;while(current&&current.type!=='region')current=current.parentId?references.find(x=>x.id===current.parentId):null;return current?.id||'';}
function renderBreadcrumb(){const node=references.find(x=>x.id===currentNodeId);const path=node?nodePath(node):[];$('locationBreadcrumb').innerHTML=path.map((item,i)=>'<button type="button" data-location-breadcrumb="'+esc(item.id)+'"'+(i===path.length-1?' aria-current="location"':'')+'>'+esc(item.name)+'</button>').join('<span aria-hidden="true">›</span>');}
function renderDiscover(){
 const q=($('locationSearch')?.value||'').trim().toLowerCase(),region=$('locationRegionFilter')?.value||'';
 const searching=!!q;
 const items=searching?references.filter(x=>(x.name+' '+x.summary+' '+x.source+' '+nodePath(x).map(p=>p.name).join(' ')).toLowerCase().includes(q)):childrenOf(currentNodeId).filter(x=>!region||regionOf(x)===region||x.id===region);
 renderBreadcrumb();
 const current=references.find(x=>x.id===currentNodeId);
 $('locationDiscoverHeading').textContent=searching?'Search results':(current?.name||'Explore Faerûn');
 $('locationDiscoverDescription').textContent=searching?'Matching entries from across the reference library. Their full hierarchy is shown beneath each name.':(current?.summary||'Choose a region to begin exploring the Forgotten Realms.');
 $('locationDiscoverList').innerHTML=items.length?items.map(item=>{
  const children=childrenOf(item.id),path=nodePath(item).slice(0,-1).map(p=>p.name).join(' › ');
  return '<article class="location-reference-card"><div class="location-card-meta"><span>'+esc(typeLabel(item.type))+'</span><span>'+esc(item.source||'Reference library')+'</span></div><h4>'+esc(item.name)+'</h4>'+(searching?'<small class="location-hierarchy-path">'+esc(path)+'</small>':'')+'<p>'+esc(item.summary)+'</p><div class="location-reference-actions">'+(children.length?'<button type="button" class="location-explore-button" data-open-location="'+esc(item.id)+'">Explore '+children.length+' '+(children.length===1?'place':'places')+' <span aria-hidden="true">›</span></button>':'<span class="location-leaf-label">End of reference entry</span>')+'<button type="button" class="location-add-button" data-import-location="'+esc(item.id)+'">＋ Add to campaign</button></div></article>';
 }).join(''):'<div class="location-empty">No matching places here. Try another search or go back a level.</div>';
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
function importReference(id){
 const item=references.find(x=>x.id===id);if(!item)return;
 const existing=savedShops.find(x=>x.referenceKey===item.id&&x.campaignId===scopeForNew());
 if(existing){alert('This reference is already in your location library.');return;}
 const path=nodePath(item),parentPath=path.slice(0,-1).map(x=>x.name).join(' › ');
 addRecord({title:item.name,summary:item.summary,area:parentPath,locationType:'reference',referenceType:item.type,source:item.source||'Forgotten Realms reference',sourceDetail:item.sourceDetail||'',referenceKey:item.id,referenceId:item.id,referenceParentId:item.parentId||'',referencePath:path.map(x=>x.name),notes:'',campaignId:scopeForNew()});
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
$('locationRegionFilter').innerHTML='<option value="">All regions</option>'+references.filter(x=>x.type==='region').map(x=>'<option value="'+esc(x.id)+'">'+esc(x.name)+'</option>').join('');
$('locationRegionFilter').addEventListener('change',renderDiscover);
$('locationBreadcrumb').addEventListener('click',e=>{const b=e.target.closest('[data-location-breadcrumb]');if(b){currentNodeId=b.dataset.locationBreadcrumb;$('locationSearch').value='';renderDiscover();}});
$('locationCreateForm').addEventListener('submit',createLocation);
$('locationLibrarySearch').addEventListener('input',renderLibrary);
$('locationLibraryScope').addEventListener('change',renderLibrary);
$('locationDiscoverList').addEventListener('click',e=>{const open=e.target.closest('[data-open-location]');if(open){currentNodeId=open.dataset.openLocation;$('locationSearch').value='';$('locationRegionFilter').value='';renderDiscover();return;}const b=e.target.closest('[data-import-location]');if(b)importReference(b.dataset.importLocation);});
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
