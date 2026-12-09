const monsters=JSON.parse(document.getElementById('monster-data').textContent);
const select=document.getElementById('monsterSelect'),search=document.getElementById('search'),count=document.getElementById('resultCount');
const result=document.getElementById('monster'),empty=document.getElementById('empty');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const monsterSpellLookup=new Map((window.SPELLS||[]).map(sp=>[sp.name.toLowerCase(),sp]));
function inline(s){
 return esc(s)
  .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
  .replace(/\*(.+?)\*/g,(match,name)=>{
   const sp=monsterSpellLookup.get(name.toLowerCase());
   return sp?'<button type="button" class="monster-spell-link" data-monster-spell="'+esc(sp.name)+'">'+esc(name)+'</button>':'<em>('+name+')</em>';
  })
  .replace(/(<\/button>),\s*(?=<button type="button" class="monster-spell-link")/g,'$1')
  .replace(/(<button type="button" class="monster-spell-link"[^>]*>.*?<\/button>)(\s*\([^)]*\))?/g,(match,link,note)=>'<span class="monster-spell-entry">'+link+(note?'<span class="monster-spell-note">'+note.trim()+'</span>':'')+'</span>')
  .replace(/\n/g,'<br>');
}

/* Shop catalogue and generator */
const shopFormats={
 wagon:{name:"Travelling wagon",line:"A creaking, brightly painted wagon is parked where trade is good. The owner can be gone before dawn."},
 street:{name:"Street merchant",line:"A folding stall, a patched awning and a crowd of passers-by. Stock is compact, visible and easy to pack away."},
 new:{name:"Newly opened shop",line:"Fresh paint and an ambitious sign announce a business still trying to win its first loyal customers."},
 established:{name:"Established storefront",line:"A permanent premises with familiar customers, regular suppliers and a reputation in the neighbourhood."},
 dealer:{name:"Private dealer",line:"There is no public sign. Customers are admitted by introduction, appointment or a discreet knock."},
 dodgy:{name:"Dodgy shop",line:"The front window is dusty, the locks are new and the proprietor is very particular about who is allowed inside."}
};
const shopFirst=["The Gilded","The Crooked","The Wandering","The Copper","The Sleeping","The Fox and","The Last","The Lucky","The Brass","The Velvet","The Bent"];
const shopLast=["Lantern","Dragon","Stag","Key","Coffer","Quill","Cauldron","Anvil","Raven","Compass","Candle"];
const ownerFirst=["Mara","Dorin","Vessa","Old Hobb","Tamsin","Rurik","Nella","Bram","Ysra","Perrin","Ketta","Silas"];
const ownerLast=["Thorn","Coppervein","Mallow","Blackbriar","Underbough","Fen","Ashdown","Quickstep","Vell","Morn"];
const ownerTraits=["cheerful but relentlessly inquisitive","quiet, watchful and difficult to impress","boisterous, generous with stories and terrible at whispering","polite, calculating and always three steps ahead","nervous around guards but charming with customers","proud of their craft and easily offended by careless handling"];
const shopLore=[
"The proprietor inherited the business from a relative who vanished on a routine delivery. Their old ledger still contains one unpaid account, updated in fresh ink every month.",
"A local adventuring company once used this place as a safe house. The owner denies knowing them, but one floorboard is newer than the rest.",
"The shop's most loyal customer has not visited in years. Every week, the proprietor still sets aside a parcel in their name.",
"A fire destroyed the previous premises. The owner rebuilt with the help of neighbours and quietly gives discounts to anyone who helped.",
"The proprietor claims one item in the shop saved their life. They refuse to say which one, and become uncomfortable if asked.",
"The shop stands on a site with a curious history. At certain hours, the shelves creak as if someone unseen is browsing.",
"The owner is saving to buy back a family heirloom sold during a famine. They recognise fine workmanship immediately.",
"A supplier disappeared on the road last season. The owner has received three recent deliveries bearing that supplier's mark."
];
const shopHooks=[
"A nervous courier arrives asking whether a particular parcel has been delivered.",
"Two customers quietly argue over who has the right to buy the same item.",
"A town guard asks the proprietor about a missing person who was seen nearby.",
"The owner offers a discount if the party can retrieve a late shipment.",
"A regular customer recognises one of the characters, but gets their name wrong.",
"A small fire, broken bottle or sudden commotion distracts everyone at the counter.",
"Someone has left a sealed package with instructions not to open it until sunset.",
"The proprietor mentions a rival merchant who has started selling suspiciously similar goods."
];
function pickShop(a){return a[Math.floor(Math.random()*a.length)];}
function rarityTier(r){return ({Common:0,Uncommon:1,Rare:2,"Very Rare":3,Legendary:4,Artifact:5,Special:1})[r]??0;}
function weightedShopFind(shop,bias){const pool=shop.special||[];const weights=pool.map(x=>Math.pow(1+bias*.8,rarityTier(x[1])));let roll=Math.random()*weights.reduce((a,b)=>a+b,0);for(let i=0;i<pool.length;i++){roll-=weights[i];if(roll<=0)return pool[i];}return pool[pool.length-1];}
function shopFindCards(shop,bias,count){const used=new Set(),out=[];for(let i=0;i<count&&i<shop.special.length;i++){let item,tries=0;do{item=weightedShopFind(shop,bias);tries++;}while(used.has(item[0])&&tries<30);used.add(item[0]);out.push(item);}return out;}
function shopStockCard(item){const homebrew=item[0].includes("[HB]");return '<div class="shop-stock-item"><strong>'+esc(item[0])+(homebrew?' <span class="shop-tag">Homebrew</span>':'')+'</strong><span class="shop-price">'+esc(item[1])+'</span><small>'+esc(item[2])+'</small></div>';}
function shopSpecialCard(item){return '<div class="shop-generated-find"><strong>'+esc(item[0])+' <span class="shop-tag">'+esc(item[1])+'</span></strong><small>'+esc(item[2])+' · '+esc(item[3])+'</small></div>';}
let selectedShopId=SHOP_TYPES[0].id;
function getSelectedShop(){return SHOP_TYPES.find(x=>x.id===selectedShopId)||SHOP_TYPES[0];}
const shopStoreKey='dm-companion-saved-shops-v1';
let savedShops=[];
try{const stored=JSON.parse(localStorage.getItem(shopStoreKey)||'[]');savedShops=Array.isArray(stored)?stored:[];}catch{}
let latestGeneratedShop=null;
function persistSavedShops(){localStorage.setItem(shopStoreKey,JSON.stringify(savedShops));renderSavedShops();}
function saveShop(shop){savedShops.unshift({...shop,campaignId:shop.campaignId||'all',locationType:shop.locationType||'shop',id:Date.now()+'-'+Math.random().toString(36).slice(2,8),notes:shop.notes||''});persistSavedShops();document.getElementById('shopSavedCount').textContent='('+savedShops.length+')';}
function renderSavedShops(){
 const list=document.getElementById('shopSavedList');if(!list)return;const visible=savedShops.filter(isVisibleInActiveCampaign);
 document.getElementById('shopSavedCount').textContent='('+visible.length+')';
 list.innerHTML=visible.length?visible.map(shop=>'<article class="shop-saved-card" data-saved-shop="'+esc(shop.id)+'"><span class="shop-type-badge">'+esc(shop.locationType==='poi'?(shop.poiType||'Point of interest'):shop.locationType==='tavern'?(shop.kind||'Tavern & inn'):'Shop')+'</span><h4>'+esc(shop.title)+'</h4><p class="shop-muted">'+esc(shop.area||'')+'</p><p>'+esc(shop.summary||'')+'</p>'+campaignChoicesHtml(shop.campaignId||'all','shopScope-'+esc(shop.id))+(shop.stock?.length?'<details><summary>Stock ('+shop.stock.length+')</summary><div class="shop-stock-list">'+shop.stock.map(shopStockCard).join('')+'</div></details>':'')+(shop.finds?.length?'<details><summary>Unusual finds ('+shop.finds.length+')</summary><div class="shop-generated-finds">'+shop.finds.map(shopSpecialCard).join('')+'</div></details>':'')+'<label class="shop-muted" for="shopNote-'+esc(shop.id)+'">Campaign notes</label><textarea id="shopNote-'+esc(shop.id)+'" data-shop-note="'+esc(shop.id)+'" placeholder="Add location, proprietor details, quests, prices agreed, or other notes…">'+esc(shop.notes||'')+'</textarea><div class="shop-actions"><button type="button" data-delete-shop="'+esc(shop.id)+'">Delete</button></div></article>').join(''):'<div class="shop-empty">No locations are assigned to this campaign yet. Locations set to All campaigns will also appear here.</div>';
}
function renderShopCatalogue(){
 const shop=getSelectedShop(),q=(document.getElementById('shopStockSearch').value||'').trim().toLowerCase();
 document.getElementById('shopTypeIntro').innerHTML='<h3>'+esc(shop.name)+'</h3><p class="shop-muted">'+esc(shop.tagline)+'</p><p>'+esc(shop.description)+'</p>';
 const stock=shop.stock.filter(x=>!q||x.join(' ').toLowerCase().includes(q));
 document.getElementById('shopStockList').innerHTML=stock.length?stock.map(shopStockCard).join(''):'<div class="shop-empty">No stock matches that search.</div>';
}
function populateShopSelects(){
 const opts=SHOP_TYPES.map(x=>'<option value="'+x.id+'">'+esc(x.name)+'</option>').join('');
 document.getElementById('shopTypeSelect').innerHTML=opts;
 document.getElementById('generatedShopType').innerHTML='<option value="random">Surprise me</option>'+opts;
}
function openShopScreen(){populateShopSelects();document.getElementById('shopTypeSelect').value=selectedShopId;renderShopCatalogue();renderSavedShops();showAppScreen('shopsScreen');}
function openSavedLocationById(id){
 const place=savedShops.find(x=>x.id===id);if(!place){alert('This saved location could not be found. It may have been deleted.');return;}
 openShopScreen();
 document.querySelector('[data-shop-mode="saved"]')?.click();
 requestAnimationFrame(()=>{const card=document.querySelector('[data-saved-shop="'+CSS.escape(id)+'"]');if(card){card.scrollIntoView({behavior:'smooth',block:'center'});card.classList.add('campaign-link-highlight');setTimeout(()=>card.classList.remove('campaign-link-highlight'),1800);}});
}

function showShopFinds(shop,finds,target){document.getElementById(target).innerHTML='<div class="shop-result"><h3>Unusual finds today</h3><p class="shop-muted">'+finds.length+' item'+(finds.length===1?'':'s')+' turned up in the stockroom or display case.</p><div class="shop-generated-finds">'+finds.map(shopSpecialCard).join('')+'</div></div>';}
document.querySelectorAll('[data-shop-mode]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-shop-mode]').forEach(x=>x.classList.toggle('active',x===b));const mode=b.dataset.shopMode;document.getElementById('shopCatalogue').hidden=mode!=='catalogue';document.getElementById('shopGenerator').hidden=mode!=='generator';document.getElementById('shopPoiPanel').hidden=mode!=='poi';document.getElementById('shopTavernPanel').hidden=mode!=='taverns';document.getElementById('shopSavedPanel').hidden=mode!=='saved';if(mode==='saved')renderSavedShops();}));
function savePointOfInterest(){const title=document.getElementById('poiName').value.trim(),summary=document.getElementById('poiDescription').value.trim(),area=document.getElementById('poiArea').value.trim(),poiType=document.getElementById('poiType').value;if(!title||!summary){alert('Add a location name and a short description first.');return;}saveShop({title,kind:poiType,locationType:'poi',poiType,area,summary,campaignId:document.getElementById('poiCampaignVisibility')?.value||'all'});document.getElementById('poiName').value='';document.getElementById('poiDescription').value='';document.getElementById('poiArea').value='';}
document.getElementById('savePoi').addEventListener('click',savePointOfInterest);
const tavernNames=['The Gilded Griffin','The Sleeping Wyvern','The Crooked Tankard','The Lantern & Lark','The Stag and Crown','The Last Hearth','The Copper Kettle','The Wandering Minstrel','The Foxglove Inn','The Broken Compass','The Moonlit Boar','The Merry Manticore'];
const tavernAtmospheres=['A warm, crowded common room with a roaring hearth and lively music','A quiet, well-kept inn favoured by merchants and travellers','A smoky alehouse where sailors trade rumours over dice games','A faded coaching inn with creaking floors and an excellent kitchen','A surprisingly elegant tavern hidden behind an unassuming frontage','A rough-and-ready drinking house where adventurers are welcomed'];
const tavernKeepers=['a retired adventurer with a missing finger','a cheerful dwarf who remembers every traveller','a sharp-eyed former caravan guard','a soft-spoken widow with a network of informants','an elderly halfling who runs the kitchen like a military campaign','a tiefling raconteur who knows everyone in town'];
const tavernSpecials=['A map scratched into the underside of a table points to a nearby ruin','The house speciality is a spiced cider that glows faintly in candlelight','A regular customer pays well for news of unusual monsters','One guest room is said to be haunted, but it is always fully booked','The cellar connects to an old smugglers’ passage','A travelling storyteller arrives every new moon'];
const tavernFood=['pepper-roasted boar with root vegetables','onion and mushroom pie with brown ale gravy','honey-glazed ham and fresh bread','spiced river fish with lemon herbs','venison stew served in a trencher loaf'];
const tavernDrink=['dark stout brewed in the cellar','mulled berry wine with warming spices','crisp apple cider from a nearby orchard','strong dwarven ale with a smoky finish','herbal tea and honey for weary travellers'];
function generateTavern(){const pick=a=>a[Math.floor(Math.random()*a.length)],title=pick(tavernNames),summary=pick(tavernAtmospheres)+'. The proprietor is '+pick(tavernKeepers)+'. Rooms are available for travellers. The kitchen serves '+pick(tavernFood)+', and the house drink is '+pick(tavernDrink)+'. '+pick(tavernSpecials)+'.';document.getElementById('tavernName').value=title;document.getElementById('tavernKind').value='Tavern & inn';document.getElementById('tavernDescription').value=summary;document.getElementById('tavernPreview').innerHTML='<div class="shop-result"><span class="shop-type-badge">Tavern &amp; inn</span><h3>'+esc(title)+'</h3><p>'+esc(summary)+'</p></div>';}
document.getElementById('generateTavern').addEventListener('click',generateTavern);
document.getElementById('saveTavern').addEventListener('click',()=>{const title=document.getElementById('tavernName').value.trim(),summary=document.getElementById('tavernDescription').value.trim(),kind=document.getElementById('tavernKind').value,area=document.getElementById('tavernArea').value.trim();if(!title||!summary){alert('Add a name and description, or generate a tavern first.');return;}saveShop({title,summary,kind,area,locationType:'tavern',campaignId:document.getElementById('tavernCampaignVisibility')?.value||'all'});document.getElementById('tavernPreview').innerHTML='<div class="shop-empty">Saved to your location directory.</div>';});
document.getElementById('shopTypeSelect').addEventListener('change',e=>{selectedShopId=e.target.value;renderShopCatalogue();document.getElementById('shopFindResults').innerHTML='';});
document.getElementById('shopStockSearch').addEventListener('input',renderShopCatalogue);
document.getElementById('saveCatalogueShop').addEventListener('click',()=>{const shop=getSelectedShop();saveShop({title:shop.name,kind:'Shop catalogue',locationType:'shop',summary:shop.tagline+' — '+shop.description,shopType:shop.id,stock:shop.stock.map(x=>x.slice()),campaignId:document.getElementById('catalogueCampaignVisibility')?.value||'all'});});
document.getElementById('shopSavedList').addEventListener('change',e=>{const q=e.target.closest('[data-campaign-visibility]');if(!q)return;const shop=savedShops.find(x=>x.id===q.id.replace(/^shopScope-/,''));if(shop){shop.campaignId=q.value;localStorage.setItem(shopStoreKey,JSON.stringify(savedShops));renderSavedShops();}});
document.getElementById('shopSavedList').addEventListener('input',e=>{const id=e.target.dataset.shopNote;if(!id)return;const shop=savedShops.find(x=>x.id===id);if(shop){shop.notes=e.target.value;localStorage.setItem(shopStoreKey,JSON.stringify(savedShops));}});
document.getElementById('shopSavedList').addEventListener('click',e=>{const id=e.target.dataset.deleteShop;if(!id)return;savedShops=savedShops.filter(x=>x.id!==id);persistSavedShops();});

document.getElementById('rollShopFinds').addEventListener('click',()=>{const shop=getSelectedShop(),count=1+Math.floor(Math.random()*6),bias=Number(document.getElementById('shopRarityBias').value);showShopFinds(shop,shopFindCards(shop,bias,count),'shopFindResults');});
document.getElementById('generateShop').addEventListener('click',()=>{
 const requested=document.getElementById('generatedShopType').value,shop=requested==='random'?pickShop(SHOP_TYPES):SHOP_TYPES.find(x=>x.id===requested),formatChoice=document.getElementById('generatedShopFormat').value;
 const chosenFormat=formatChoice==='random'?pickShop(Object.keys(shopFormats)):formatChoice,fmt=shopFormats[chosenFormat],bias=Number(document.getElementById('generatedShopRarity').value),count=1+Math.floor(Math.random()*6),finds=shopFindCards(shop,bias,count);
 const title=pickShop(shopFirst)+' '+pickShop(shopLast),owner=pickShop(ownerFirst)+' '+pickShop(ownerLast),hook=pickShop(shopHooks),lore=pickShop(shopLore);
 const stockCount=Math.min(shop.stock.length,8+Math.floor(Math.random()*6)),featured=shop.stock.slice().sort(()=>Math.random()-.5).slice(0,stockCount);
 latestGeneratedShop={title,kind:fmt.name+' · '+shop.name,locationType:'shop',summary:fmt.line+' Proprietor: '+owner+'. '+shop.description+' Local lore: '+lore+' Something is happening: '+hook,stock:featured.map(x=>x.slice()),finds:finds.map(x=>x.slice()),notes:''};
 document.getElementById('generatedShopResult').innerHTML='<div class="shop-result"><div class="shop-tag">'+esc(fmt.name)+'</div><h3>'+esc(title)+'</h3><div class="shop-subtitle">'+esc(shop.name)+'</div><p>'+esc(fmt.line)+'</p><p>'+esc(shop.description)+'</p><p><strong>Proprietor:</strong> '+esc(owner)+', '+esc(pickShop(ownerTraits))+'.</p><div class="shop-lore"><strong>Local lore</strong><br>'+esc(lore)+'</div><p><strong>Something is happening:</strong> '+esc(hook)+'</p><h3 style="font-size:19px;margin-top:16px">Featured stock</h3><div class="shop-stock-list">'+featured.map(shopStockCard).join('')+'</div><h3 style="font-size:19px;margin-top:16px">Unusual finds</h3><p class="shop-muted">Rolled '+count+' special stock result'+(count===1?'':'s')+'.</p><div class="shop-generated-finds">'+finds.map(shopSpecialCard).join('')+'</div>'+campaignChoicesHtml('all','generatedShopCampaignVisibility')+'<div class="shop-actions" style="margin-top:12px"><button type="button" id="saveGeneratedShop">Save this shop</button><button type="button" id="regenerateShop">Generate another shop</button></div></div>';
 document.getElementById('regenerateShop').addEventListener('click',()=>document.getElementById('generateShop').click());
 document.getElementById('saveGeneratedShop').addEventListener('click',()=>{if(latestGeneratedShop)saveShop({...latestGeneratedShop,campaignId:document.getElementById('generatedShopCampaignVisibility')?.value||'all'});});

});

function crValue(m){return (m.stats.Challenge||'').trim().split(/\s+/)[0]||'Unknown'}
function optionLabel(m){return m.name+(m.stats.Challenge?' · CR '+crValue(m):'')}
const crFilter=document.getElementById('crFilter'),typeFilter=document.getElementById('typeFilter'),randomCr=document.getElementById('randomCr');
const recentKey='monster-manual-recent-v1';
function crNumber(m){const v=crValue(m).replace(/\s/g,'');if(v.includes('/')){const [a,b]=v.split('/').map(Number);return a/b;}const n=Number(v);return Number.isFinite(n)?n:999;}
function creatureType(m){return (m.sizeType||'').match(/\b(Aberration|Beast|Celestial|Construct|Dragon|Elemental|Fey|Fiend|Giant|Humanoid|Monstrosity|Ooze|Plant|Undead)\b/i)?.[0]||'Other';}
function recentIndexes(){try{return JSON.parse(localStorage.getItem(recentKey)||'[]').filter(i=>Number.isInteger(i)&&monsters[i]);}catch{return [];}}
function rememberMonster(index){let recent=recentIndexes().filter(i=>i!==Number(index));recent.unshift(Number(index));localStorage.setItem(recentKey,JSON.stringify(recent.slice(0,8)));}
function monsterButton(m){const i=monsters.indexOf(m);return `<button type="button" class="monster-row" data-monster-index="${i}"><span class="monster-row-name">${esc(m.name)}</span><span class="monster-row-meta">${esc(creatureType(m))} · CR ${esc(crValue(m))}</span></button>`;}
function populateFilters(){
 select.innerHTML='<option value="">Select a monster…</option>'+monsters.map((m,i)=>`<option value="${i}">${esc(optionLabel(m))}</option>`).join('');
 const types=[...new Set(monsters.map(creatureType))].sort();
 typeFilter.innerHTML='<option value="">All creature types</option>'+types.map(t=>`<option value="${esc(t)}">${esc(t)}</option>`).join('');
 const crs=[...new Map(monsters.map(m=>[crValue(m),crValue(m)])).values()].sort((a,b)=>crNumber({stats:{Challenge:a}})-crNumber({stats:{Challenge:b}}));
 randomCr.innerHTML='<option value="">Choose a CR…</option>'+crs.map(cr=>`<option value="${esc(cr)}">CR ${esc(cr)}</option>`).join('');
}
function chooseMonster(index){
 select.value=String(index);
 select.dispatchEvent(new Event('change'));
 rememberMonster(index);
}
function renderMonsterResults(){
 const q=search.value.trim().toLowerCase(),crBand=crFilter.value,type=typeFilter.value;
 const filtered=monsters.filter(m=>{
  const cr=crNumber(m),matchesSearch=!q||(m.name+' '+m.sizeType+' '+Object.values(m.stats).join(' ')+' '+m.intro.habitat).toLowerCase().includes(q);
  let matchesCr=true;
  if(crBand==='0-1')matchesCr=cr<=1;
  else if(crBand==='2-4')matchesCr=cr>=2&&cr<=4;
  else if(crBand==='5-10')matchesCr=cr>=5&&cr<=10;
  else if(crBand==='11-16')matchesCr=cr>=11&&cr<=16;
  else if(crBand==='17-20')matchesCr=cr>=17&&cr<=20;
  else if(crBand==='21+')matchesCr=cr>=21;
  return matchesSearch&&matchesCr&&(!type||creatureType(m)===type);
 });
 count.textContent=`${filtered.length} of ${monsters.length} monsters`;
 const recent=recentIndexes().slice(0,3).map(i=>monsters[i]).filter(m=>filtered.includes(m));
 const recentSection=document.getElementById('recentSection');
 recentSection.hidden=recent.length===0||!!q||!!crBand||!!type;
 document.getElementById('recentResults').innerHTML=recent.map(monsterButton).join('');
 const results=document.getElementById('monsterResults');
 if(!filtered.length){results.innerHTML='<div class="no-results">No monsters match those filters. Try widening your search.</div>';return;}
 if(q||crBand||type){results.innerHTML=filtered.map(monsterButton).join('');return;}
 const groups={};
 filtered.forEach(m=>{const t=creatureType(m);(groups[t]??=[]).push(m);});
 results.innerHTML=Object.entries(groups).sort((a,b)=>a[0].localeCompare(b[0])).map(([type,items])=>`<details class="browse-group"><summary>${esc(type)} <span class="muted">(${items.length})</span></summary><div class="monster-results">${items.map(monsterButton).join('')}</div></details>`).join('');
}
function metric(label,value,icon=''){return `<div class="metric ${label==='Challenge'?'challenge-metric':''}"><span class="metric-label">${icon?`<svg class="metric-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon}</svg>`:''}${esc(label)}</span><strong>${esc(value||'—')}</strong></div>`}
function detail(label,value){if(!value)return '';return `<div class="detail"><b>${esc(label)}</b><span>${esc(value)}</span></div>`}
function spellcastingContent(lines){
 const intro=[];
 const groups=[];
 lines.forEach(line=>{
  const match=line.match(/^([^:]+):\\s*(.*)$/);
  if(!match){if(line.trim())intro.push(line);return;}
  const frequency=match[1].trim(),body=match[2];
  const spells=[];
  const re=/\\*([^*]+)\\*(?:\\s*\\(([^)]*)\\))?/g;
  let token;
  while((token=re.exec(body))!==null){
   const name=token[1].trim(),note=(token[2]||'').trim();
   const spell=monsterSpellLookup.get(name.toLowerCase());
   const label=spell?spell.name:name;
   spells.push('<div class="monster-spellcast-entry"><button type="button" class="monster-spell-link"'+(spell?' data-monster-spell="'+esc(spell.name)+'"':' disabled aria-disabled="true"')+'>'+esc(label)+'</button>'+(note?'<span class="monster-spellcast-note">'+esc(note)+'</span>':'')+'</div>');
  }
  if(spells.length)groups.push('<div class="monster-spellcast-group"><div class="monster-spellcast-frequency">'+esc(frequency)+'</div><div class="monster-spellcast-list">'+spells.join('')+'</div></div>');
  else intro.push(line);
 });
 return (intro.length?'<p>'+intro.map(inline).join('<br>')+'</p>':'')+groups.join('');
}
function features(items,tab,monsterIndex){
 return items.map(item=>{
   const raw=item.content.split(/\n/).map(x=>x.trim()).filter(Boolean);
   const legendaryLine=raw.find(line=>/legendary action uses\s*:/i.test(line));
   const legendaryMatch=legendaryLine?.match(/legendary action uses\s*:\s*(\d+)(?:\s*\(\s*(\d+)\s+in\s+lair\s*\))?/i);
   const legendaryBase=legendaryMatch?Number(legendaryMatch[1]):0;
   const legendaryLairMax=legendaryMatch?.[2]?Number(legendaryMatch[2]):legendaryBase;
   const legendaryKey=String(monsterIndex);
   const legendaryUsed=tab?.legendaryActionUsed?.[legendaryKey]||[];
   const legendaryInLair=!!tab?.legendaryInLair?.[legendaryKey];
   const legendaryMax=legendaryInLair?legendaryLairMax:legendaryBase;
   const legendaryTracker=legendaryMatch?'<div class="legendary-use-tracker"><div class="legendary-use-heading"><span>Legendary actions</span><span class="legendary-use-count">'+legendaryUsed.filter((v,i)=>i<legendaryMax&&v).length+' / '+legendaryMax+' used</span></div><div class="legendary-use-controls"><div class="legendary-use-dots" role="group" aria-label="Legendary action uses">'+Array.from({length:legendaryMax},(_,i)=>'<button type="button" class="legendary-use-dot '+(legendaryUsed[i]?'used':'')+'" data-legendary-use="'+i+'" aria-pressed="'+(!!legendaryUsed[i])+'" aria-label="Legendary action use '+(i+1)+' '+(legendaryUsed[i]?'used':'available')+'"></button>').join('')+'</div>'+(legendaryLairMax>legendaryBase?'<button type="button" class="legendary-lair-toggle '+(legendaryInLair?'active':'')+'" data-legendary-lair aria-pressed="'+legendaryInLair+'">In lair</button>':'')+'</div></div>':'';
   const rendered=[];
   if(legendaryTracker)rendered.push(legendaryTracker);
   for(let i=0;i<raw.length;i++){
    const line=raw[i];
    if(/legendary action uses\s*:/i.test(line))continue;
    const heading=line.match(/^\*{2,3}(.+?)\*{2,3}\.?\s*(.*)$/);
    if(heading&&heading[1].trim().toLowerCase()==='spellcasting'){
     const spellLines=[heading[2]];
     while(i+1<raw.length&&!/^\*{2,3}.+?\*{2,3}\.?/.test(raw[i+1]))spellLines.push(raw[++i]);
     rendered.push('<div class="feature spellcasting-feature"><div class="feature-title-row"><strong>Spellcasting</strong></div>'+spellcastingContent(spellLines)+'</div>');
     continue;
    }
    if(heading){
     const recharge=/\brecharge\s+\d+(?:\s*[–-]\s*\d+)?/i.test(heading[1]);
     const key=monsterIndex+":"+heading[1].replace(/[^a-z0-9]+/gi," ").trim().toLowerCase();
     const used=!!tab?.rechargeUsed?.[key];
     rendered.push('<div class="feature"><div class="feature-title-row"><strong>'+inline(heading[1])+'</strong>'+(recharge?'<button type="button" class="recharge-toggle '+(used?'used':'')+'" data-recharge-key="'+esc(key)+'" aria-pressed="'+used+'" aria-label="'+esc(heading[1])+': '+(used?'used':'ready')+'">'+(used?'Used':'Ready')+'</button>':'')+'</div><p>'+inline(heading[2])+'</p></div>');
     continue;
    }
    if(line.startsWith('- ')){rendered.push('<div class="feature"><p>• '+inline(line.slice(2))+'</p></div>');continue;}
    rendered.push('<div class="feature"><p>'+inline(line)+'</p></div>');
   }
   return rendered.join('');
 }).join('');
}
function closeMonsterSpell(){const overlay=document.getElementById('monsterSpellOverlay');overlay.hidden=true;}
function openMonsterSpell(name){
 const sp=monsterSpellLookup.get(String(name||'').toLowerCase());if(!sp)return;
 document.getElementById('monsterSpellTitle').textContent=sp.name;
 document.getElementById('monsterSpellMeta').textContent=(sp.level===0?'Cantrip':'Level '+sp.level)+' · '+sp.school;
 const facts=[['Casting time',sp.castingTime],['Range',sp.range],['Components',sp.components],['Duration',sp.duration]];
 document.getElementById('monsterSpellFacts').innerHTML=facts.map(([k,v])=>'<div class="monster-spell-fact"><b>'+esc(k)+'</b><span>'+esc(v||'—')+'</span></div>').join('');
 document.getElementById('monsterSpellDescription').innerHTML=spellDescription(sp.description);
 document.getElementById('monsterSpellOverlay').hidden=false;
 document.getElementById('monsterSpellClose').focus();
}
document.getElementById('monsterSpellClose').addEventListener('click',closeMonsterSpell);
document.getElementById('monsterSpellOverlay').addEventListener('click',event=>{if(event.target.id==='monsterSpellOverlay')closeMonsterSpell();});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMonsterSpell();});
result.addEventListener('click',event=>{const link=event.target.closest('[data-monster-spell]');if(link)openMonsterSpell(link.dataset.monsterSpell);});
result.addEventListener('click',event=>{
 const dot=event.target.closest('[data-legendary-use]'),lair=event.target.closest('[data-legendary-lair]');
 if(!dot&&!lair)return;
 const tab=tabs.find(t=>t.id===activeTabId);if(!tab)return;
 const monsterKey=String(tab.monsterIndex);
 if(!tab.legendaryActionUsed)tab.legendaryActionUsed={};
 if(!tab.legendaryInLair)tab.legendaryInLair={};
 if(lair){
  tab.legendaryInLair[monsterKey]=!tab.legendaryInLair[monsterKey];
  showMonster(tab.monsterIndex);return;
 }
 const index=Number(dot.dataset.legendaryUse),used=tab.legendaryActionUsed[monsterKey]||[];
 used[index]=!used[index];tab.legendaryActionUsed[monsterKey]=used;
 showMonster(tab.monsterIndex);
});
result.addEventListener('click',event=>{const recharge=event.target.closest('[data-recharge-key]');if(recharge){const tab=tabs.find(t=>t.id===activeTabId);if(!tab)return;if(!tab.rechargeUsed)tab.rechargeUsed={};const key=recharge.dataset.rechargeKey;tab.rechargeUsed[key]=!tab.rechargeUsed[key];const used=tab.rechargeUsed[key];recharge.classList.toggle('used',used);recharge.textContent=used?'Used':'Ready';recharge.setAttribute('aria-pressed',String(used));recharge.setAttribute('aria-label',recharge.getAttribute('aria-label').replace(/: (ready|used)$/i,used?': used':': ready'));return;}const chip=event.target.closest('[data-monster-condition]');if(!chip)return;const tab=tabs.find(t=>t.id===activeTabId);if(!tab)return;if(!Array.isArray(tab.conditions))tab.conditions=[];const name=chip.dataset.monsterCondition;const index=tab.conditions.indexOf(name);if(index>=0)tab.conditions.splice(index,1);else tab.conditions.push(name);const enabled=tab.conditions.includes(name);chip.setAttribute('aria-pressed',enabled?'true':'false');renderTabs();});
function showMonster(index){
 if(index===''){result.hidden=true;empty.hidden=false;return}
 const m=monsters[Number(index)];if(!m)return;
 const s=m.stats,a=m.abilities;
 empty.hidden=true;result.hidden=false;
 const ac=(s['Armor Class']||'').split(' (')[0];
 const hpMatch=(s['Hit Points']||'').match(/^\s*(\d+)/),hpMax=hpMatch?Number(hpMatch[1]):0;
 const activeTab=tabs.find(t=>t.id===activeTabId);
 if(activeTab&&activeTab.monsterIndex===String(index)){
   if(!Array.isArray(activeTab.conditions))activeTab.conditions=[];
   if(activeTab.hpMax!==hpMax){activeTab.hpMax=hpMax;activeTab.hpCurrent=hpMax;}
   if(typeof activeTab.hpCurrent!=='number')activeTab.hpCurrent=hpMax;
 }
 const hpCurrent=activeTab&&activeTab.monsterIndex===String(index)?activeTab.hpCurrent:hpMax;
 const hpPercent=hpMax>0?Math.max(0,Math.min(100,hpCurrent/hpMax*100)):100;
 const speed=s.Speed||'—',init=s.Initiative||'—';
 const cr=(s.Challenge||'—').trim().match(/^(\d+\s*\/\s*\d+|\d+(?:\.\d+)?)/)?.[0]||'—';
 const abilityHtml=['STR','DEX','CON','INT','WIS','CHA'].map(k=>`<div class="ability"><b>${k}</b><span>${esc(a[k]||'—')}</span></div>`).join('');
 const statFields=['Saving Throws','Skills','Damage Resistances','Damage Vulnerabilities','Immunities','Gear','Senses','Languages'];
 const other=statFields.map(k=>detail(k,s[k])).join('');
 const sectionPriority=title=>{
   const t=title.toLowerCase();
   if(t==='actions')return 0;
   if(t==='legendary actions')return 1;
   if(t==='traits')return 2;
   return 3;
 };
 const orderedSections=[...m.sections].sort((a,b)=>sectionPriority(a.title)-sectionPriority(b.title));
 const sectionHtml=orderedSections.map(sec=>`<details><summary>${esc(sec.title)}</summary><div class="inside">${features([sec],activeTab,String(index))}</div></details>`).join('');
 const intro=m.intro;
 result.innerHTML=`<div class="hero"><div class="eyebrow">${esc((m.sizeType||'').split(',')[0])}</div><h2>${esc(m.name)}</h2></div>
 <div class="metrics"><div class="metric ac-metric"><span class="metric-label">AC</span><div class="ac-shield" aria-label="Armour class ${esc(ac||'—')}"><svg viewBox="0 0 72 82" aria-hidden="true" focusable="false"><path class="shield-outline" d="M36 4 7 15v22c0 19 12 31 29 40 17-9 29-21 29-40V15L36 4Z"/><path class="shield-inner" d="M36 11 14 19v18c0 15 9 26 22 33 13-7 22-18 22-33V19L36 11Z"/></svg><strong>${esc(ac||'—')}</strong></div></div><div class="metric hp-metric" style="--hp-percent:${hpPercent}%"><span class="metric-label"><svg class="metric-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 8.8c0 5.2-8.8 10.2-8.8 10.2S3.2 14 3.2 8.8A4.7 4.7 0 0 1 12 6.2a4.7 4.7 0 0 1 8.8 2.6Z"/></svg>Hit Points</span><div class="hp-value-row"><strong>${hpCurrent}${hpMax?' / '+hpMax:''}</strong><div class="hp-controls"><button type="button" data-hp-step="-10" aria-label="Decrease hit points by 10">−10</button><button type="button" data-hp-step="-1" aria-label="Decrease hit points by 1">−</button><button type="button" data-hp-step="1" aria-label="Increase hit points by 1">＋</button><button type="button" data-hp-step="10" aria-label="Increase hit points by 10">＋10</button></div></div></div>${metric('Speed',speed,'<path d="M3 9h16"/><path d="m15 5 4 4-4 4"/><path d="M3 15h16"/><path d="m15 11 4 4-4 4"/>')}${metric('Challenge',cr,'<path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3L3 9.4l6.3-.9L12 2.8Z"/>')}</div>
 <div class="content">
 <section class="panel"><h3>Ability Scores</h3><div class="abilities">${abilityHtml}</div><details class="combat-collapse" open><summary>Combat details</summary><div class="details">${detail('Initiative',init)}${detail('Hit Dice',s['Hit Points']?.match(/\((.*?)\)/)?.[1]||'')}${other}</div></details></section>
 <section class="panel"><h3>At a glance</h3><div class="details">${detail('Habitat',intro.habitat)}${detail('Treasure',intro.treasure)}</div>
 <div class="monster-condition-box"><h4>Conditions</h4><div class="monster-condition-list">${(quickReferenceData.find(group=>group.title==='Conditions')?.items||[]).map(([name])=>`<button type="button" class="monster-condition-chip" data-monster-condition="${esc(name)}" aria-pressed="${activeTab?.conditions?.includes(name)?'true':'false'}">${esc(name)}</button>`).join('')}</div></div>
 ${sectionHtml||'<p class="muted">No additional features were found in this entry.</p>'}
 ${intro.description?`<details><summary>Description</summary><div class="inside intro"><p>${inline(intro.description)}</p></div></details>`:''}</section></div>`;
}
let tabs=[],activeTabId=null,nextTabId=1;
function shortName(name){
 const words=name.trim().split(/\s+/);
 return words.length>2?words.slice(0,2).join(' '):name;
}
const CR_XP_VALUES=[
 {cr:'0',xp:10},{cr:'1/8',xp:25},{cr:'1/4',xp:50},{cr:'1/2',xp:100},
 {cr:'1',xp:200},{cr:'2',xp:450},{cr:'3',xp:700},{cr:'4',xp:1100},
 {cr:'5',xp:1800},{cr:'6',xp:2300},{cr:'7',xp:2900},{cr:'8',xp:3900},
 {cr:'9',xp:5000},{cr:'10',xp:5900},{cr:'11',xp:7200},{cr:'12',xp:8400},
 {cr:'13',xp:10000},{cr:'14',xp:11500},{cr:'15',xp:13000},{cr:'16',xp:15000},
 {cr:'17',xp:18000},{cr:'18',xp:20000},{cr:'19',xp:22000},{cr:'20',xp:25000},
 {cr:'21',xp:33000},{cr:'22',xp:41000},{cr:'23',xp:50000},{cr:'24',xp:62000},
 {cr:'25',xp:75000},{cr:'26',xp:90000},{cr:'27',xp:105000},{cr:'28',xp:120000},
 {cr:'29',xp:135000},{cr:'30',xp:155000}
];
function monsterXp(monster){
 const challenge=monster?.stats?.Challenge||'';
 const match=challenge.match(/XP\s+([\d,]+)/i);
 if(match)return Number(match[1].replace(/,/g,''));
 const raw=(challenge.match(/^\s*(\d+\s*\/\s*\d+|\d+(?:\.\d+)?)/)||[])[1];
 if(!raw)return 0;
 const clean=raw.replace(/\s/g,'');
 const numeric=clean.includes('/')?(()=>{const [a,b]=clean.split('/').map(Number);return a/b;})():Number(clean);
 const known=CR_XP_VALUES.find(row=>{const c=row.cr;return (c.includes('/')?(()=>{const [a,b]=c.split('/').map(Number);return a/b;})():Number(c))===numeric;});
 return known?.xp||0;
}
const DMG_XP_BUDGETS=[
 [50,75,100],[100,150,200],[150,225,400],[250,375,500],[500,750,1100],
 [600,1000,1400],[750,1300,1700],[1000,1700,2100],[1300,2000,2600],
 [1600,2300,3100],[1900,2900,4100],[2200,3700,4700],[2600,4200,5400],
 [2900,4900,6200],[3300,5400,7800],[3800,6100,9800],[4500,7200,11700],
 [5000,8700,14200],[5500,10700,17200],[6400,13200,22000]
];
const PARTY_STORE_KEY='dm-companion-party-config-v1';
function loadPartyConfig(){
 try{const saved=JSON.parse(localStorage.getItem(PARTY_STORE_KEY)||'null');if(saved&&Array.isArray(saved.members)&&saved.members.length)return saved.members.filter(x=>x&&Number.isInteger(Number(x.level))).map((x,i)=>({name:String(x.name||'Character '+(i+1)).slice(0,32),level:Math.max(1,Math.min(20,Number(x.level)||1))})).slice(0,12);}catch{}
 return Array.from({length:4},(_,i)=>({name:'Character '+(i+1),level:5}));
}
let partyMembers=loadPartyConfig();
function savePartyConfig(){try{localStorage.setItem(PARTY_STORE_KEY,JSON.stringify({members:partyMembers}));}catch{}}
function encounterTotals(){
 const selected=tabs.filter(t=>t.monsterIndex!=null);
 const totalXp=selected.reduce((sum,t)=>sum+monsterXp(monsters[Number(t.monsterIndex)]),0);
 return {totalXp,monsterCount:selected.length,unknownCount:selected.filter(t=>!monsterXp(monsters[Number(t.monsterIndex)])).length};
}
function partyBudgets(){
 return partyMembers.reduce((sum,m)=>{const row=DMG_XP_BUDGETS[m.level-1];return row?sum.map((v,i)=>v+row[i]):sum;},[0,0,0]);
}
function encounterDifficulty(totalXp,budgets){
 if(totalXp<=budgets[0])return {key:'low',label:'Low'};
 if(totalXp<=budgets[1])return {key:'moderate',label:'Moderate'};
 if(totalXp<=budgets[2])return {key:'high',label:'High'};
 return {key:'beyond',label:'Beyond High'};
}
function renderPartyMembers(){
 const list=document.getElementById('partyList');if(!list)return;
 const average=partyMembers.length?partyMembers.reduce((sum,m)=>sum+m.level,0)/partyMembers.length:0;
 document.getElementById('partySummary').textContent=partyMembers.length+' character'+(partyMembers.length===1?'':'s')+' · average level '+average.toFixed(1);
 list.innerHTML=partyMembers.map((m,i)=>'<div class="party-row"><input type="text" maxlength="32" aria-label="Character '+(i+1)+' name" data-party-name="'+i+'" value="'+esc(m.name)+'" placeholder="Character '+(i+1)+'"><select aria-label="'+esc(m.name)+' level" data-party-level="'+i+'">'+Array.from({length:20},(_,n)=>'<option value="'+(n+1)+'"'+(m.level===n+1?' selected':'')+'>Level '+(n+1)+'</option>').join('')+'</select><button type="button" class="party-remove" data-party-remove="'+i+'" aria-label="Remove character '+(i+1)+'" '+(partyMembers.length<=1?'disabled':'')+'>×</button></div>').join('');
 updateEncounterCr();
}
function renderEncounterResult(){
 const target=document.getElementById('encounterResult');if(!target)return;
 const {totalXp,monsterCount,unknownCount}=encounterTotals(),budgets=partyBudgets(),difficulty=encounterDifficulty(totalXp,budgets);
 const thresholds=['Low','Moderate','High'],nextIndex=difficulty.key==='low'?1:difficulty.key==='moderate'?2:2;
 const nextBudget=budgets[nextIndex],progress=nextBudget>0?Math.max(0,Math.min(100,totalXp/nextBudget*100)):0;
 const overHigh=budgets[2]>0?totalXp/budgets[2]:0;
 let warning='';
 if(totalXp>budgets[2]*1.5)warning='<div class="encounter-warning">⚠ Substantially above the party’s High threshold ('+Math.round(overHigh*100)+'% of High). This could be an exceptionally dangerous encounter.</div>';
 else if(totalXp>budgets[2])warning='<div class="encounter-warning">⚠ Above the recommended High-difficulty budget. Consider whether this level of danger is intentional.</div>';
 if(partyMembers.length&&monsterCount>partyMembers.length*2)warning+='<div class="encounter-warning">⚠ More than two monsters per character. The DMG highlights the increased risk from large groups of creatures.</div>';
 if(unknownCount)warning+='<div class="encounter-warning">Some selected monsters have no readable XP value, so the total may be incomplete.</div>';
 if(!totalXp)warning='<div class="encounter-warning">Add monsters to calculate the encounter difficulty.</div>';
 const barLabel=difficulty.key==='beyond'?'Above High budget':(difficulty.key==='high'?'Progress to High':('Progress to '+(difficulty.key==='low'?'Moderate':'High')));
 target.innerHTML='<div class="encounter-result-top"><div class="encounter-result-name '+difficulty.key+'">'+difficulty.label+'</div><div class="encounter-xp-total">'+totalXp.toLocaleString()+' monster XP · '+monsterCount+' monster'+(monsterCount===1?'':'s')+'</div></div><div class="encounter-progress" role="progressbar" aria-label="'+barLabel+'" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+Math.round(progress)+'"><span style="width:'+progress+'%;background:'+(difficulty.key==='low'?'#62b982':difficulty.key==='moderate'?'#d5b64f':difficulty.key==='high'?'#d98b4d':'#c34f5b')+'"></span></div><div class="encounter-xp-total">'+(difficulty.key==='beyond'?Math.round(overHigh*100)+'% of High budget':Math.round(progress)+'% of next threshold')+'</div><div class="encounter-thresholds">'+thresholds.map((label,i)=>'<div class="encounter-threshold"><b>'+label+'</b><span>'+budgets[i].toLocaleString()+' XP</span></div>').join('')+'</div>'+warning;
}
function updateEncounterCr(){
 const {totalXp}=encounterTotals(),display=document.getElementById('encounterCr');
 if(!display)return;
 display.classList.remove('difficulty-low','difficulty-moderate','difficulty-high','difficulty-beyond');
 if(!totalXp){display.textContent='CR —';display.title='No monster XP selected. Tap to configure the party and view the encounter calculator.';renderEncounterResult();return;}
 const closest=CR_XP_VALUES.reduce((best,row)=>Math.abs(row.xp-totalXp)<Math.abs(best.xp-totalXp)?row:best,CR_XP_VALUES[0]);
 const difficulty=encounterDifficulty(totalXp,partyBudgets());
 display.textContent='CR '+closest.cr+' · '+difficulty.label;
 display.classList.add('difficulty-'+difficulty.key);
 display.title='Combined monster XP: '+totalXp.toLocaleString()+' XP. Nearest single-monster CR equivalent: '+closest.cr+'. Encounter difficulty for the saved party: '+difficulty.label+'. Tap to open the calculator.';
 renderEncounterResult();
}
const encounterModalElement=document.getElementById('encounterModal');
if(encounterModalElement&&encounterModalElement.parentElement!==document.body)document.body.appendChild(encounterModalElement);
function openEncounterCalculator(){renderPartyMembers();document.getElementById('encounterModal').classList.add('open');document.getElementById('closeEncounterModal').focus();}
function closeEncounterCalculator(){document.getElementById('encounterModal').classList.remove('open');document.getElementById('encounterCr').focus();}
document.getElementById('encounterCr').addEventListener('click',openEncounterCalculator);
document.getElementById('closeEncounterModal').addEventListener('click',closeEncounterCalculator);
document.getElementById('encounterModal').addEventListener('click',e=>{if(e.target.id==='encounterModal')closeEncounterCalculator();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.getElementById('encounterModal').classList.contains('open'))closeEncounterCalculator();});
document.getElementById('addPartyMember').addEventListener('click',()=>{if(partyMembers.length>=12)return;partyMembers.push({name:'Character '+(partyMembers.length+1),level:5});savePartyConfig();renderPartyMembers();});
document.getElementById('resetParty').addEventListener('click',()=>{if(!confirm('Reset the party to four level 5 characters?'))return;partyMembers=Array.from({length:4},(_,i)=>({name:'Character '+(i+1),level:5}));savePartyConfig();renderPartyMembers();});
document.getElementById('partyList').addEventListener('input',e=>{const i=Number(e.target.dataset.partyName);if(!Number.isInteger(i)||!partyMembers[i])return;partyMembers[i].name=e.target.value;savePartyConfig();});
document.getElementById('partyList').addEventListener('change',e=>{const i=Number(e.target.dataset.partyLevel);if(!Number.isInteger(i)||!partyMembers[i])return;partyMembers[i].level=Number(e.target.value);savePartyConfig();updateEncounterCr();});
document.getElementById('partyList').addEventListener('click',e=>{const b=e.target.closest('[data-party-remove]');if(!b)return;partyMembers.splice(Number(b.dataset.partyRemove),1);savePartyConfig();renderPartyMembers();});

function renderTabs(){
 const nav=document.getElementById('monsterTabs');
 const totals={},groupColors={},palette=['#b86c45','#5d9b9b','#8c78b8','#b28a42','#668eae','#a56d91','#78965b','#b16f63'];
 tabs.forEach(tab=>{if(tab.monsterIndex!=null)totals[tab.monsterIndex]=(totals[tab.monsterIndex]||0)+1;});
 let groupNumber=0;Object.keys(totals).forEach(index=>{groupColors[index]=palette[groupNumber++%palette.length];});
 const seen={};
 const previousScroll=nav.scrollLeft;
 nav.innerHTML=tabs.map(tab=>{
  const monster=tab.monsterIndex==null?null:monsters[Number(tab.monsterIndex)];
  const hpMax=monster?Number((monster.stats['Hit Points']||'').match(/^\s*(\d+)/)?.[1]||0):0;
  const hpCurrent=hpMax?(typeof tab.hpCurrent==='number'?tab.hpCurrent:hpMax):0;
  const hpPercent=hpMax?Math.max(0,Math.min(100,hpCurrent/hpMax*100)):0;let label='Choose monster',groupColor='#99505a',conditionCount=Array.isArray(tab.conditions)?tab.conditions.length:0;
  if(monster){const index=tab.monsterIndex;seen[index]=(seen[index]||0)+1;label=shortName(monster.name)+(totals[index]>1?' ('+seen[index]+')':'');groupColor=groupColors[index];if(hpMax>0&&hpCurrent===0)label='☠ '+label;else if(hpMax>0&&hpPercent<50)label='🩸 '+label;}
  const conditionBadge=conditionCount?'<span class="tab-condition-badge" title="'+conditionCount+' active condition'+(conditionCount===1?'':'s')+'">'+conditionCount+'</span>':'';
  return '<div class="monster-tab '+(tab.id===activeTabId?'active':'')+'" data-tab-id="'+tab.id+'" style="--tab-hp-percent:'+hpPercent+'%;--tab-group-color:'+groupColor+'"><button class="tab-select '+(conditionCount?'has-conditions':'')+'" type="button" data-tab-id="'+tab.id+'" aria-label="'+esc(label)+(conditionCount?'. '+conditionCount+' active condition'+(conditionCount===1?'':'s'):'')+'" aria-current="'+(tab.id===activeTabId?'page':'false')+'"><span class="tab-monster-name">'+esc(label)+'</span>'+conditionBadge+'</button><button class="tab-close" type="button" data-close-id="'+tab.id+'" aria-label="Remove '+esc(label)+' tab" title="Remove monster">×</button></div>';
 }).join('');
 const activeIndex=tabs.findIndex(tab=>tab.id===activeTabId);
 document.getElementById('tabsPrev').disabled=activeIndex<=0;
 document.getElementById('tabsNext').disabled=activeIndex<0||activeIndex>=tabs.length-1;
 nav.scrollLeft=previousScroll;
 updateEncounterCr();
 requestAnimationFrame(()=>{
  const active=nav.querySelector('.monster-tab.active');
  if(!active)return;
  const left=active.offsetLeft-nav.offsetLeft,right=left+active.offsetWidth;
  if(left<nav.scrollLeft)nav.scrollTo({left:Math.max(0,left-4),behavior:'smooth'});
  else if(right>nav.scrollLeft+nav.clientWidth)nav.scrollTo({left:right-nav.clientWidth+4,behavior:'smooth'});
 });
}
function setSelectionVisible(visible){
 const panel=document.getElementById('selectionPanel');
 panel.hidden=!visible;
}
function activateTab(id){
 const previousTab=tabs.find(t=>t.id===activeTabId);
 if(previousTab&&activeTabId!==id)previousTab.scrollY=window.scrollY;
 const tab=tabs.find(t=>t.id===id);if(!tab)return;
 activeTabId=id;renderTabs();
 if(tab.monsterIndex==null){
   result.hidden=true;empty.hidden=false;empty.textContent='Choose a monster above to add it to this tab.';
   empty.innerHTML='Choose a monster above to add it to this tab.<div class="app-version">Version 1.0.0</div>';
   setSelectionVisible(true);select.value='';
 }else{
   showMonster(tab.monsterIndex);
   setSelectionVisible(false);
 }
 requestAnimationFrame(()=>window.scrollTo({top:tab.scrollY||0,behavior:'instant'}));
}
function addMonsterTab(){
 const tab={id:nextTabId++,monsterIndex:null};tabs.push(tab);activateTab(tab.id);
 search.value='';renderMonsterResults();
}
function removeMonsterTab(id){
 tabs=tabs.filter(t=>t.id!==id);
 if(!tabs.length){
   activeTabId=null;result.hidden=true;empty.hidden=false;
   empty.textContent='Choose a monster from the list or search for one to view its stat block.';
   setSelectionVisible(true);renderTabs();return;
 }
 if(activeTabId===id)activateTab(tabs[tabs.length-1].id);else renderTabs();
}

const SAVED_ENCOUNTERS_KEY='dm-companion-saved-encounters-v1';
function readSavedEncounters(){
 try{const value=JSON.parse(localStorage.getItem(SAVED_ENCOUNTERS_KEY)||'[]');return Array.isArray(value)?value.filter(x=>x&&typeof x.id==='string'&&typeof x.name==='string'&&Array.isArray(x.monsters)):[];}
 catch{return [];}
}
function writeSavedEncounters(items){try{localStorage.setItem(SAVED_ENCOUNTERS_KEY,JSON.stringify(items));}catch(error){alert('Unable to save encounters on this device. Check available browser storage.');}}
function renderSavedEncounters(){
 const items=readSavedEncounters(),list=document.getElementById('savedEncounterList'),count=document.getElementById('savedEncounterCount');
 count.textContent=items.length+' saved';
 list.innerHTML=items.length?items.map(item=>{
  const names=item.monsters.map(m=>monsters[Number(m.monsterIndex)]?.name).filter(Boolean);
  const counts={};names.forEach(n=>counts[n]=(counts[n]||0)+1);
  const summary=Object.entries(counts).map(([name,n])=>n>1?n+' × '+name:name).join(' · ');
  return '<div class="saved-encounter-row"><div class="saved-encounter-info"><strong>'+esc(item.name)+'</strong><small>'+item.monsters.length+' creatures · '+esc(summary)+'</small></div><button type="button" data-load-encounter="'+esc(item.id)+'" class="encounter-primary">Load</button><button type="button" class="saved-encounter-delete" data-delete-encounter="'+esc(item.id)+'" aria-label="Delete '+esc(item.name)+'" title="Delete encounter">×</button></div>';
 }).join(''):'<div class="saved-encounter-empty">No saved encounters yet. Select some monsters and save your first encounter.</div>';
}
function saveCurrentEncounter(){
 const selected=tabs.filter(t=>t.monsterIndex!=null&&monsters[Number(t.monsterIndex)]).map(t=>({monsterIndex:Number(t.monsterIndex),hpCurrent:typeof t.hpCurrent==='number'?t.hpCurrent:null,conditions:Array.isArray(t.conditions)?[...t.conditions]:[]}));
 if(!selected.length){alert('Choose at least one monster before saving an encounter.');return;}
 const name=prompt('Name this encounter:','New encounter');if(name===null)return;
 const cleanName=name.trim();if(!cleanName){alert('Please enter an encounter name.');return;}
 const items=readSavedEncounters(),existing=items.find(x=>x.name.toLowerCase()===cleanName.toLowerCase());
 if(existing&&!confirm('An encounter with that name already exists. Replace it?'))return;
 const record={id:existing?.id||('enc-'+Date.now()+'-'+Math.random().toString(36).slice(2,8)),name:cleanName,monsters:selected,updatedAt:new Date().toISOString()};
 if(existing)items[items.findIndex(x=>x.id===existing.id)]=record;else items.unshift(record);
 writeSavedEncounters(items);renderSavedEncounters();
 document.getElementById('savedEncounterLibrary').hidden=false;
}
function loadSavedEncounter(id){
 const encounter=readSavedEncounters().find(x=>x.id===id);if(!encounter)return;
 const valid=encounter.monsters.filter(m=>Number.isInteger(Number(m.monsterIndex))&&monsters[Number(m.monsterIndex)]);
 if(!valid.length){alert('This saved encounter no longer contains any valid monsters.');return;}
 tabs=valid.map(m=>({id:nextTabId++,monsterIndex:String(m.monsterIndex),...(typeof m.hpCurrent==='number'?{hpCurrent:m.hpCurrent}:{}),conditions:Array.isArray(m.conditions)?[...m.conditions]:[]}));
 activeTabId=tabs[0].id;tabs.forEach(t=>t.scrollY=0);
 renderTabs();showMonster(Number(tabs[0].monsterIndex));setSelectionVisible(false);updateEncounterCr();
 document.getElementById('savedEncounterLibrary').hidden=true;
 window.scrollTo({top:0,behavior:'smooth'});
}
document.getElementById('saveEncounter').addEventListener('click',saveCurrentEncounter);
document.getElementById('toggleSavedEncounters').addEventListener('click',()=>{
 const panel=document.getElementById('savedEncounterLibrary');panel.hidden=!panel.hidden;if(!panel.hidden)renderSavedEncounters();
});
document.getElementById('savedEncounterList').addEventListener('click',event=>{
 const load=event.target.closest('[data-load-encounter]');if(load){loadSavedEncounter(load.dataset.loadEncounter);return;}
 const del=event.target.closest('[data-delete-encounter]');if(del){
  const item=readSavedEncounters().find(x=>x.id===del.dataset.deleteEncounter);if(!item||!confirm('Delete the saved encounter “'+item.name+'”?'))return;
  writeSavedEncounters(readSavedEncounters().filter(x=>x.id!==item.id));renderSavedEncounters();
 }
});
renderSavedEncounters();

select.addEventListener('change',()=>{
 if(!select.value)return;
 const selectedIndex=select.value;
 if(activeTabId==null){
   const tab={id:nextTabId++,monsterIndex:null};
   tabs.push(tab);activeTabId=tab.id;
 }
 const tab=tabs.find(t=>t.id===activeTabId);if(!tab)return;
 tab.monsterIndex=selectedIndex;tab.scrollY=0;
 // Keep matching creatures together while preserving the order of existing groups.
 const groupOrder=[];
 tabs.forEach(t=>{if(t.monsterIndex!=null&&!groupOrder.includes(t.monsterIndex))groupOrder.push(t.monsterIndex);});
 const rank=new Map(groupOrder.map((value,index)=>[value,index]));
 tabs.sort((a,b)=>{
   if(a.monsterIndex==null)return b.monsterIndex==null?0:1;
   if(b.monsterIndex==null)return -1;
   return rank.get(a.monsterIndex)-rank.get(b.monsterIndex);
 });
 showMonster(tab.monsterIndex);renderTabs();setSelectionVisible(false);
});
search.addEventListener('input',renderMonsterResults);
crFilter.addEventListener('change',renderMonsterResults);
typeFilter.addEventListener('change',renderMonsterResults);
document.getElementById('monsterResults').addEventListener('click',event=>{const b=event.target.closest('[data-monster-index]');if(b)chooseMonster(Number(b.dataset.monsterIndex));});
document.getElementById('recentResults').addEventListener('click',event=>{const b=event.target.closest('[data-monster-index]');if(b)chooseMonster(Number(b.dataset.monsterIndex));});
document.getElementById('randomMonster').addEventListener('click',()=>{const candidates=monsters.map((m,i)=>({m,i})).filter(x=>{const cr=crNumber(x.m);const crOk=!crFilter.value||(crFilter.value==='0-1'?cr<=1:crFilter.value==='2-4'?cr>=2&&cr<=4:crFilter.value==='5-10'?cr>=5&&cr<=10:crFilter.value==='11-16'?cr>=11&&cr<=16:crFilter.value==='17-20'?cr>=17&&cr<=20:cr>=21);return crOk&&(!typeFilter.value||creatureType(x.m)===typeFilter.value);});const list=candidates.length?candidates:monsters.map((m,i)=>({m,i}));const chosen=list[Math.floor(Math.random()*list.length)];chooseMonster(chosen.i);});
document.getElementById('randomByCr').addEventListener('click',()=>{if(!randomCr.value){randomCr.focus();return;}const candidates=monsters.map((m,i)=>({m,i})).filter(x=>crValue(x.m)===randomCr.value);if(candidates.length){const chosen=candidates[Math.floor(Math.random()*candidates.length)];chooseMonster(chosen.i);}});



/* Loot generator */
const lootCrSelect=document.getElementById('lootCr');
function lootRoll(sides){return 1+Math.floor(Math.random()*sides);}
function lootPick(list){return list[Math.floor(Math.random()*list.length)];}
function lootCrNumber(value){const v=String(value).replace(/\s/g,'');return v.includes('/')?(()=>{const [a,b]=v.split('/').map(Number);return a/b;})():Number(v)||0;}
function lootTier(cr){return cr<1?0:cr<5?1:cr<11?2:cr<17?3:4;}
function lootCoinPurse(cr,amount,style){
 const tier=lootTier(cr),mult=amount==='low'?.55:amount==='generous'?1.8:1;
 const base=[{cp:[2,20],sp:[1,8],gp:[0,2]},{cp:[0,10],sp:[2,20],gp:[1,12]},{sp:[0,20],gp:[8,80],pp:[0,3]},{gp:[20,180],pp:[1,12]},{gp:[100,600],pp:[5,40]}][tier];
 const result={};Object.entries(base).forEach(([unit,range])=>{if(style==='gems')return;const n=Math.floor((range[0]+Math.random()*(range[1]-range[0]+1))*mult);if(n)result[unit]=n;});
 return result;
}
function lootCoinHtml(coins){const labels={cp:'cp',sp:'sp',gp:'gp',pp:'pp'};return Object.entries(coins).map(([k,v])=>'<span class="loot-coin">'+v.toLocaleString()+' '+labels[k]+'</span>').join('')||'<span class="loot-coin">No loose coins</span>';}
const lootValuables=['A silver signet ring bearing a faded crest','A carved ivory game piece','A small gold idol wrapped in cloth','A pouch of polished semi-precious stones','An antique silver brooch','A miniature portrait in a copper frame','A string of freshwater pearls','A ceremonial dagger with a jewelled hilt','A finely worked silver snuffbox','A sealed trade bar stamped with a guild mark','A gemstone worth '+(10+lootRoll(10)*10)+' gp','A gold chain set with tiny garnets'];
const lootMundane=['A weathered map with one location marked in red','A key of unusual make, wrapped in oilcloth','A sealed letter addressed to someone important','A set of bone gaming dice','A potion bottle containing a harmless coloured vapour','A well-made tool bearing a maker’s mark','A trophy taken from a previous victim','A pouch containing strange teeth and feathers','A small journal written in an unfamiliar hand','A folded bounty notice with the creature’s likeness'];
const lootMonsterFinds={
 Any:['A mixed pouch of coins and trade tokens','A valuable trinket taken from a previous victim','A small cache of coins, gems and personal effects'],
 Arcana:['A spell scroll or arcane focus fragment','A crystal prism that glows faintly near magic','A pouch of powdered gemstones used in spellcraft'],
 Armaments:['A serviceable weapon or piece of armour','A bundle of ammunition or specialist tools','A trophy weapon bearing the marks of its previous owner'],
 Implements:['A finely made tool, instrument or ritual implement','A set of artisan’s tools in a worn case','A curious device with a practical but unusual purpose'],
 Individual:['A coin purse, jewellery or personal keepsake','A signet, badge or token identifying an individual','A small collection of personal effects'],
 Relics:['An ancient relic fragment with a faint magical aura','A ceremonial object from a forgotten culture','A carved idol or engraved tablet of uncertain origin'],
 None:['No obvious treasure; perhaps only useful remains or clues']
};
function lootMagicItem(cr){
 const items=window.MAGIC_ITEMS||[],tier=lootTier(cr),allowed=tier===0?['Common']:tier===1?['Common','Uncommon']:tier===2?['Common','Uncommon','Rare']:tier===3?['Uncommon','Rare','Very Rare']:['Rare','Very Rare','Legendary'];
 const choices=items.filter(x=>allowed.includes(x.rarity));return choices.length?lootPick(choices):null;
}
function lootMagicChance(cr,style){const base=[.015,.06,.16,.28,.42][lootTier(cr)];return Math.min(.85,base+(style==='magic'?.35:0));}
const lootGenerated={monster:[],cr:[]};
function lootDetailsText(coins,finds,magic){
 const coinText=Object.entries(coins||{}).map(([unit,value])=>value+' '+unit).join(', ')||'No loose coins';
 return ['Coins: '+coinText,...(finds||[]).map(x=>'• '+x),...(magic?['Magical item: '+magic.name+' ('+magic.rarity+') — '+magic.description]:[])].join('\n');
}
function renderLootCard(title,subtitle,coins,finds,magic,addType=null,addIndex=null){
 return '<div class="loot-result-card"><h4>'+esc(title)+'</h4>'+(subtitle?'<p class="loot-muted">'+esc(subtitle)+'</p>':'')+'<div class="loot-total">'+lootCoinHtml(coins)+'</div><ul>'+finds.map(x=>'<li>'+esc(x)+'</li>').join('')+(magic?'<li><strong>Magic item:</strong> '+esc(magic.name)+' ('+esc(magic.rarity)+') — '+esc(magic.description)+'</li>':'')+'</ul>'+(addType?'<div class="loot-card-actions"><button type="button" class="loot-add-campaign" data-loot-add="'+addType+'" data-loot-index="'+addIndex+'">＋ Add to campaign</button></div>':'')+'</div>';
}
function openLootScreen(){refreshLootSummary();showAppScreen('lootScreen');}
function refreshLootSummary(){
 const counts={};tabs.forEach(tab=>{if(tab.monsterIndex!=null){const m=monsters[Number(tab.monsterIndex)];if(m)counts[m.name]=(counts[m.name]||0)+1;}});
 const entries=Object.entries(counts),el=document.getElementById('lootEncounterSummary');
 el.innerHTML=entries.length?'<strong>'+tabs.filter(t=>t.monsterIndex!=null).length+' creature tab(s):</strong> '+entries.map(([n,c])=>esc(n)+(c>1?' ×'+c:'')).join(', '):'No monsters have been added yet. Add creatures in the Monsters section first.';
}
document.getElementById('generateMonsterLoot').addEventListener('click',()=>{
 lootGenerated.monster=[];const results=document.getElementById('monsterLootResults'),active=tabs.filter(t=>t.monsterIndex!=null).map(t=>monsters[Number(t.monsterIndex)]).filter(Boolean);
 if(!active.length){results.innerHTML='<div class="loot-empty">Add one or more monsters in the Monsters section, then come back here to generate their loot.</div>';return;}
 const groups={};active.forEach(m=>{groups[m.name]=(groups[m.name]||0)+1;});
 results.innerHTML=Object.entries(groups).map(([name,count])=>{
  const m=active.find(x=>x.name===name),cr=lootCrNumber(crValue(m));
  const declaredTreasure=(m.intro?.treasure||'').trim();
  // An explicit source category always takes precedence. If the source has no
  // treasure entry, ordinary Beasts are treated as natural creatures, not loot carriers.
  const category=declaredTreasure?declaredTreasure.split(',').map(x=>x.trim()).filter(Boolean)[0]:(creatureType(m)==='Beast'?'None':'Any');
  if(category.toLowerCase()==='none'){
   const title=name+(count>1?' ×'+count:'')+' — no carried treasure',finds=['This creature carries no coins, valuables or magical items.'];
   const index=lootGenerated.monster.push({title,details:lootDetailsText({},finds,null)})-1;
   return renderLootCard(title,'CR '+crValue(m)+' · No carried treasure',{},finds,null,'monster',index);
  }
  const coins=lootCoinPurse(cr,'standard','mixed'),finds=[],pool=lootMonsterFinds[category]||lootMonsterFinds.Any;
  finds.push(...Array.from({length:Math.max(1,Math.min(3,1+Math.floor(cr/7)))},()=>lootPick(pool)));
  if(Math.random()<.45)finds.push(lootPick(lootMundane));
  const magic=Math.random()<lootMagicChance(cr,'mixed')?lootMagicItem(cr):null;
  const scaledCoins=Object.fromEntries(Object.entries(coins).map(([k,v])=>[k,v*count])),title=name+(count>1?' ×'+count:'');
  const index=lootGenerated.monster.push({title,details:lootDetailsText(scaledCoins,finds.concat(count>1?['Loot represents '+count+' creatures of this type.']:[]),magic)})-1;
  return renderLootCard(title,'CR '+crValue(m)+' · Treasure category: '+category+' · Generated per creature',scaledCoins,finds.concat(count>1?['Loot represents '+count+' creatures of this type.']:[]),magic,'monster',index);
 }).join('');
});

const lootGemPool=[
 'A polished bloodstone worth '+(20+lootRoll(10)*10)+' gp',
 'A moonstone cabochon worth '+(30+lootRoll(10)*10)+' gp',
 'A matched pair of blue spinels worth '+(40+lootRoll(10)*10)+' gp',
 'A deep-green emerald with a tiny natural inclusion worth '+(100+lootRoll(10)*25)+' gp',
 'A star sapphire that catches light like a night sky worth '+(150+lootRoll(10)*50)+' gp',
 'A black opal wrapped in velvet worth '+(200+lootRoll(10)*50)+' gp',
 'A fist-sized amber containing an ancient insect worth '+(25+lootRoll(10)*15)+' gp',
 'A string of freshwater pearls worth '+(50+lootRoll(10)*20)+' gp',
 'A flawless ruby set in a silver clasp worth '+(250+lootRoll(10)*75)+' gp',
 'A small pouch of assorted garnets, jade and agates worth '+(10+lootRoll(10)*10)+' gp'
];
const lootMundaneWeapons=[
 'A well-balanced longsword with a maker’s mark on the ricasso',
 'A finely weighted battleaxe with a leather-wrapped haft',
 'A serviceable light crossbow with a case of 20 bolts',
 'A matched pair of balanced daggers in a worn sheath',
 'A silver-inlaid spear with a hardwood shaft',
 'A sturdy warhammer bearing the crest of a forgotten regiment',
 'A recurved shortbow with a quiver of 20 arrows',
 'A polished rapier with a basket hilt and a nick near its tip',
 'A heavy maul wrapped in faded military colours',
 'A handaxe set with a small brass maker’s plate',
 'A trident with a fish-scale grip and a salt-stained haft',
 'A finely made greatsword with a chipped pommel'
];
const lootTrapPool=[
 'A pressure plate releases a fan of poisoned needles from the walls.',
 'A tripwire drops a weighted net from the ceiling; the mechanism can be reset.',
 'A false treasure chest is fixed to a spring-loaded blade mechanism.',
 'A rune hidden beneath dust triggers a burst of elemental energy when crossed.',
 'A narrow corridor contains concealed pits covered with brittle stone tiles.',
 'A hinged floor panel tips intruders into a flooded holding cell.',
 'A magical ward marks the first creature to touch the door, alerting its creator.',
 'A statue exhales a cloud of choking spores when its eyes are covered.',
 'A locked coffer is protected by a glyph that discharges when opened incorrectly.',
 'A swinging stone pendulum guards the only safe route through the chamber.',
 'A pressure-sensitive tile seals the exits and begins filling the room with sand.',
 'A harmless-looking idol animates nearby weapons and sends them flying at intruders.'
];
function lootItemsByType(test){return (window.MAGIC_ITEMS||[]).filter(item=>test(item));}
function lootAllowedRarities(cr){
 const tier=lootTier(cr);
 return tier===0?['Common']:tier===1?['Common','Uncommon']:tier===2?['Common','Uncommon','Rare']:tier===3?['Uncommon','Rare','Very Rare']:['Rare','Very Rare','Legendary','Artifact'];
}
function lootMagicRecord(item){return item?{name:item.name,rarity:item.rarity,description:item.description||'A magical treasure of uncertain origin.'}:null;}
function lootPickMagic(cr,test,rarities=lootAllowedRarities(cr)){
 const choices=lootItemsByType(item=>rarities.includes(item.rarity)&&test(item));
 return choices.length?lootMagicRecord(lootPick(choices)):null;
}
function lootScrollReward(cr){
 const scrolls=lootItemsByType(item=>item.type==='Scroll'||/^scroll of /i.test(item.name||''));
 const allowed=lootAllowedRarities(cr);
 const item=scrolls.filter(x=>allowed.includes(x.rarity));
 if(item.length)return lootMagicRecord(lootPick(item));
 const spells=window.SPELLS||[],maxLevel=cr<1?1:cr<5?2:cr<11?4:cr<17?6:9;
 const candidates=spells.filter(x=>x.level>0&&x.level<=maxLevel);
 const spell=candidates.length?lootPick(candidates):null;
 return spell?{name:'Spell Scroll ('+spell.name+')',rarity:spell.level<=1?'Common':spell.level<=3?'Uncommon':spell.level<=5?'Rare':'Very Rare',description:'A single-use scroll bearing '+spell.name+'. '+(spell.description||'')}:null;
}
function lootBuildCrReward(cr,amount,style){
 const coins={},finds=[];let magic=null;
 const count=amount==='low'?1:amount==='generous'?3:2;
 const purse=()=>lootCoinPurse(cr,amount,'mixed');
 if(style==='coins')Object.assign(coins,purse());
 else if(style==='gems'){
  for(let i=0;i<count;i++)finds.push(lootPick(lootGemPool));
 }else if(style==='mundaneWeapons'){
  for(let i=0;i<count;i++)finds.push(lootPick(lootMundaneWeapons));
 }else if(style==='magicalWeapons'){
  magic=lootPickMagic(cr,item=>/weapon|staff/i.test(item.type||'')||/sword|axe|bow|dagger|mace|spear|quarterstaff/i.test(item.name||''));
  if(!magic)finds.push('A weapon bearing a dormant enchantment; its power awakens after a suitable quest or ritual.');
 }else if(style==='scrolls'){
  magic=lootScrollReward(cr);
  if(!magic)finds.push('A sealed spell scroll whose writing has faded beyond recognition.');
 }else if(style==='potions'){
  magic=lootPickMagic(cr,item=>item.type==='Potion'||/^(Potion|Oil|Philter|Elixir) of /i.test(item.name||''));
  if(!magic)finds.push('A stoppered vial containing a mysterious restorative draught.');
 }else if(style==='artifacts'){
  magic=lootPickMagic(cr,item=>item.rarity==='Artifact',['Artifact']);
  if(!magic)finds.push(cr>=17?'A legendary relic fragment whose full power remains sealed.':'A fragment of an ancient artefact, dormant and incomplete.');
 }else if(style==='magicItems'){
  magic=lootPickMagic(cr,item=>!['Potion','Scroll','Weapon','Staff / Weapon','Ammunition'].includes(item.type)&&!/^(Potion|Scroll) of /i.test(item.name||''));
  if(!magic)magic=lootMagicItem(cr);
  if(!magic)finds.push('An unidentified enchanted trinket with a faint magical aura.');
 }else if(style==='legend'){
  magic=lootPickMagic(cr,item=>item.rarity==='Legendary',['Legendary']);
  if(!magic)finds.push(cr>=17?'A legendary treasure is rumoured to lie nearby; this find is a clue to its location.':'A relic of great renown, currently dormant and awaiting its destined bearer.');
 }else if(style==='traps'){
  finds.push(lootPick(lootTrapPool));
  if(amount==='generous')finds.push('The mechanism is built around a valuable gemstone or finely crafted component that can be recovered.');
 }else{
  Object.assign(coins,purse());
  const varietyPools=[lootGemPool,lootMundaneWeapons,lootValuables,lootMundane];
  for(let i=0;i<(amount==='low'?1:amount==='generous'?4:2);i++)finds.push(lootPick(varietyPools[Math.floor(Math.random()*varietyPools.length)]));
  if(Math.random()<lootMagicChance(cr,'mixed'))magic=lootMagicItem(cr);
 }
 if(amount==='generous'&&['magicalWeapons','scrolls','potions','magicItems','legend'].includes(style)&&magic&&Math.random()<.35){
  const extra=style==='scrolls'?lootScrollReward(cr):style==='potions'?lootPickMagic(cr,item=>item.type==='Potion'||/^(Potion|Oil|Philter|Elixir) of /i.test(item.name||'')):style==='magicalWeapons'?lootPickMagic(cr,item=>/weapon|staff/i.test(item.type||'')||/sword|axe|bow|dagger|mace|spear|quarterstaff/i.test(item.name||'')):lootMagicItem(cr);
  if(extra&&extra.name!==magic.name)finds.push('Additional find: '+extra.name+' ('+extra.rarity+').');
 }
 return {coins,finds,magic};
}
document.getElementById('generateCrLoot').addEventListener('click',()=>{
 const cr=lootCrNumber(lootCrSelect.value),amount=document.getElementById('lootAmount').value,style=document.getElementById('lootStyle').value;
 const {coins,finds,magic}=lootBuildCrReward(cr,amount,style);
 lootGenerated.cr=[];const title='CR '+lootCrSelect.value+' treasure',index=lootGenerated.cr.push({title,details:lootDetailsText(coins,finds,magic)})-1;
 const labels={gems:'Gems',magicalWeapons:'Magical weapons',mundaneWeapons:'Mundane weapons',coins:'Coins',scrolls:'Scrolls',mixed:'Variety',potions:'Potions',artifacts:'Artifacts',magicItems:'Magical items',legend:'Item of legend',traps:'Trap'};
 document.getElementById('crLootResults').innerHTML=renderLootCard(title,amount.charAt(0).toUpperCase()+amount.slice(1)+' · '+labels[style]+' focus',coins,finds,magic,'cr',index);
});

document.getElementById('clearMonsterLoot').addEventListener('click',()=>{lootGenerated.monster=[];document.getElementById('monsterLootResults').innerHTML='';});
document.getElementById('clearCrLoot').addEventListener('click',()=>{lootGenerated.cr=[];document.getElementById('crLootResults').innerHTML='';});
document.getElementById('lootScreen').addEventListener('click',event=>{
 const add=event.target.closest('[data-loot-add]');if(!add)return;
 const entry=lootGenerated[add.dataset.lootAdd]?.[Number(add.dataset.lootIndex)];if(!entry)return;
 const session=campaignCurrentSession();if(!session){alert('Create a campaign session first, then you can add treasure to it.');return;}
 openCampaignComposer('loot',session.id,entry);
});


// RNG Options: reusable, system-light generators for session inspiration.
const rngGenerated={};
const rngPick=list=>list[Math.floor(Math.random()*list.length)];
const rngEncounterPools={
 Forest:[
  ['The Silent Stag','A huge white stag stands in the path. Its antlers are tangled with silver thread and it refuses to move.','Following the thread leads to a hidden shrine; disturbing the stag draws territorial fey.','A sudden shower of leaves reveals footprints circling the party.'],
  ['Ambush at the Fallen Oak','A toppled tree blocks a narrow trail while unseen watchers track the party from the undergrowth.','The obstruction is a deliberate ambush site used by desperate poachers.','A wounded courier is hiding beneath the roots.'],
  ['The Mushroom Ring','A perfect ring of luminous mushrooms surrounds a sleeping traveller.','The traveller is caught in a harmless-looking fey glamour that becomes dangerous after sunset.','The mushrooms go dark whenever someone speaks a lie.']
 ],
 Mountains:[
  ['The Broken Signal','A signal fire burns on a distant ridge, then abruptly goes out.','A stranded scout is trying to warn nearby settlements about a rockslide.','The safest route is watched by a territorial creature.'],
  ['Goat Path Toll','A small group has blocked a narrow mountain pass and demands a toll in supplies.','They are protecting refugees sheltering in a cave nearby.','Loose stones begin to fall from the cliffs above.'],
  ['The Singing Cavern','A low musical note echoes from a cave mouth whenever the wind changes.','The sound comes from an old mechanism built into the mountain.','The cave floor is covered in brittle ice.']
 ],
 Swamp:[
  ['Lanterns in the Mist','Blue lights drift between the trees, always staying just beyond reach.','They mark a safe route through the bog, but only while nobody carries drawn steel.','A half-submerged wagon contains a still-warm meal.'],
  ['The Drowned Bell','A bell rings beneath dark water at irregular intervals.','A sunken watch post contains evidence of a local betrayal.','The ringing attracts something large beneath the surface.'],
  ['The Reed Boat','An empty boat glides against the current with a fresh set of footprints aboard.','Its owner is trapped on a nearby island surrounded by quicksand.','The boat is carrying a sealed parcel that whispers.']
 ],
 Desert:[
  ['Mirage Caravan','A caravan appears on the horizon, although no tracks lead towards it.','The travellers are real, but their route crosses a magical heat haze.','One merchant recognises a party member from a dream.'],
  ['The Glass Dune','A dune has fused into a sheet of black glass. Something moves beneath it.','A buried chamber is heating from an active arcane engine.','The glass reflects the party with one figure missing.'],
  ['Water for a Name','A traveller offers a full waterskin in exchange for each character sharing a secret.','The traveller is a collector of stories, not a threat.','A second group is approaching and has no water.']
 ],
 Urban:[
  ['The Empty Balcony','A crowd gathers beneath a balcony where a noble was expected to speak.','The noble has vanished and the speech notes have been stolen.','A bystander is quietly paying people to leave.'],
  ['Market Day Confusion','A vendor loudly accuses a customer of stealing a priceless trinket.','The trinket was planted to distract from a nearby pickpocket.','The accused person is an undercover official.'],
  ['The Midnight Procession','Masked figures carry an empty coffin through otherwise busy streets.','The procession is a coded message between rival factions.','A familiar face is among the masked mourners.']
 ],
 Dungeon:[
  ['The Unlit Watch','A guard post is abandoned, but a fresh cup of tea sits on the table.','The guards have hidden in a secret room to avoid something in the corridor.','The tea is slowly moving towards the edge of the table.'],
  ['Footsteps Ahead','Footsteps echo from the next chamber, matching the party exactly.','A repeating illusion is masking a patrol route.','The echo stops whenever the party stops.'],
  ['The Locked Floodgate','Water drips through a sealed stone gate covered in recent scratches.','Opening it changes the water level in another chamber.','A voice on the far side asks to be let out.']
 ],
 Coastal:[
  ['The Tidepool Map','A pattern of shells in a tidepool resembles a map of the coastline.','The pattern marks a cave exposed only at the lowest tide.','Something inside the pool rearranges the shells when watched.'],
  ['Wreckage at Low Tide','A small boat is stranded on rocks with its crew missing.','The crew entered a sea cave to retrieve a locked chest.','A distress signal comes from beneath the waves.'],
  ['The Salt-Stained Pilgrim','A pilgrim asks for an escort to a shrine that supposedly appears at dusk.','The shrine is a sea stack reachable only during a brief low tide.','The pilgrim carries a wanted poster bearing a party member’s likeness.']
 ],
 Underdark:[
  ['The Fungal Choir','Tall mushrooms vibrate with a soft chorus as the party passes.','The fungus is reacting to movement in a nearby tunnel.','One mushroom repeats the last sentence spoken by a character.'],
  ['The Abandoned Lift','A mining lift is running, despite the winch being unattended.','A hidden counterweight is pulling it towards a lower settlement.','Scratches on the lift floor are fresh and deep.'],
  ['The Pale Guide','A silent guide offers to lead the party through a maze of tunnels.','The guide is fleeing a settlement after witnessing a crime.','Their shadow points in a different direction.']
 ]
};
const rngEncounterAny=['A travelling healer needs help transporting an injured stranger.','A frightened creature is being pursued by hunters who may be the real threat.','A strange weather event has exposed something buried for decades.','Two rival groups are negotiating and both believe the party has been hired by the other.'];
const rngEncounterStyles=['Combat','Social','Exploration'];
function rngEncounterGenerate(){
 const env=document.getElementById('rngEncounterEnvironment').value,style=document.getElementById('rngEncounterStyle').value,level=Number(document.getElementById('rngEncounterLevel').value),party=Number(document.getElementById('rngEncounterParty').value);
 const pool=env==='Any'?Object.values(rngEncounterPools).flat():rngEncounterPools[env]||rngEncounterAny;
 const item=rngPick(pool),kind=style==='Any'?rngPick(rngEncounterStyles):style;
 const scene={
  Combat:['Opposition: a small patrol of scouts, a territorial predator, or rival treasure hunters.','Opposition: a creature defending its young, a pair of ambushers, or a desperate group of bandits.','Objective: protect a witness, hold a narrow passage, recover an object or drive the opposition away.'],
  Social:['Characters: a nervous courier, a suspicious local official, or two rivals who need an impartial witness.','Characters: a travelling storyteller, a merchant with a secret, or a guard who has been ordered to look the other way.','Objective: win trust, uncover a contradiction, negotiate a favour or decide which side deserves help.'],
  Exploration:['Challenge: a collapsing route, a hidden mechanism, or a trail that changes with the weather.','Challenge: strange tracks, an unstable crossing, or an unusual natural phenomenon.','Objective: find a safe route, interpret a clue, reach a landmark or recover something before conditions change.']
 }[kind];
 const prompts={
  Combat:['Give the opposition a motive and a way to retreat.','Use terrain, cover and a clear objective so the scene is more than a fight.','Consider whether the opposition wants to capture, delay, steal or escape rather than kill.'],
  Social:['Give the NPCs competing needs and let the party decide whom to trust.','A successful conversation should change what the party knows or can do next.','Let the players discover what each side is afraid of losing.'],
  Exploration:['Reward observation and experimentation; make at least one clue visible before danger strikes.','Offer more than one route forward and let the environment communicate the risk.','Let careful play reveal a shortcut, resource or useful piece of information.']
 }[kind];
 const title=item[0],summary='Environment: '+(env==='Any'?'Varied':env)+' · '+kind+' · Party: '+party+' characters, level '+level;
 const body=item[1]+'\n\nScene element: '+rngPick(scene)+'\n\nWhat is really happening: '+item[2]+'\n\nComplication: '+item[3]+'\n\nDM prompt: '+rngPick(prompts)+'\n\nScaling note: Tune the number and strength of opponents, hazards and available resources to your group. This is a story prompt, not an encounter difficulty calculation.';
 rngGenerated.encounter={title,summary,details:body};
 document.getElementById('rngEncounterResult').innerHTML='<div class="loot-result-card rng-result-card"><h4>'+esc(title)+'</h4><div class="rng-result-meta">'+esc(summary)+'</div><div class="rng-result-copy">'+esc(body)+'</div><div class="loot-card-actions"><button type="button" class="loot-add-campaign" data-rng-save="encounter">＋ Add to current session</button></div></div>';
}
const rngRumours=[
 ['Local','The baker leaves a fresh loaf outside the old well every Moonday.','True','The baker is feeding a retired watchman who lives in a hidden chamber.'],
 ['Quest','A surveyor vanished after mapping the standing stones north of town.','True','Their map shows a path that only appears under moonlight.'],
 ['Faction','The town guard have been paid to ignore the red scarves worn by certain visitors.','Partly true','One senior officer is compromised; most of the watch know nothing.'],
 ['Mystery','Nobody has heard the chapel bell since the night the river ran black.','True','The bell was removed and hidden beneath the chapel floor.'],
 ['Local','The innkeeper can tell when someone is lying by the way their shadow moves.','False','The innkeeper is observant and uses planted rumours to unsettle guests.'],
 ['Quest','A merchant will pay handsomely for a small brass key lost in the sewers.','True','The key opens a forgotten counting room, not a treasure vault.'],
 ['Faction','Two rival guilds are secretly sharing the same smuggling route.','Partly true','Only their quartermasters know; the guild leaders are unaware.'],
 ['Mystery','A house at the end of Lantern Street has no reflection in its windows.','True','The glass was made with alchemical silver and hides a sealed room.'],
 ['Local','The old mill grinds grain even though its wheel has not turned in years.','Partly true','The sound comes from a mechanism beneath the mill.'],
 ['Quest','A ghost has been seen asking for directions to a place that no longer exists.','True','The ghost seeks a district erased from the city records.'],
 ['Faction','The mayor plans to sell the town walls to a neighbouring baron.','False','A clerk invented the story to distract from missing repair funds.'],
 ['Mystery','Every seventh night, one book in the archive changes its title.','True','The changing titles form a message when read in order.'],
 ['Local','A stray dog follows anyone carrying a silver coin.','Partly true','It is trained to find a particular mint mark used by a thieves’ guild.'],
 ['Quest','A lighthouse keeper has been sending signals inland during clear weather.','True','The signals warn a hidden community when patrols approach.'],
 ['Quest','A sealed letter in the old courthouse names the next person who will disappear.','Partly true','The letter is genuine, but the name was added recently by someone trying to frighten a witness.'],
 ['Quest','The abandoned watchtower contains a tunnel beneath its foundations.','False','The tower has no tunnel; the rumour was planted to lure treasure hunters away from a real smuggling route.'],
 ['Faction','The quartermaster has been quietly supplying both sides of the border dispute.','True','They are prolonging the conflict to keep both factions dependent on their shipments.'],
 ['Mystery','The statues in the square turn their heads to follow the moon.','Partly true','Only one statue moves, and only when the bell in the old chapel rings.'],
 ['Mystery','A ghost appears every night at the same window, holding a red candle.','False','A neighbour uses a lantern and a mirror to make the apparition, hiding a secret meeting place.'],
 ['Faction','The masked dancers at the festival are all members of the same secret society.','False','The masks are a popular fashion; one organiser is using the event to recruit.']
];
function rngGenerateRumour(){
 const type=document.getElementById('rngRumourType').value,truth=document.getElementById('rngRumourTruth').value;
 let pool=rngRumours.filter(x=>(type==='Any'||x[0]===type)&&(truth==='Any'||x[2]===truth));if(!pool.length)pool=rngRumours.filter(x=>type==='Any'||x[0]===type);
 const r=rngPick(pool),title=r[1],summary='Rumour · '+r[0]+' · '+r[2];
 const body='What people say: “'+r[1]+'”\n\nWhat is actually happening: '+r[3]+'\n\nDM use: Reveal the truth through a witness, physical clue or follow-up encounter rather than explaining it immediately.';
 rngGenerated.rumour={title:'Rumour: '+title,summary,details:body};
 document.getElementById('rngRumourResult').innerHTML='<div class="loot-result-card rng-result-card"><h4>'+esc(title)+'</h4><div class="rng-result-meta">'+esc(summary)+'</div><div class="rng-result-copy">'+esc(body)+'</div><div class="loot-card-actions"><button type="button" class="loot-add-campaign" data-rng-save="rumour">＋ Add to current session</button></div></div>';
}
const rngFeatures=[
 ['Trap','The Counterweight Gate','A pressure plate releases a weighted stone gate, splitting the party.','A thin line of dust is missing across the floor; the ceiling has fresh scrape marks.','A character can jam the counterweight, wedge the gate or find the release lever in an alcove.','Suggested check DC: '+13+'.'],
 ['Trap','The Needle Choir','A hand-sized opening in the wall releases a volley of tiny darts when a metal object is placed on the nearby plinth.','Pinprick holes ring the opening; a faint metallic clicking repeats every few seconds.','Cover the opening, use a non-metal object, or disable the spring behind the wall.','Suggested check DC: '+15+'.'],
 ['Magical','The Echo Sigil','A glowing rune repeats the last spell cast in the room as a distorted illusion.','The rune brightens when magic is used nearby.','Smudge the rune, interrupt its pattern or leave the room before the echo completes.','Suggested check DC: 15.'],
 ['Hazard','The Breathless Hall','A sealed corridor slowly drains the air from anyone inside.','Dust is pulled towards hairline cracks in the far wall; flames burn unusually low.','Find the concealed vents, force the far door or retreat before the air runs thin.','Suggested check DC: 13.'],
 ['Secret','The False Mortar','One section of wall is actually a stone panel that pivots when three blocks are pressed in sequence.','The mortar is newer and the floor beneath it is unusually clean.','Press the blocks in the order suggested by the faded carving nearby.','Discovery DC: 12; a careful search reveals the clue.'],
 ['Room','The Tilted Observatory','The entire chamber is built at a slight angle; loose objects slide towards a circular brass hatch.','Dust trails and furniture legs all point towards the same corner.','Secure loose objects, counterweight the room or open the hatch to reveal a maintenance shaft.','No check is required to notice the tilt.'],
 ['Trap','The Grasping Grate','A floor grate catches boots and pulls victims towards a concealed pit.','Scratches radiate towards the grate; several buckles lie nearby.','A lever under the nearest torch releases the catch; the grate can also be pinned.','Suggested check DC: 14.'],
 ['Magical','The Memory Lantern','A lantern steals a harmless memory from anyone who passes beneath it and stores the memory as a visible mote.','The lantern contains tiny drifting lights and whispers names.','Cover the lantern, speak a name it has forgotten or remove its glass chimney.','Suggested check DC: 14.'],
 ['Hazard','The Crumbling Gallery','A narrow balcony sheds stone whenever more than one creature stands on the same section.','Fresh grit falls from the joints; old warning marks show where the stone is weakest.','Cross one at a time, brace the supports or use another route.','No check is required to spot the warning marks.'],
 ['Secret','The Draft Behind the Tapestry','A cold draft passes through a tapestry concealing a narrow service passage.','The fabric moves even when the air is still; candle smoke bends towards it.','Move the tapestry and locate the concealed catch inside the frame.','Discovery DC: 13.'],
 ['Room','The Listening Chamber','The room repeats the last sentence spoken, but in a different voice from somewhere behind the walls.','Small speaking tubes are hidden in the carved stonework.','Find the tubes, use the echoes to communicate or follow the sound to a hidden listening post.','No check is required to experiment with the echoes.']
];
function rngGenerateFeature(){
 const kind=document.getElementById('rngTrapKind').value,level=Number(document.getElementById('rngTrapLevel').value);
 const pool=rngFeatures.filter(x=>kind==='Any'||x[0]===kind);const f=rngPick(pool);
 const dc=level<=4?12:level<=10?14:level<=16?16:18;
 const body=f[2]+'\n\nWarning signs: '+f[3]+'\n\nWays through: '+f[4]+'\n\nSuggested difficulty: '+(level<=4?'Low-level party':level<=10?'Mid-tier party':level<=16?'High-tier party':'Top-tier party')+'. Suggested check DC '+dc+' where a check is appropriate. Adjust to your table and the consequences of failure.';
 rngGenerated.trap={title:f[1],summary:f[0]+' · Party level '+level,details:body};
 document.getElementById('rngTrapResult').innerHTML='<div class="loot-result-card rng-result-card"><h4>'+esc(f[1])+'</h4><div class="rng-result-meta">'+esc(f[0])+' · Party level '+level+'</div><div class="rng-result-copy">'+esc(body)+'</div><div class="loot-card-actions"><button type="button" class="loot-add-campaign" data-rng-save="trap">＋ Add to current session</button></div></div>';
}
const rngPuzzles=[
 ['Riddle','The more you take, the more you leave behind. What am I?','Footsteps','A traveller leaves these without meaning to.'],
 ['Riddle','I have cities but no houses, forests but no trees, and rivers but no water. What am I?','A map','Look for something that represents places rather than containing them.'],
 ['Riddle','I speak without a mouth and answer without ears. What am I?','An echo','The answer is heard in a cavern or empty hall.'],
 ['Riddle','I can be cracked, made, told and played. What am I?','A joke','The answer is something shared to make people laugh.'],
 ['Riddle','I have keys but open no locks. I have space but no room. What am I?','A keyboard','Think of an object used to write or play music.'],
 ['Logic','Three levers are labelled Sun, Moon and Star. Only one opens the door; the labels are all wrong. One test is allowed.','Pull the lever labelled Moon.','Because every label is wrong, the Moon lever cannot be Moon; the inscription on its reverse reveals the correct mechanism.'],
 ['Logic','A guard says: “The east door is safe.” A second says: “The west door is safe.” One guard always lies and one always tells the truth.','Ask either guard which door the other would call safe, then choose the opposite.','The guards’ answers invert the truth in a predictable way.'],
 ['Environmental','A chamber has four braziers and a stone door. The floor mosaic depicts dawn, noon, dusk and night.','Light the braziers in the order shown by the sun’s path: dawn, noon, dusk, night.','The mosaic shows a sequence; soot marks reveal the first brazier.'],
 ['Environmental','A bridge of tiles plays a note when stepped on. A nearby inscription reads: “Walk the song that welcomes morning.”','Step on the tiles that form the rising sequence of notes shown by the sunrise motif.','Listen to the repeating pattern in the dripping water.'],
 ['Moral','A sealed vault will open only when one treasured possession is placed on its altar. The offering is not consumed, but remains behind.','Choose an item that has genuine personal meaning to a character.','The lock responds to emotional significance, not monetary value.'],
 ['Moral','Two prisoners claim the other is innocent. The evidence can clear only one before the magistrate arrives.','Investigate the timeline and discover they protected each other by swapping identities.','A small inconsistency in their stories reveals the truth.'],
 ['Complication','The party’s map is accurate, but the dungeon has rotated since it was drawn.','Use water, hanging chains or falling dust to establish the new direction of gravity.','The map is not wrong; the room orientation changed.'],
 ['Complication','A friendly guide has been giving perfect directions, but every route passes a particular locked door.','Confront the guide or watch who visits the door when the party is distracted.','The guide is trying to lead the party to a hidden contact.'],
 ['Complication','The treasure chest is real, unlocked and full of coins. The coins are all stamped with tomorrow’s date.','Take a sample and trace the mint mark to a nearby workshop.','The coins are newly made by someone who knows what the party will do next.'],
 ['Complication','A harmless-looking statue changes pose whenever nobody is looking directly at it.','Use reflections or watch its shadow to track its movement.','The statue is guarding a passage, not hunting the party.']
];
function rngGeneratePuzzle(){
 const type=document.getElementById('rngPuzzleType').value,tone=document.getElementById('rngPuzzleTone').value;
 const pool=rngPuzzles.filter(x=>type==='Any'||x[0]===type),p=rngPick(pool);
 const tonePrompt={Any:'Let the table discover the tone through play.', 'Light-hearted':'Present the challenge with playful details and room for amusing experimentation.',Mysterious:'Use incomplete clues and unsettling details; let curiosity pull the party forward.',Dangerous:'Make the stakes and visible risks clear before the party commits.',Dark:'Connect the challenge to a troubling event, sacrifice or forgotten failure.'}[tone];
 const body='Challenge: '+p[1]+'\n\nSolution / intended approach: '+p[2]+'\n\nClue to offer if needed: '+p[3]+'\n\nTone: '+tonePrompt+'\n\nDM tip: Let players explain their reasoning. If they reach a plausible solution in a creative way, reward it rather than requiring the exact wording above.';
 rngGenerated.puzzle={title:p[0]+': '+p[1],summary:p[0]+' · Tone: '+tone,details:body};
 document.getElementById('rngPuzzleResult').innerHTML='<div class="loot-result-card rng-result-card"><h4>'+esc(p[1])+'</h4><div class="rng-result-meta">'+esc(p[0])+' · '+esc(tone)+' tone</div><div class="rng-result-copy">'+esc(body)+'</div><div class="loot-card-actions"><button type="button" class="loot-add-campaign" data-rng-save="puzzle">＋ Add to current session</button></div></div>';
}
document.getElementById('rngGenerateEncounter').addEventListener('click',rngEncounterGenerate);
document.getElementById('rngGenerateRumour').addEventListener('click',rngGenerateRumour);
document.getElementById('rngGenerateTrap').addEventListener('click',rngGenerateFeature);
document.getElementById('rngGeneratePuzzle').addEventListener('click',rngGeneratePuzzle);
document.getElementById('lootScreen').addEventListener('click',event=>{
 const save=event.target.closest('[data-rng-save]');if(!save)return;
 const entry=rngGenerated[save.dataset.rngSave];if(!entry)return;
 const session=campaignCurrentSession();if(!session){alert('Create a campaign session first, then you can add this result to it.');return;}
 addCampaignEvent('note',session.id,{title:entry.title,summary:entry.summary,details:entry.details});
 save.textContent='✓ Added to session';save.disabled=true;
});


// Quick Reference: concise rule summaries grouped for fast table lookup.
const quickReferenceData=[
 {title:'Movement',items:[
  ['Move','On your turn, move up to your Speed. You can split movement before and after actions, Bonus Actions or Reactions.'],
  ['Climbing','Each foot climbed costs 1 extra foot of movement, unless you use a Climb Speed.'],
  ['Crawling','Each foot crawled costs 1 extra foot of movement.'],
  ['Drop Prone','You can give yourself the Prone condition without spending an action or movement, provided your Speed is above 0.'],
  ['Stand Up','Spend movement equal to half your Speed, rounded down, to end the Prone condition.'],
  ['High Jump','With a 10-foot running start, jump vertically a number of feet equal to 3 + your Strength modifier (minimum 0). A standing jump covers half that distance.'],
  ['Long Jump','With a 10-foot running start, jump horizontally up to your Strength score in feet. A standing jump covers half that distance. Landing in Difficult Terrain may leave you Prone.'],
  ['Swimming','Each foot swum costs 1 extra foot of movement, unless you use a Swim Speed. Rough water may call for an Athletics check at the DM’s discretion.'],
  ['Teleportation','You appear instantly at the destination without crossing the intervening space. Teleportation does not provoke Opportunity Attacks.'],
  ['Difficult Terrain','Each foot moved through Difficult Terrain costs 1 extra foot, regardless of how many terrain effects overlap.']
 ]},
 {title:'Actions',items:[
  ['Attack','Make one attack with a weapon or Unarmed Strike. Features such as Extra Attack can grant additional attacks as part of this action.'],
  ['Dash','Gain extra movement for the turn equal to your Speed after modifiers. You can use a special speed, such as Fly or Swim, instead.'],
  ['Disengage','Your movement does not provoke Opportunity Attacks for the rest of the turn.'],
  ['Dodge','Until your next turn, attacks against you have Disadvantage if you can see the attacker, and you have Advantage on Dexterity saving throws. The benefits end if you are Incapacitated or your Speed is 0.'],
  ['Escape','Make a Strength (Athletics) or Dexterity (Acrobatics) check against the grapple’s Escape DC. On a success, end the Grappled condition on yourself.'],
  ['Help','Assist a nearby ally with an ability check, granting Advantage on their next relevant check, or distract a creature to give an ally Advantage on their next attack against it.'],
  ['Hide','Attempt to conceal yourself. The 2024 quick-reference rule calls for a DC 15 Dexterity (Stealth) check and suitable cover or heavy obscurement, out of enemies’ line of sight.'],
  ['Influence','Try to change a creature’s attitude or persuade it to act. The DM decides whether a check is needed and sets the relevant ability check and DC.'],
  ['Magic','Cast a spell with a casting time of an action, or activate a feature or magic item that requires the Magic action.'],
  ['Ready','Choose a perceivable trigger and an action or movement to take in response. You use your Reaction when the trigger occurs. Readying a spell requires Concentration.'],
  ['Search','Make a Wisdom check to notice or discern something that is not obvious.'],
  ['Study','Make an Intelligence check to recall or understand information from memory, a book, clue or other source.'],
  ['Utilize','Take the Utilize action when using a nonmagical object requires an action.']
 ]},
 {title:'Bonus Actions',items:[
  ['Bonus Action','You can take a Bonus Action only when a feature, spell or other rule allows it. You can take only one on your turn.'],
  ['Off-hand Attack','After attacking with a Light weapon as part of the Attack action, you can make one attack with a different Light weapon as a Bonus Action. Usually, you do not add your ability modifier to its damage.'],
  ['Magic','Some spells, features and magic items can be activated with a Bonus Action when their rules say so.'],
  ['Potion of Healing','You can drink a Potion of Healing or administer it to a creature within 5 feet as a Bonus Action. A standard Potion of Healing restores 2d4 + 2 Hit Points.']
 ]},
 {title:'Reactions',items:[
  ['Reaction','A Reaction is an instant response to a defined trigger. You regain the ability to take one at the start of your next turn.'],
  ['Opportunity Attack','When a creature you can see leaves your reach using movement, an action, a Bonus Action or a Reaction, you can use your Reaction to make one melee attack just before it leaves. Teleportation does not provoke one.'],
  ['Magic','Some spells, features and magic items can be activated as a Reaction when their rules specify a trigger.']
 ]},
 {title:'Conditions',items:[
  ['Blinded','You cannot see and automatically fail checks that require sight. Attack rolls against you have Advantage; your attack rolls have Disadvantage.'],
  ['Charmed','You cannot attack or harm the charmer with damaging effects. The charmer has Advantage on social ability checks to interact with you.'],
  ['Deafened','You cannot hear and automatically fail checks that require hearing.'],
  ['Exhaustion','Exhaustion levels accumulate. Each level reduces D20 Test rolls by 2 and Speed by 5 feet. At level 6, you die. A Long Rest removes one level.'],
  ['Frightened','You have Disadvantage on ability checks and attack rolls while the source of fear is in line of sight, and cannot willingly move closer to it.'],
  ['Grappled','Your Speed is 0. You have Disadvantage on attacks against targets other than the grappler. The grappler may drag you, with extra movement cost in most cases.'],
  ['Incapacitated','You cannot take actions, Bonus Actions or Reactions; your Concentration ends and you cannot speak.'],
  ['Invisible','You are hidden from sight. Attacks against you have Disadvantage and your attacks have Advantage, unless the attacker can see you.'],
  ['Paralyzed','You are Incapacitated, have Speed 0, automatically fail Strength and Dexterity saves, and attacks against you have Advantage. Hits from within 5 feet are Critical Hits.'],
  ['Petrified','You are transformed into an inanimate substance, Incapacitated and unable to move. You have Resistance to all damage and immunity to the Poisoned condition.'],
  ['Poisoned','You have Disadvantage on attack rolls and ability checks.'],
  ['Prone','Your movement options are crawling or spending half your Speed to stand. Your attacks have Disadvantage; attacks from within 5 feet have Advantage against you, while more distant attacks have Disadvantage.'],
  ['Restrained','Your Speed is 0. Attacks against you have Advantage, your attacks have Disadvantage, and you have Disadvantage on Dexterity saves.'],
  ['Stunned','You are Incapacitated, automatically fail Strength and Dexterity saves, and attacks against you have Advantage.'],
  ['Unconscious','You are Incapacitated and Prone, drop what you are holding, have Speed 0 and are unaware. Attacks against you have Advantage; hits from within 5 feet are Critical Hits.']
 ]},
 {title:'Hazards',items:[
  ['Burning','A burning creature or object takes 1d4 Fire damage at the start of each of its turns. You can use an action to extinguish flames on yourself by dropping Prone and rolling.'],
  ['Dehydration','A creature needs water each day according to its size. Drinking less than half the required amount causes one Exhaustion level at day’s end.'],
  ['Falling','A fall deals 1d6 Bludgeoning damage per 10 feet fallen, up to 20d6. You land Prone unless you avoid all damage.'],
  ['Malnutrition','A creature needs food each day according to its size. Eating less than half the required amount calls for a Constitution save or one Exhaustion level; going without food for five days causes Exhaustion automatically.'],
  ['Suffocation','A creature can hold its breath for 1 + its Constitution modifier minutes (minimum 30 seconds). Once it runs out of breath or is choking, it gains one Exhaustion level at the end of each turn until it can breathe again.']
 ]}
];
function renderQuickReference(){
 const query=document.getElementById('quickRefSearch').value.trim().toLowerCase();
 let count=0;
 const html=quickReferenceData.map(group=>{
  const items=group.items.filter(([title,description])=>!query||(group.title+' '+title+' '+description).toLowerCase().includes(query));
  if(!items.length)return '';
  count+=items.length;
  return '<details class="quickref-group"'+(query?' open':'')+'><summary>'+esc(group.title)+'</summary><div class="quickref-group-content">'+items.map(([title,description])=>'<article class="quickref-entry"><h4>'+esc(title)+'</h4><p>'+esc(description)+'</p></article>').join('')+'</div></details>';
 }).join('');
 document.getElementById('quickRefGroups').innerHTML=html||'<div class="quickref-empty">No quick-reference entries match that search.</div>';
 document.getElementById('quickRefCount').textContent=count+' '+(count===1?'entry':'entries');
}
function openQuickReference(){document.getElementById('quickRefSearch').value='';renderQuickReference();showAppScreen('quickReferenceScreen');}
document.getElementById('quickRefSearch').addEventListener('input',renderQuickReference);

/* NPC creator and persistent campaign library */
const npcStoreKey='dm-companion-npc-library-v1';
let npcState={mode:'random',current:null,saved:[]};
try{const stored=JSON.parse(localStorage.getItem(npcStoreKey)||'{}');npcState.saved=Array.isArray(stored.saved)?stored.saved:[];}catch{}
const npcNames={
 Human:['Alden','Mira','Corin','Elara','Bram','Tamsin','Garrick','Lysa','Edric','Nessa','Rowan','Sylvi','Tobias','Anwen','Dorian','Maren'],
 Elf:['Aelar','Lethariel','Thalanil','Faelyn','Sylvar','Nimue','Elaris','Vaelis','Ithilwen','Caelynn'],
 Dwarf:['Balin','Dagna','Thorin','Helja','Brom','Kelda','Orsik','Sigrun','Durin','Bruni'],
 Halfling:['Perrin','Merry','Rosie','Poppy','Tobin','Lidda','Milo','Nim','Willa','Bungo'],
 Dragonborn:['Arjhan','Balasar','Kava','Mishann','Rhogar','Sora','Torinn','Verthisathurgiesh'],
 Gnome:['Alston','Bimpnottin','Dimble','Jebeddo','Namfoodle','Zanna','Wrenn','Tana'],
 Tiefling:['Akmenos','Damakos','Kallista','Melech','Nemeia','Orianna','Rieta','Zariel'],
 Orc:['Grom','Brakka','Urzog','Sharga','Morga','Thokk','Rukha','Grish'],
 default:['Veyra','Kael','Morcant','Isolde','Fenwick','Sable','Orin','Nyra','Cassian','Briar','Eamon','Zella']
};
const npcSurnames=['Ashford','Blackbriar','Duskwhisper','Ironwood','Thornvale','Mourn','Copperkettle','Ravenshade','Brightwater','Stormborn','Underhill','Greymantle','Holloway','Emberfall','Fairwind'];
const npcJobs=['wandering herbalist','retired soldier','local innkeeper','street performer','junior city clerk','black-market fence','temple caretaker','cartographer','shipwright','apprentice mage','fortune teller','beekeeper','grave tender',' travelling cook','disgraced noble','messenger','village reeve','monster hunter','scribe','fence and information broker'];
const npcPlaces=['a remote mining village','the crowded docks','a border fort','a travelling caravan','a temple library','a noble household','the city watch','a secretive guild','a farming community','a monastery','a notorious battlefield','a theatre troupe','an isolated island'];
const npcPersonalities=['speaks softly but notices everything','laughs at entirely inappropriate moments','is unfailingly polite, even when angry','cannot resist correcting people','treats every conversation like a negotiation','is warm-hearted but deeply superstitious','uses humour to hide their fear','is impatient with authority','collects tiny objects from every place visited','is intensely curious about strangers','rarely makes eye contact','has a talent for remembering faces'];
const npcIdeals=['People deserve a second chance.','Order is the only thing holding the world together.','Knowledge should never be hoarded.','Freedom matters more than safety.','Family is worth any sacrifice.','The powerful must answer for their actions.','Tradition keeps people alive.','A little chaos makes life worth living.','Everyone has a price, even if they deny it.','The truth matters, whatever it costs.'];
const npcBonds=['owes their life to a mysterious benefactor','is searching for a sibling who vanished years ago','protects a keepsake from a lost loved one','is secretly loyal to a local faction','has promised to repay an old debt','is determined to restore their family name','sends most of their earnings to someone in need','guards a secret about the town'];
const npcFlaws=['cannot resist a risky wager','lies when frightened','holds grudges for far too long','is easily flattered','will abandon a plan at the first sign of danger','is secretly jealous of successful people','drinks too much when troubled','trusts the wrong people'];
const npcSecrets=['has been quietly feeding information to a rival faction','is using an assumed name','witnessed a crime but has stayed silent','has a hidden family connection to someone important','is being blackmailed','found something they do not understand','is protecting someone wanted by the authorities','has been stealing small amounts from their employer'];
const npcGoals=['earn enough to leave town','find a missing person','gain influence with the local council','clear their family name','protect their community from a looming threat','recover a stolen heirloom','expose corruption','become respected for their own merits'];
const npcLooks=['a scar crossing one eyebrow','ink-stained fingers and immaculate clothes','a weathered face and a bright smile','a missing front tooth and expensive boots','a collection of mismatched rings','a neatly braided beard','a faded uniform worn with pride','a cloak patched with different fabrics','a silver streak through their hair','a nervous habit of tapping one foot'];
const npcVoices=['a gravelly whisper','a rapid-fire northern lilt','a slow, careful manner of speaking','a bright theatrical voice','a clipped military cadence','a warm and reassuring tone','a dry, sarcastic drawl','a breathless voice that trails off'];
const npcPick=a=>a[Math.floor(Math.random()*a.length)];
function makeNpc(custom=false){
 const race=document.getElementById('npcRace')?.value||'',alignment=document.getElementById('npcAlignment')?.value||'',role=document.getElementById('npcRole')?.value||'',disposition=document.getElementById('npcDisposition')?.value||'',age=document.getElementById('npcAge')?.value||'',gender=document.getElementById('npcGender')?.value||'';
 const chosenRace=custom&&race?race:npcPick(['Human','Elf','Dwarf','Halfling','Dragonborn','Gnome','Half-Elf','Half-Orc','Tiefling','Orc','Goblin','Tabaxi','Goliath','Aasimar','Firbolg','Triton','Genasi','Kenku']);
 const namePool=npcNames[chosenRace]||npcNames[chosenRace.split(' ')[0]]||npcNames.default;
 const first=npcPick(namePool),name=first+' '+npcPick(npcSurnames);
 const genderText=custom&&gender?gender:npcPick(['Woman','Man','Non-binary']);
 const job=custom&&role?role:npcPick(npcJobs);
 return {id:'npc-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7),name,race:chosenRace,alignment:custom&&alignment?alignment:npcPick(['Lawful Good','Neutral Good','Chaotic Good','Lawful Neutral','True Neutral','Chaotic Neutral','Lawful Evil','Neutral Evil','Chaotic Evil']),occupation:job,disposition:custom&&disposition?disposition:npcPick(['Friendly','Helpful','Indifferent','Suspicious','Hostile','Fearful','Deceptive']),age:custom&&age?age:npcPick(['Young adult','Adult','Middle-aged','Older','Venerable']),gender:genderText,background:'Once '+npcPick(npcPlaces)+', this '+chosenRace.toLowerCase()+' '+job+' became known after '+npcPick(['a fire destroyed their home','a failed expedition changed everything','they refused an order from a powerful figure','a chance encounter altered their fortunes','they uncovered a secret best left buried','a personal tragedy forced them to start again'])+'. '+npcPick(['They now keep their past carefully hidden.','They are trying to build a new life.','They still carry the consequences of that choice.','They hope nobody asks too many questions.']),personality:npcPick(npcPersonalities),ideal:npcPick(npcIdeals),bond:npcPick(npcBonds),flaw:npcPick(npcFlaws),secret:npcPick(npcSecrets),goal:npcPick(npcGoals),appearance:npcPick(npcLooks),voice:npcPick(npcVoices),notes:''};
}
function saveNpcs(){try{localStorage.setItem(npcStoreKey,JSON.stringify({saved:npcState.saved}));}catch{alert('Unable to save NPCs in this browser. Check available storage.');}}

function campaignChoicesHtml(selected='all',id='campaignVisibility'){
 let library={campaigns:[]};try{const x=JSON.parse(localStorage.getItem('dm-companion-campaign-journal-v1')||'null');if(x&&Array.isArray(x.campaigns))library=x;else if(x&&x.id)library={campaigns:[x]};}catch{}
 const campaigns=Array.isArray(library.campaigns)?library.campaigns:[];
 return '<div class="campaign-visibility-field"><label for="'+esc(id)+'">Campaign visibility</label><select id="'+esc(id)+'" data-campaign-visibility><option value="all"'+(selected==='all'?' selected':'')+'>All campaigns</option>'+campaigns.map(c=>'<option value="'+esc(c.id)+'"'+(selected===c.id?' selected':'')+'>'+esc(c.name||'Untitled Campaign')+'</option>').join('')+'</select></div>';
}
function populateCampaignVisibilitySelects(){
 let library={campaigns:[]};try{const x=JSON.parse(localStorage.getItem('dm-companion-campaign-journal-v1')||'null');if(x&&Array.isArray(x.campaigns))library=x;else if(x&&x.id)library={campaigns:[x]};}catch{}
 const campaigns=Array.isArray(library.campaigns)?library.campaigns:[];
 document.querySelectorAll('[data-campaign-visibility]').forEach(select=>{
  if(select.options.length>1)return;const selected=select.value||'all';
  select.innerHTML='<option value="all">All campaigns</option>'+campaigns.map(c=>'<option value="'+esc(c.id)+'">'+esc(c.name||'Untitled Campaign')+'</option>').join('');
  select.value=selected;
 });
}
function activeCampaignIdForLibrary(){try{const x=JSON.parse(localStorage.getItem('dm-companion-campaign-journal-v1')||'null');return x?.activeCampaignId||x?.id||null;}catch{return null;}}
function isVisibleInActiveCampaign(item){const scope=item?.campaignId||'all',active=activeCampaignIdForLibrary();return scope==='all'||!scope||scope===active;}
function npcTrait(label,value){return '<div class="npc-trait"><b>'+label+'</b><span>'+esc(value)+'</span></div>';}
function renderNpc(){
 const el=document.getElementById('npcGenerated'),n=npcState.current;if(!n){el.innerHTML='';return;}
 el.innerHTML='<article class="npc-card"><div class="npc-card-head"><div><div class="eyebrow">Generated character</div><h3>'+esc(n.name)+'</h3><div class="npc-meta">'+esc(n.race)+' · '+esc(n.occupation)+' · '+esc(n.alignment)+'</div></div><span class="npc-tag">'+esc(n.disposition)+'</span></div><div class="npc-tags"><span class="npc-tag">'+esc(n.age)+'</span><span class="npc-tag">'+esc(n.gender)+'</span></div><div class="npc-save-row"><div class="npc-field"><label for="npcEditName">NPC name</label><input id="npcEditName" value="'+esc(n.name)+'"></div><div class="npc-field"><label for="npcNotes">Campaign notes</label><textarea id="npcNotes" placeholder="Where did the party meet them? What happened? Who do they know?">'+esc(n.notes||'')+'</textarea></div></div><p class="npc-story">'+esc(n.background)+'</p><div class="npc-traits">'+npcTrait('Personality',n.personality)+npcTrait('Ideal',n.ideal)+npcTrait('Bond',n.bond)+npcTrait('Flaw',n.flaw)+npcTrait('Secret',n.secret)+npcTrait('Current goal',n.goal)+npcTrait('Appearance',n.appearance)+npcTrait('Voice',n.voice)+'</div><div class="npc-actions"><button type="button" class="npc-primary" id="saveNpc">＋ Save NPC</button><button type="button" id="regenerateNpc">↻ Generate another</button></div></article>';
 document.getElementById('npcEditName').addEventListener('input',e=>n.name=e.target.value);
 document.getElementById('npcNotes').addEventListener('input',e=>n.notes=e.target.value);
 document.getElementById('npcNotes').insertAdjacentHTML('afterend',campaignChoicesHtml(n.campaignId||'all','npcCampaignVisibility'));
 document.getElementById('saveNpc').addEventListener('click',()=>{n.name=(document.getElementById('npcEditName').value||'Unnamed NPC').trim();n.notes=document.getElementById('npcNotes').value;n.campaignId=document.getElementById('npcCampaignVisibility')?.value||'all';const i=npcState.saved.findIndex(x=>x.id===n.id);if(i>=0)npcState.saved[i]={...n};else npcState.saved.unshift({...n});saveNpcs();renderNpcSaved();document.getElementById('saveNpc').textContent='✓ Saved';});
 document.getElementById('regenerateNpc').addEventListener('click',()=>{npcState.current=makeNpc(npcState.mode==='custom');renderNpc();});
}
function renderNpcSaved(){
 const el=document.getElementById('npcSavedList'),visible=npcState.saved.filter(isVisibleInActiveCampaign);
 document.getElementById('npcSavedCount').textContent='('+visible.length+')';document.getElementById('npcTabSavedCount').textContent='('+visible.length+')';
 if(!visible.length){el.innerHTML='<p class="npc-muted">No NPCs are assigned to this campaign yet. NPCs set to All campaigns will also appear here.</p>';return;}
 el.innerHTML=visible.map(n=>{const preview=(n.notes||'').trim()?('Notes: '+n.notes.trim()):((n.goal||'').trim()?('Goal: '+n.goal.trim()):(n.background||''));return '<div class="npc-saved-item"><button type="button" class="npc-open" data-open-npc="'+esc(n.id)+'"><strong>'+esc(n.name)+'</strong><span class="npc-muted">'+esc(n.race)+' · '+esc(n.occupation)+' · '+esc(n.alignment)+'</span><span class="npc-preview">'+esc(preview)+'</span></button><div class="npc-saved-manage">'+campaignChoicesHtml(n.campaignId||'all','npcScope-'+esc(n.id))+'<button type="button" data-delete-npc="'+esc(n.id)+'" aria-label="Delete '+esc(n.name)+'">×</button></div></div>';}).join('');
}
function setNpcSection(section){const saved=section==='saved';document.getElementById('npcGeneratorTabPanel').hidden=saved;document.getElementById('npcSavedTabPanel').hidden=!saved;document.querySelectorAll('[data-npc-section]').forEach(b=>b.classList.toggle('active',b.dataset.npcSection===section));if(saved)renderNpcSaved();}
function openNpcScreen(){renderNpcSaved();document.getElementById('npcGenerated').innerHTML='';showAppScreen('npcScreen');setNpcSection('generator');}
function openSavedNpcById(id){
 const npc=npcState.saved.find(x=>x.id===id);if(!npc){alert('This saved NPC could not be found. It may have been deleted.');return;}
 openNpcScreen();npcState.current={...npc};setNpcSection('generator');renderNpc();
 requestAnimationFrame(()=>{const card=document.getElementById('npcGenerated');card?.scrollIntoView({behavior:'smooth',block:'center'});card?.classList.add('campaign-link-highlight');setTimeout(()=>card?.classList.remove('campaign-link-highlight'),1800);});
}

document.querySelectorAll('[data-npc-section]').forEach(b=>b.addEventListener('click',()=>setNpcSection(b.dataset.npcSection)));
document.querySelectorAll('[data-npc-mode]').forEach(b=>b.addEventListener('click',()=>{npcState.mode=b.dataset.npcMode;document.querySelectorAll('[data-npc-mode]').forEach(x=>x.classList.toggle('active',x===b));document.getElementById('npcCustomPanel').hidden=npcState.mode!=='custom';document.getElementById('npcRandomActions').hidden=npcState.mode==='custom';}));
document.getElementById('generateRandomNpc').addEventListener('click',()=>{npcState.current=makeNpc(false);renderNpc();});
document.getElementById('generateCustomNpc').addEventListener('click',()=>{npcState.current=makeNpc(true);renderNpc();});
document.getElementById('npcSavedList').addEventListener('change',event=>{const q=event.target.closest('[data-campaign-visibility]');if(!q)return;const npc=npcState.saved.find(x=>x.id===q.id.replace(/^npcScope-/,''));if(npc){npc.campaignId=q.value;saveNpcs();renderNpcSaved();}});
document.getElementById('npcSavedList').addEventListener('click',event=>{const open=event.target.closest('[data-open-npc]');if(open){const n=npcState.saved.find(x=>x.id===open.dataset.openNpc);if(n){npcState.current={...n};setNpcSection('generator');renderNpc();document.getElementById('npcGenerated').scrollIntoView({behavior:'smooth',block:'start'});}return;}const del=event.target.closest('[data-delete-npc]');if(del){const n=npcState.saved.find(x=>x.id===del.dataset.deleteNpc);if(n&&confirm('Delete '+n.name+' from your saved NPCs?')){npcState.saved=npcState.saved.filter(x=>x.id!==n.id);saveNpcs();renderNpcSaved();}}});
renderNpcSaved();


document.getElementById('menuToggle').addEventListener('click',showHome);
document.querySelectorAll('[data-screen]').forEach(button=>button.addEventListener('click',()=>{
 const screen=button.dataset.screen;
 if(screen==='monsters'){showAppScreen('monsterScreen');setSelectionVisible(true);}
 else if(screen==='spells'){openSpellScreen();}
 else if(screen==='items'){openItemScreen();}
 else if(screen==='shops'){openShopScreen();}
 else if(screen==='npcs'){openNpcScreen();}
 else if(screen==='loot'){openLootScreen();}
 else if(screen==='quickref'){openQuickReference();}
 else if(screen==='campaign'){openCampaignScreen();}
 else if(screen==='players'){openPlayer();}
 else{document.getElementById('placeholderTitle').textContent=button.querySelector('strong').textContent;showAppScreen('placeholderScreen');}
}));
document.querySelectorAll('[data-back-home]').forEach(button=>button.addEventListener('click',showHome));
function showAppScreen(id){['homeScreen','monsterScreen','placeholderScreen','spellScreen','itemsScreen','shopsScreen','npcScreen','lootScreen','quickReferenceScreen','campaignScreen','playersScreen'].forEach(screenId=>document.getElementById(screenId).hidden=true);document.getElementById(id).hidden=false;window.scrollTo({top:0,behavior:'instant'});}
function refreshHomeBadges(){
 const set=(key,value,label)=>{const el=document.querySelector('[data-home-badge="'+key+'"]');if(el){el.textContent=String(value);el.setAttribute('aria-label',label+' '+value);}};
 /* Read the active campaign directly from storage as well as the in-memory state.
    This keeps the home card correct after mobile Safari/PWA page restores. */
 let homeCampaign=campaignState;
 try{const stored=JSON.parse(localStorage.getItem('dm-companion-campaign-journal-v1')||'null');if(stored&&Array.isArray(stored.campaigns)){const activeId=stored.activeCampaignId||campaignState?.id;homeCampaign=stored.campaigns.find(c=>c.id===activeId)||homeCampaign;}else if(stored&&stored.id){homeCampaign=stored;}}catch{}
 const campaignDescription=document.getElementById('campaignHomeDescription');
 const campaignTitle=document.getElementById('campaignHomeTitle');
 const campaignName=(homeCampaign?.name||'').trim();
 const hasNamedCampaign=!!campaignName&&campaignName!=='My Campaign';
 if(campaignDescription){campaignDescription.hidden=hasNamedCampaign;campaignDescription.textContent='Keep session notes, encounters, NPCs, locations and the campaign clock together.';}
 if(campaignTitle){campaignTitle.hidden=!hasNamedCampaign;campaignTitle.textContent=hasNamedCampaign?campaignName:'';campaignTitle.title=hasNamedCampaign?campaignName:'';}
 const latestSession=homeCampaign?.sessions?.[0];
 set('campaign',latestSession?'Session '+(latestSession.number||(homeCampaign?.sessions?.length||0)):'Session —','Latest session');
 set('encounters','CR '+(document.getElementById('encounterCr')?.textContent?.replace(/^CR\s*/,'').split(' · ')[0]||'—'),'Current encounter challenge rating');
 set('locations',typeof savedShops!=='undefined'?savedShops.filter(isVisibleInActiveCampaign).length:0,'Saved locations');
 set('items',typeof MAGIC_ITEMS!=='undefined'?MAGIC_ITEMS.length:0,'Magical items');
 set('players',(()=>{try{return JSON.parse(localStorage.getItem('dm-companion-player-library-v1')||'{\"players\":[]}').players?.length||0;}catch{return 0;}})(),'Player characters');
 set('spells',typeof SPELLS!=='undefined'?SPELLS.length:0,'Spells');
 set('npcs',typeof npcState!=='undefined'?npcState.saved.filter(isVisibleInActiveCampaign).length:0,'Saved NPCs');
}
function showHome(){refreshHomeBadges();showAppScreen('homeScreen');}
window.addEventListener('pageshow',()=>refreshHomeBadges());
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshHomeBadges();});
window.addEventListener('storage',event=>{if(event.key==='dm-companion-campaign-journal-v1')refreshHomeBadges();});
document.getElementById('tabsPrev').addEventListener('click',()=>{
 const index=tabs.findIndex(tab=>tab.id===activeTabId);if(index>0)activateTab(tabs[index-1].id);
});
document.getElementById('tabsNext').addEventListener('click',()=>{
 const index=tabs.findIndex(tab=>tab.id===activeTabId);if(index>=0&&index<tabs.length-1)activateTab(tabs[index+1].id);
});
document.getElementById('addMonsterTab').addEventListener('click',addMonsterTab);
document.getElementById('monsterTabs').addEventListener('click',event=>{
 const close=event.target.closest('[data-close-id]');
 if(close){removeMonsterTab(Number(close.dataset.closeId));return;}
 const tabButton=event.target.closest('[data-tab-id]');
 if(tabButton)activateTab(Number(tabButton.dataset.tabId));
});
result.addEventListener('click',event=>{
 const button=event.target.closest('[data-hp-step]');if(!button)return;
 const tab=tabs.find(t=>t.id===activeTabId);if(!tab||tab.monsterIndex==null)return;
 const monster=monsters[Number(tab.monsterIndex)];
 const max=Number((monster.stats['Hit Points']||'').match(/^\s*(\d+)/)?.[1]||0);
 if(!max)return;
 tab.hpMax=max;
 tab.hpCurrent=Math.max(0,Math.min(max,(typeof tab.hpCurrent==='number'?tab.hpCurrent:max)+Number(button.dataset.hpStep)));
 showMonster(tab.monsterIndex);
 renderTabs();
});

const spellStoreKey='dm-companion-spell-library-v1';
let spellState={collection:'all',expanded:null,favourites:[],groups:[]};
try{const saved=JSON.parse(localStorage.getItem(spellStoreKey)||'{}');spellState.favourites=Array.isArray(saved.favourites)?saved.favourites:[];spellState.groups=Array.isArray(saved.groups)?saved.groups:[];}catch{}
function saveSpellState(){try{localStorage.setItem(spellStoreKey,JSON.stringify({favourites:spellState.favourites,groups:spellState.groups}));}catch{}}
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
function renderSpellList(){
 const q=document.getElementById('spellSearch').value.trim().toLowerCase();
 const level=document.getElementById('spellLevelFilter').value;
 const cls=document.getElementById('spellClassFilter').value;
 const school=document.getElementById('spellSchoolFilter').value;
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
   detail='<div class="spell-expanded"><div class="spell-facts"><div class="spell-fact"><b>Casting time</b><span>'+esc(sp.castingTime)+'</span></div><div class="spell-fact"><b>Range</b><span>'+esc(sp.range)+'</span></div><div class="spell-fact"><b>Components</b><span>'+esc(sp.components)+'</span></div><div class="spell-fact"><b>Duration</b><span>'+esc(sp.duration)+'</span></div></div><div class="spell-description">'+spellDescription(sp.description)+'</div><div class="spell-classes">'+sp.classes.map(c=>'<span class="spell-class-tag">'+esc(c)+'</span>').join('')+'</div><div class="spell-group-actions">'+(spellState.groups.length?'<select aria-label="Choose collection" data-group-select="'+esc(sp.name)+'"><option value="">Add to collection…</option>'+groupOptions+'</select><button type="button" data-add-to-group="'+esc(sp.name)+'">Add</button>':'<span class="spell-subtitle">Create a collection above to organise this spell.</span>')+'</div></div>';
  }
  return '<article class="spell-card '+(expanded?'expanded':'')+'"><div class="spell-card-head"><button type="button" class="spell-open" data-spell-open="'+esc(sp.name)+'" aria-expanded="'+expanded+'"><span class="spell-name">'+esc(sp.name)+'</span><span class="spell-subtitle">'+(sp.level===0?'Cantrip':'Level '+sp.level)+' · '+esc(sp.school)+'</span></button><button type="button" class="spell-fav '+(fav?'is-fav':'')+'" data-spell-fav="'+esc(sp.name)+'" aria-label="'+(fav?'Remove from':'Add to')+' favourites" title="'+(fav?'Remove favourite':'Add favourite')+'">'+(fav?'★':'☆')+'</button></div><div class="spell-quick"><span>Cast: '+esc(sp.castingTime)+'</span><span>Range: '+esc(sp.range)+'</span><span>'+esc(sp.duration)+'</span></div>'+detail+'</article>';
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
document.getElementById('spellSearch').addEventListener('input',renderSpellList);
document.getElementById('spellFiltersToggle').addEventListener('click',()=>{
 const controls=document.getElementById('spellControls');
 const expanded=controls.hidden;
 controls.hidden=!expanded;
 document.getElementById('spellFiltersToggle').setAttribute('aria-expanded',String(expanded));
 document.getElementById('spellFiltersToggle').textContent=expanded?'Hide filters ▴':'Show filters ▾';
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


const itemStoreKey='dm-companion-magic-item-library-v1';
let itemState={collection:'all',expanded:null,favourites:[]};
try{const saved=JSON.parse(localStorage.getItem(itemStoreKey)||'{}');itemState.favourites=Array.isArray(saved.favourites)?saved.favourites:[];}catch{}
itemState.favourites=itemState.favourites.filter(name=>(window.MAGIC_ITEMS||[]).some(item=>item.name===name));
function saveItemState(){try{localStorage.setItem(itemStoreKey,JSON.stringify({favourites:itemState.favourites}));}catch{}}
function populateItemFilters(){
 const rarities=['Common','Uncommon','Rare','Very Rare','Legendary','Artifact','Varies','Unspecified'];
 const types=[...new Set(MAGIC_ITEMS.map(item=>item.type))].sort();
 document.getElementById('itemRarityFilter').innerHTML='<option value="">All rarities</option>'+rarities.map(v=>'<option value="'+esc(v)+'">'+esc(v)+'</option>').join('');
 document.getElementById('itemTypeFilter').innerHTML='<option value="">All types</option>'+types.map(v=>'<option value="'+esc(v)+'">'+esc(v)+'</option>').join('');
}
function openItemScreen(){populateItemFilters();renderMagicItems();showAppScreen('itemsScreen');}
function formatMagicItemDescription(value){
 const escapeHtml=value=>String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
 const inline=value=>escapeHtml(value)
  .replace(/\*\*\*(.+?)\*\*\*/g,'<strong><em>$1</em></strong>')
  .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
  .replace(/\*(.+?)\*/g,'<em>$1</em>');
 return String(value||'').trim().split(/\n\s*\n/).filter(Boolean).map(block=>{
  const lines=block.split('\n').filter(line=>line.trim());
  if(lines[0]?.trim().startsWith('|')){
   const rows=lines.map(line=>line.trim().replace(/^\|/,'').replace(/\|$/,'').split('|').map(cell=>cell.trim()))
    .filter(cells=>!cells.every(cell=>/^:?-{3,}:?$/.test(cell)));
   if(rows.length){
    const header=rows[0],body=rows.slice(1);
    return '<div class="magic-item-table-wrap"><table class="magic-item-table"><thead><tr>'+header.map(cell=>'<th>'+inline(cell)+'</th>').join('')+'</tr></thead><tbody>'+body.map(row=>'<tr>'+row.map(cell=>'<td>'+inline(cell)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
   }
  }
  if(lines.every(line=>/^\s*[-*]\s+/.test(line))){
   return '<ul>'+lines.map(line=>'<li>'+inline(line.replace(/^\s*[-*]\s+/,''))+'</li>').join('')+'</ul>';
  }
  return '<p>'+lines.map(inline).join('<br>')+'</p>';
 }).join('');
}
function renderMagicItems(){
 const q=document.getElementById('itemSearch').value.trim().toLowerCase();
 const rarity=document.getElementById('itemRarityFilter').value,type=document.getElementById('itemTypeFilter').value,att=document.getElementById('itemAttunementFilter').value;
 const list=MAGIC_ITEMS.filter(item=>{
  if(rarity&&item.rarity!==rarity)return false;
  if(type&&item.type!==type)return false;
  if(att==='yes'&&!item.attunement)return false;
  if(att==='no'&&item.attunement)return false;
  if(itemState.collection==='favourites'&&!itemState.favourites.includes(item.name))return false;
  if(q&&!([item.name,item.rarity,item.type,item.description,item.attunement?'requires attunement':'no attunement'].join(' ').toLowerCase().includes(q)))return false;
  return true;
 });
 document.getElementById('itemResultCount').textContent=list.length+' '+(list.length===1?'item':'items');
 document.getElementById('itemFavouriteCount').textContent=itemState.favourites.length;
 document.querySelectorAll('[data-item-collection]').forEach(b=>b.classList.toggle('active',b.dataset.itemCollection===itemState.collection));
 if(!list.length){document.getElementById('itemList').innerHTML='<div class="item-empty"><strong>No magical items found</strong><p>Try changing your search or filters.</p></div>';return;}
 document.getElementById('itemList').innerHTML=list.map(item=>{
  const fav=itemState.favourites.includes(item.name),expanded=itemState.expanded===item.name;
  const rarityClass='rarity-'+item.rarity.toLowerCase().replace(/\s+/g,'-');
  return '<details class="magic-item" data-item-name="'+esc(item.name)+'" '+(expanded?'open':'')+'><summary class="magic-item-main"><span class="magic-item-name">'+esc(item.name)+'</span><span class="magic-item-meta"><span class="magic-item-tag '+rarityClass+'">'+esc(item.rarity)+'</span><span class="magic-item-tag">'+esc(item.type)+'</span><span class="magic-item-tag">'+(item.attunement===true?'Requires attunement':item.attunement===false?'No attunement':'Attunement not specified')+'</span></span></summary><button type="button" class="magic-item-favourite '+(fav?'active':'')+'" data-item-favourite="'+esc(item.name)+'" aria-label="'+(fav?'Remove from':'Add to')+' favourites" aria-pressed="'+fav+'">'+(fav?'★':'☆')+'</button><div class="magic-item-description"><p class="magic-item-source">Source: '+esc(item.source||"Unspecified")+'</p><div class="magic-item-description-text">'+formatMagicItemDescription(item.description||'No description is available for this item.')+'</div></div></details>';
 }).join('');
}
document.getElementById('itemSearch').addEventListener('input',renderMagicItems);
['itemRarityFilter','itemTypeFilter','itemAttunementFilter'].forEach(id=>document.getElementById(id).addEventListener('change',renderMagicItems));
document.getElementById('itemFiltersToggle').addEventListener('click',()=>{
 const controls=document.getElementById('itemControls'),expanded=controls.hidden;controls.hidden=!expanded;
 document.getElementById('itemFiltersToggle').setAttribute('aria-expanded',String(expanded));
 document.getElementById('itemFiltersToggle').textContent=expanded?'Hide filters ▴':'Show filters ▾';
});
document.querySelector('.item-collections').addEventListener('click',event=>{
 const button=event.target.closest('[data-item-collection]');if(!button)return;
 itemState.collection=button.dataset.itemCollection;renderMagicItems();
});
document.getElementById('randomMagicItem').addEventListener('click',()=>{
 const q=document.getElementById('itemSearch').value.trim().toLowerCase(),rarity=document.getElementById('itemRarityFilter').value,type=document.getElementById('itemTypeFilter').value,att=document.getElementById('itemAttunementFilter').value;
 const pool=MAGIC_ITEMS.filter(item=>(!rarity||item.rarity===rarity)&&(!type||item.type===type)&&(!att||(att==='yes'?!!item.attunement:!item.attunement))&&(itemState.collection!=='favourites'||itemState.favourites.includes(item.name))&&(!q||[item.name,item.rarity,item.type,item.description,item.attunement?'requires attunement':'no attunement'].join(' ').toLowerCase().includes(q)));
 if(!pool.length){document.getElementById('itemList').innerHTML='<div class="item-empty"><strong>No items match your current filters</strong><p>Clear a filter or search to widen the random selection.</p></div>';return;}
 const bias=Number(document.getElementById('itemRandomBias').value)||0;
 const base={Common:50,Uncommon:30,Rare:15,'Very Rare':4,Legendary:1,Artifact:.2,Varies:8};
 const tier={Common:0,Uncommon:1,Rare:2,'Very Rare':3,Legendary:4,Artifact:5,Varies:2};
 const weights=pool.map(item=>(base[item.rarity]??8)*Math.pow(1+bias*0.85,tier[item.rarity]??2));
 let roll=Math.random()*weights.reduce((a,b)=>a+b,0),chosen=pool[0];for(let i=0;i<pool.length;i++){roll-=weights[i];if(roll<=0){chosen=pool[i];break;}}
 itemState.collection='all';itemState.expanded=chosen.name;
 document.getElementById('itemSearch').value='';document.getElementById('itemRarityFilter').value='';document.getElementById('itemTypeFilter').value='';document.getElementById('itemAttunementFilter').value='';
 renderMagicItems();const card=document.querySelector('.magic-item[data-item-name="'+CSS.escape(chosen.name)+'"]');if(card){requestAnimationFrame(()=>card.scrollIntoView({behavior:'smooth',block:'center'}));}
});
document.getElementById('itemList').addEventListener('click',event=>{
 const fav=event.target.closest('[data-item-favourite]');
 if(fav){event.preventDefault();event.stopPropagation();const name=fav.dataset.itemFavourite;itemState.favourites=itemState.favourites.includes(name)?itemState.favourites.filter(x=>x!==name):[...itemState.favourites,name];saveItemState();renderMagicItems();}
});

/* Campaign journal: sessions, linked references and a persistent in-world clock */
const campaignStoreKey='dm-companion-campaign-journal-v1';
function makeCampaign(name='My Campaign'){return {id:campaignId(),name,clockMinute:480,calendarStart:{year:1492,month:null,day:null},sessions:[],quests:[]};}
function normalizeCampaign(c){const sessions=Array.isArray(c.sessions)?c.sessions:[],quests=Array.isArray(c.quests)?c.quests:[];sessions.forEach(session=>(session.events||[]).filter(event=>event.kind==='quest').forEach(event=>{if(!quests.some(q=>q.sourceEventId===event.id))quests.push({id:event.id||campaignId(),title:event.title||'Untitled quest',objective:event.summary||'',notes:event.details||'',status:event.status||'active',sourceSessionId:session.id,sourceEventId:event.id||null,createdAt:session.createdAt||new Date().toISOString()});}));return {...c,id:c.id||campaignId(),name:c.name||'Untitled Campaign',clockMinute:Number.isFinite(c.clockMinute)?c.clockMinute:480,calendarStart:c.calendarStart||{year:1492,month:null,day:null},sessions,quests};}
let campaignLibrary={campaigns:[],activeCampaignId:null},campaignState;
try{const saved=JSON.parse(localStorage.getItem(campaignStoreKey)||'null');if(saved&&Array.isArray(saved.campaigns)){campaignLibrary={campaigns:saved.campaigns.map(normalizeCampaign),activeCampaignId:saved.activeCampaignId||null};}else if(saved&&typeof saved==='object'){const legacy=normalizeCampaign(saved);campaignLibrary={campaigns:[legacy],activeCampaignId:legacy.id};}}catch{}
if(!campaignLibrary.campaigns.length){const initial=makeCampaign();campaignLibrary={campaigns:[initial],activeCampaignId:initial.id};}
if(!campaignLibrary.campaigns.some(c=>c.id===campaignLibrary.activeCampaignId))campaignLibrary.activeCampaignId=campaignLibrary.campaigns[0].id;
campaignState=campaignLibrary.campaigns.find(c=>c.id===campaignLibrary.activeCampaignId)||campaignLibrary.campaigns[0];
function saveCampaign(){try{const index=campaignLibrary.campaigns.findIndex(c=>c.id===campaignState.id);if(index>=0)campaignLibrary.campaigns[index]=campaignState;campaignLibrary.activeCampaignId=campaignState.id;localStorage.setItem(campaignStoreKey,JSON.stringify(campaignLibrary));}catch{alert('Unable to save the campaign journal. Check available browser storage.');}}
function renderCampaignTabs(){const host=document.getElementById('campaignTabs');if(!host)return;host.innerHTML=campaignLibrary.campaigns.map(c=>'<button type="button" class="campaign-tab '+(c.id===campaignState.id?'active':'')+'" data-campaign-switch="'+esc(c.id)+'" aria-pressed="'+(c.id===campaignState.id?'true':'false')+'">'+esc(c.name||'Untitled Campaign')+'</button>').join('')+'<button type="button" class="campaign-tab-add" id="createCampaign">＋ New campaign</button>';populateCampaignVisibilitySelects();}
function switchCampaign(id){const next=campaignLibrary.campaigns.find(c=>c.id===id);if(!next)return;saveCampaign();campaignState=next;saveCampaign();document.getElementById('campaignComposer').hidden=true;document.getElementById('campaignComposer').innerHTML='';renderCampaign();}
function createCampaign(){const name=prompt('What would you like to call this campaign?','New Campaign');if(name===null)return;const clean=name.trim().slice(0,80);if(!clean){alert('Please enter a campaign name.');return;}saveCampaign();const next=makeCampaign(clean);campaignLibrary.campaigns.push(next);campaignState=next;saveCampaign();renderCampaign();const editor=document.getElementById('campaignDetailsEditor'),editButton=document.getElementById('campaignEditDetails');editor.hidden=false;editButton.setAttribute('aria-expanded','true');editButton.textContent='✓ Done';document.getElementById('campaignName').focus();}
function deleteCampaign(){if(campaignLibrary.campaigns.length===1){alert('You need to keep at least one campaign. You can rename it or create another campaign first.');return;}if(!confirm('Delete “'+(campaignState.name||'Untitled Campaign')+'” and all of its sessions, quests, notes and entries? This cannot be undone.'))return;campaignLibrary.campaigns=campaignLibrary.campaigns.filter(c=>c.id!==campaignState.id);campaignState=campaignLibrary.campaigns[0];campaignLibrary.activeCampaignId=campaignState.id;saveCampaign();renderCampaign();}
function campaignTime(minute){const total=Math.max(0,Math.floor(Number(minute)||0)),offset=Math.floor(total/1440),within=total%1440,hour=Math.floor(within/60),mins=within%60;return {day:offset+1,hour,minute:mins,label:campaignCalendarLabel(offset)+' · '+String(hour).padStart(2,'0')+':'+String(mins).padStart(2,'0')};}
function campaignIsLeapYear(year){return Number(year)%4===0;}
function campaignCalendarYearLength(year){return 365+(campaignIsLeapYear(year)?1:0);}
function campaignCalendarStarts(year){const leap=campaignIsLeapYear(year);return [0,30,31,61,91,121,122,152,182,212,leap?213:-1,leap?214:213,leap?244:243,leap?274:273,leap?275:274,leap?305:304,leap?335:334,leap?336:335];}
function campaignCalendarOrdinal(c){const year=Number(c.year)||1492,month=Math.max(0,Math.min(17,Number(c.month)||0)),starts=campaignCalendarStarts(year);return Math.max(0,starts[month]<0?starts[11]:starts[month])+Math.max(0,(Number(c.day)||1)-1);}
function campaignCalendarLabel(offset){const c=campaignState.calendarStart||{year:1492,month:null,day:null};if(!Number.isInteger(Number(c.month))||!Number.isInteger(Number(c.day))||Number(c.day)<1)return 'Choose a start date';const names=['Hammer','Midwinter','Alturiak','Ches','Tarsakh','Greengrass','Mirtul','Kythorn','Flamerule','Midsummer','Shieldmeet','Eleasis','Eleint','Highharvestide','Marpenoth','Uktar','Feast of the Moon','Nightal'];let n=campaignCalendarOrdinal(c)+Math.max(0,offset),year=Number(c.year)||1492;while(n>=campaignCalendarYearLength(year)){n-=campaignCalendarYearLength(year);year++;}const starts=campaignCalendarStarts(year);let i=starts.length-1;while(i>0&&(starts[i]<0||n<starts[i]))i--;return (i===1||i===5||i===9||i===10||i===13||i===16?names[i]:(n-starts[i]+1)+' '+names[i])+', '+year+' DR';}
function campaignDaysBeforeYear(year){let days=0;if(year>=1372){for(let y=1372;y<year;y++)days+=campaignCalendarYearLength(y);}else{for(let y=year;y<1372;y++)days-=campaignCalendarYearLength(y);}return days;}
function campaignSelunePhase(){const c=campaignState.calendarStart||{};if(!Number.isInteger(Number(c.month))||!Number.isInteger(Number(c.day))||Number(c.day)<1)return null;const year=Number(c.year)||1492,elapsedMinutes=(campaignDaysBeforeYear(year)+campaignCalendarOrdinal(c))*1440+Math.max(0,Math.floor(Number(campaignState.clockMinute)||0)),cycleMinutes=43830,phase=((elapsedMinutes%cycleMinutes)+cycleMinutes)%cycleMinutes,fraction=phase/cycleMinutes,index=Math.floor(fraction*8),names=['Full moon','Waning gibbous','Last quarter','Waning crescent','New moon','Waxing crescent','First quarter','Waxing gibbous'],symbols=['🌕','🌖','🌗','🌘','🌑','🌒','🌓','🌔'],illumination=Math.round((1+Math.cos(2*Math.PI*fraction))*500)/10;return {name:names[index],symbol:symbols[index],illumination};}
function campaignId(){return 'camp-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8);}
function campaignCurrentSession(){return campaignState.sessions[0]||null;}
function campaignQuestStatusLabel(status){return {active:'Active',paused:'On hold',completed:'Completed',failed:'Failed'}[status]||'Active';}
function renderCampaignQuests(){const quests=campaignState.quests||[],visible=quests,counts={active:0,paused:0,completed:0,failed:0};quests.forEach(q=>counts[q.status||'active']=(counts[q.status||'active']||0)+1);document.getElementById('campaignQuestCount').textContent=quests.length+' quest'+(quests.length===1?'':'s')+' · '+counts.active+' active';const host=document.getElementById('campaignQuestList');host.innerHTML=visible.length?visible.map(q=>'<article class="campaign-quest-card" data-campaign-quest="'+esc(q.id)+'"><details class="campaign-quest-details"><summary class="campaign-quest-summary"><strong>'+esc(q.title||'Untitled quest')+'</strong><span class="campaign-quest-summary-meta"><em class="campaign-quest-status '+(q.status||'active')+'">'+campaignQuestStatusLabel(q.status||'active')+'</em><span class="campaign-quest-expand">Expand ＋</span></span></summary><div class="campaign-quest-expanded"><div class="campaign-quest-card-head"><select data-campaign-quest-field="status" data-quest-id="'+esc(q.id)+'" aria-label="Quest status"><option value="active" '+((q.status||'active')==='active'?'selected':'')+'>Active</option><option value="paused" '+(q.status==='paused'?'selected':'')+'>On hold</option><option value="completed" '+(q.status==='completed'?'selected':'')+'>Completed</option><option value="failed" '+(q.status==='failed'?'selected':'')+'>Failed</option></select><button type="button" class="campaign-quest-remove" data-campaign-quest-remove="'+esc(q.id)+'">Remove quest</button></div><label>Objective<textarea data-campaign-quest-field="objective" data-quest-id="'+esc(q.id)+'" placeholder="What needs to be done?">'+esc(q.objective||'')+'</textarea></label><label>Reward<textarea data-campaign-quest-field="reward" data-quest-id="'+esc(q.id)+'" placeholder="Gold, items, favours, experience…">'+esc(q.reward||'')+'</textarea></label><label>Clues and notes<textarea data-campaign-quest-field="notes" data-quest-id="'+esc(q.id)+'" placeholder="Quest giver, leads, clues, rewards…">'+esc(q.notes||'')+'</textarea></label></div></details></article>').join(''):'<div class="campaign-quest-empty">'+'No quests yet. Add a campaign goal here, or create one from a session below.'+'</div>';}
function addCampaignQuest(title,objective,notes,sourceSessionId=null,sourceEventId=null,reward=''){const quest={id:campaignId(),title:title.trim(),objective:objective.trim(),reward:String(reward||'').trim(),notes:notes.trim(),status:'active',sourceSessionId,sourceEventId,createdAt:new Date().toISOString()};campaignState.quests=campaignState.quests||[];campaignState.quests.unshift(quest);saveCampaign();renderCampaignQuests();return quest;}
function campaignLinkedRecordAction(event){
 if(event.linkedType==='npc'&&event.linkedId&&npcState.saved.some(n=>n.id===event.linkedId))return '<button type="button" class="campaign-linked-record" data-campaign-open-linked="npc" data-linked-id="'+esc(event.linkedId)+'">♟ View full NPC profile</button>';
 if(['poi','tavern','shop'].includes(event.linkedType)&&event.linkedId&&savedShops.some(p=>p.id===event.linkedId))return '<button type="button" class="campaign-linked-record" data-campaign-open-linked="location" data-linked-id="'+esc(event.linkedId)+'">⌖ View full location</button>';
 return '';
}
function campaignEventIcon(kind){return {encounter:'⚔',shop:'⌂',npc:'♙',note:'✎',time:'◷',rest:'☾',magicItem:'✧',loot:'◈',quest:'⚑',weather:'☁'}[kind]||'•';}
function campaignKindLabel(kind){return {encounter:'Encounter',shop:'Shop visited',location:'Location visited',npc:'NPC interaction',note:'Campaign note',time:'Time passed',rest:'Long rest',magicItem:'Magical item found',loot:'Treasure recovered',quest:'Quest or goal',weather:'Weather'}[kind]||'Campaign event';}
function campaignMonsterSnapshot(){
 const counts={};tabs.forEach(tab=>{if(tab.monsterIndex!=null){const monster=monsters[Number(tab.monsterIndex)];if(monster){const key=monster.name+'|'+(monster.stats.Challenge||'—');counts[key]=(counts[key]||0)+1;}}});
 return Object.entries(counts).map(([key,count])=>{const [name,cr]=key.split('|');return count+' × '+name+' (CR '+cr+')';});
}
function openCampaignScreen(){renderCampaign();showAppScreen('campaignScreen');}
function renderCampaign(){
 renderCampaignTabs();
 const deleteButton=document.getElementById('deleteCampaign');if(deleteButton)deleteButton.disabled=campaignLibrary.campaigns.length===1;
 const nameInput=document.getElementById('campaignName');if(document.activeElement!==nameInput)nameInput.value=campaignState.name||'My Campaign';
 const currentCampaignTime=campaignTime(campaignState.clockMinute);
 document.getElementById('campaignOverviewDate').textContent=currentCampaignTime.label;
 const moon=campaignSelunePhase();document.getElementById('campaignMoonPhase').textContent=moon?moon.symbol+' Selûne · '+moon.name+' · '+moon.illumination+'%':'🌙 Selûne · Set a campaign date';
 const cal=campaignState.calendarStart||{year:1492,month:0,day:1},monthNames=['Hammer','Midwinter','Alturiak','Ches','Tarsakh','Greengrass','Mirtul','Kythorn','Flamerule','Midsummer','Shieldmeet','Eleasis','Eleint','Highharvestide','Marpenoth','Uktar','Feast of the Moon','Nightal'];document.getElementById('campaignYear').value=cal.year||1492;const shieldmeetOption=Array.from(document.getElementById('campaignMonth').options).find(option=>option.value==='Shieldmeet');if(shieldmeetOption)shieldmeetOption.disabled=!campaignIsLeapYear(cal.year||1492);document.getElementById('campaignMonth').value=Number.isInteger(Number(cal.month))?monthNames[cal.month]:'';document.getElementById('campaignDay').value=Number(cal.day)>=1?cal.day:'';
 const sessions=campaignState.sessions||[];
 document.getElementById('campaignSessionCount').textContent=sessions.length+' session'+(sessions.length===1?'':'s');
 renderCampaignQuests();
 const list=document.getElementById('campaignSessions');
 list.innerHTML=sessions.length?sessions.map(session=>{
  const sessionEndMinute=(session.events||[]).reduce((end,event)=>Math.max(end,Number(event.atMinute||0)+Number(event.advanceMinutes||0)),Number(session.startMinute||0)),endTime=campaignTime(sessionEndMinute);
  const latestWeather=(session.events||[]).map((event,index)=>({...event,_index:index})).filter(event=>event.kind==='weather'&&Number(event.atMinute||0)<=sessionEndMinute).sort((a,b)=>Number(b.atMinute||0)-Number(a.atMinute||0)||a._index-b._index)[0];
  const weatherName=String(latestWeather?.title||'').toLowerCase();
  const weatherKey=/blizzard|snow/.test(weatherName)?'snow':/fog|mist/.test(weatherName)?'fog':/rain|shower|drizzle|flood/.test(weatherName)?'rain':/storm|thunder|tornado|hurricane|hail/.test(weatherName)?'storm':/wind/.test(weatherName)?'wind':/dust/.test(weatherName)?'dust':/heat wave|heatwave/.test(weatherName)?'heat':/earthquake/.test(weatherName)?'earthquake':/wildfire/.test(weatherName)?'wildfire':/cloud|overcast/.test(weatherName)?'cloudy':/clear|sunny/.test(weatherName)?'clear':'none';
  const sessionPeriod=endTime.hour>=5&&endTime.hour<7?'dawn':endTime.hour>=7&&endTime.hour<17?'day':endTime.hour>=17&&endTime.hour<20?'dusk':'night';
  const events=(session.events||[]).map(event=>{
   const at=campaignTime(event.atMinute||0),preview=(event.summary||'').trim()||((event.details||'').trim())||campaignKindLabel(event.kind),questStatus=event.kind==='quest'?campaignQuestStatusLabel(event.status||'active') : '';
   return '<details class="campaign-event" data-kind="'+esc(event.kind)+'"><summary><span class="campaign-event-icon">'+campaignEventIcon(event.kind)+'</span><span class="campaign-event-summary"><strong>'+esc(event.title||campaignKindLabel(event.kind))+'</strong><small>'+(questStatus?'<b class="campaign-quest-status '+(event.status||'active')+'">'+questStatus+'</b> · ':'')+esc(preview)+'</small></span><span class="campaign-event-time">'+esc(at.label)+'</span></summary><div class="campaign-event-edit"><label>Title<input type="text" data-campaign-event-field="title" data-session-id="'+esc(session.id)+'" data-event-id="'+esc(event.id)+'" value="'+esc(event.title||'')+'"></label>'+(event.kind==='quest'?'<label>Status<select data-campaign-event-field="status" data-session-id="'+esc(session.id)+'" data-event-id="'+esc(event.id)+'"><option value="active" '+((event.status||'active')==='active'?'selected':'')+'>Active</option><option value="paused" '+(event.status==='paused'?'selected':'')+'>On hold</option><option value="completed" '+(event.status==='completed'?'selected':'')+'>Completed</option><option value="failed" '+(event.status==='failed'?'selected':'')+'>Failed</option></select></label>':'')+'<label>Summary<textarea data-campaign-event-field="summary" data-session-id="'+esc(session.id)+'" data-event-id="'+esc(event.id)+'">'+esc(event.summary||'')+'</textarea></label><label>More details<textarea data-campaign-event-field="details" data-session-id="'+esc(session.id)+'" data-event-id="'+esc(event.id)+'">'+esc(event.details||'')+'</textarea></label>'+campaignLinkedRecordAction(event)+'<button type="button" class="campaign-event-delete" data-campaign-delete-event="'+esc(event.id)+'" data-session-id="'+esc(session.id)+'">Delete entry</button></div></details>';
  }).join('');
  const atmosphereIcon=weatherKey==='clear'||weatherKey==='heat'?'☀':weatherKey==='cloudy'?'☁':weatherKey==='rain'||weatherKey==='flood'?'🌧':weatherKey==='fog'?'〰':weatherKey==='snow'?'❄':weatherKey==='storm'?'⚡':weatherKey==='wind'?'🌬':weatherKey==='dust'?'🌫':weatherKey==='earthquake'?'⌁':weatherKey==='wildfire'?'♨':'◷';
  const periodLabel={dawn:'Dawn',day:'Daylight',dusk:'Dusk',night:'Night'}[sessionPeriod];
  const atmosphereLabel=latestWeather?.title||'Weather not recorded';
  return '<article class="campaign-session campaign-session--'+sessionPeriod+'" data-weather="'+weatherKey+'" data-campaign-session="'+esc(session.id)+'"><div class="campaign-session-head"><div class="campaign-session-main"><h3>'+esc(session.title||'Session')+'</h3><small class="campaign-session-created">Created '+esc(session.createdLabel||new Date(session.createdAt||Date.now()).toLocaleDateString())+'</small></div><div class="campaign-session-head-side"><button type="button" class="campaign-session-delete" data-campaign-delete-session="'+esc(session.id)+'">Delete session</button></div></div><div class="campaign-session-atmosphere"><span class="campaign-session-atmosphere-icon" aria-hidden="true">'+atmosphereIcon+'</span><span class="campaign-session-atmosphere-copy"><strong>'+esc(atmosphereLabel)+'</strong><small>'+periodLabel+' · '+esc(endTime.label)+'</small></span></div><div class="campaign-session-composer-slot" id="campaignComposerSlot-'+esc(session.id)+'"></div><div class="campaign-session-tools"><button type="button" data-campaign-session-time="advance" data-session-id="'+esc(session.id)+'">＋ Time passed</button><button type="button" data-campaign-session-time="rest" data-session-id="'+esc(session.id)+'">☾ Long rest</button><div class="campaign-add-entry-wrap"><button type="button" class="campaign-add-entry-trigger" data-campaign-add-toggle aria-expanded="false">＋ Add entry</button><div class="campaign-add-entry-menu" hidden><button type="button" data-campaign-add="encounter" data-session-id="'+esc(session.id)+'">⚔ Encounter</button><button type="button" data-campaign-add="quest" data-session-id="'+esc(session.id)+'">⚑ Quest or goal</button><button type="button" data-campaign-add="location" data-session-id="'+esc(session.id)+'">⌖ Location</button><button type="button" data-campaign-add="npc" data-session-id="'+esc(session.id)+'">♙ NPC</button><button type="button" data-campaign-add="magicItem" data-session-id="'+esc(session.id)+'">✧ Magical item</button><button type="button" data-campaign-add="loot" data-session-id="'+esc(session.id)+'">◈ Loot</button><button type="button" data-campaign-add="note" data-session-id="'+esc(session.id)+'">✎ Note</button><button type="button" data-campaign-add="weather" data-session-id="'+esc(session.id)+'">☁ Weather</button></div></div></div><div class="campaign-event-list">'+(events||'<div class="campaign-empty">No entries yet. Add an encounter, shop, NPC interaction or note as the session unfolds.</div>')+'</div></article>';
 }).join(''):'<div class="campaign-empty">No sessions yet. Create your first session to start the campaign journal. Choose your campaign start date above to set the in-game calendar.</div>';
}
function campaignComposerMarkup(kind,sessionId,preset={}){
 const session=campaignState.sessions.find(x=>x.id===sessionId);if(!session)return '';
 const monstersHere=campaignMonsterSnapshot(),savedShopOptions=savedShops.filter(isVisibleInActiveCampaign).map(shop=>'<option value="'+esc(shop.id)+'">'+esc(shop.title||'Saved shop')+'</option>').join(''),savedNpcOptions=npcState.saved.filter(isVisibleInActiveCampaign).map(npc=>'<option value="'+esc(npc.id)+'">'+esc(npc.name)+'</option>').join('');
 const heading=campaignKindLabel(kind),monsterText=monstersHere.length?monstersHere.join('\n'):'No monsters currently selected in the Monsters section.';
 let fields='';
 if(kind==='encounter')fields='<div class="campaign-field"><label>Monsters currently open</label><textarea id="campaignEncounterMonsters">'+esc(monsterText)+'</textarea></div><div class="campaign-field"><label>Encounter outcome / notes</label><textarea id="campaignComposerSummary" placeholder="What happened? Who escaped? Any important consequences?"></textarea></div>';
 else if(kind==='location'||kind==='shop'){const savedLocationOptions=savedShops.filter(isVisibleInActiveCampaign).map(place=>'<option value="'+esc(place.id)+'">['+esc(place.locationType==='poi'?(place.poiType||'Point of interest'):place.locationType==='tavern'?(place.kind||'Tavern & inn'):'Shop')+'] '+esc(place.title)+'</option>').join('');fields='<div class="campaign-field"><label>Choose a saved location</label><select id="campaignLinkedLocation"><option value="">Enter a location name instead…</option>'+savedLocationOptions+'</select></div><div class="campaign-field"><label>Location name (if not saved)</label><input id="campaignManualName" placeholder="e.g. The Copper Kettle"></div><div class="campaign-field"><label>What happened here?</label><textarea id="campaignComposerSummary" placeholder="What did the party do, discover, buy or learn here?"></textarea></div>';}
 else if(kind==='npc')fields='<div class="campaign-field"><label>Choose a saved NPC</label><select id="campaignLinkedNpc"><option value="">Enter an NPC name instead…</option>'+savedNpcOptions+'</select></div><div class="campaign-field"><label>NPC name (if not saved)</label><input id="campaignManualName" placeholder="Who did the party meet?"></div><div class="campaign-field"><label>Interaction notes</label><textarea id="campaignComposerSummary" placeholder="What did they say? What changed? What does the party know?"></textarea></div>';
 else if(kind==='magicItem')fields='<div class="campaign-field"><label>Magical item</label><input id="campaignManualName" maxlength="120" placeholder="Item name" value="'+esc(preset.title||'')+'"></div><div class="campaign-field"><label>Item details (optional)</label><textarea id="campaignComposerDetails" placeholder="Rarity, properties, who received it…">'+esc(preset.details||'')+'</textarea></div><div class="campaign-field"><label>Note</label><textarea id="campaignComposerSummary" placeholder="Who found it? Who has it now? Any story behind it?"></textarea></div>';
 else if(kind==='loot')fields='<div class="campaign-field"><label>Treasure / loot</label><input id="campaignManualName" maxlength="160" value="'+esc(preset.title||'Treasure recovered')+'"></div><div class="campaign-field"><label>Generated treasure</label><textarea id="campaignComposerDetails" rows="5">'+esc(preset.details||'')+'</textarea></div><div class="campaign-field"><label>Campaign note</label><textarea id="campaignComposerSummary" placeholder="Who found it? How was it divided? Where is it stored?"></textarea></div>';
 else if(kind==='weather')fields='<div class="campaign-field"><label>Weather condition</label><select id="campaignWeatherCondition"><optgroup label="Standard weather"><option>Clear</option><option>Partly cloudy</option><option>Overcast</option><option>Showers</option><option>Foggy</option><option>Rain</option><option>Windy</option><option>Storm</option></optgroup><optgroup label="Extreme weather"><option>Dust storm</option><option>Blizzard</option><option>Tornado</option><option>Flood</option><option>Hurricane</option><option>Heat wave</option><option>Blinding fog</option><option>Wildfire</option><option>Earthquake</option><option>Hailstorm</option><option>Thunder storm</option><option>Eruption</option></optgroup></select></div><div class="campaign-field"><label>Weather notes (optional)</label><textarea id="campaignWeatherNotes" placeholder="Describe the conditions, impact on travel, visibility, atmosphere…"></textarea></div>';
 else if(kind==='quest')fields='<div class="campaign-field"><label>Link to an existing quest (optional)</label><select id="campaignExistingQuest"><option value="">Create a new quest</option>'+((campaignState.quests||[]).map(q=>'<option value="'+esc(q.id)+'">'+esc(q.title||'Untitled quest')+'</option>').join(''))+'</select><small class="campaign-field-hint">Choose an existing quest to reference the same campaign objective, or leave this blank to create a new one.</small></div><div class="campaign-field"><label>Quest or goal</label><input id="campaignManualName" maxlength="160" placeholder="e.g. Find the missing heir" autofocus></div><div class="campaign-field"><label>What needs to be done?</label><textarea id="campaignComposerSummary" placeholder="Describe the objective, clues, or steps the party needs to complete…"></textarea></div><div class="campaign-field"><label>Additional notes (optional)</label><textarea id="campaignComposerDetails" placeholder="Who gave the quest? Rewards, leads, or useful details…"></textarea></div>';
 else fields='<div class="campaign-field"><label>Note</label><textarea id="campaignComposerSummary" placeholder="A discovery, clue, decision, event or reminder…"></textarea></div>';
 fields+='<div class="campaign-field"><label>Hours passed during this event (optional)</label><input id="campaignComposerHours" type="number" min="0" max="720" step="0.25" value="0"></div>';
 return '<h3>＋ '+heading+'</h3><div class="campaign-composer-grid">'+fields+'</div><div class="campaign-composer-actions"><button type="button" class="campaign-primary" data-campaign-save-event="'+kind+'" data-session-id="'+esc(sessionId)+'">Add to session</button><button type="button" data-campaign-cancel-composer>Cancel</button></div>';
}
function placeCampaignComposer(sessionId){const composer=document.getElementById('campaignComposer'),slot=document.getElementById('campaignComposerSlot-'+CSS.escape(sessionId));if(slot)slot.appendChild(composer);return composer;}
function resetCampaignComposer(){const composer=document.getElementById('campaignComposer'),board=document.querySelector('.campaign-quest-board');if(board)board.parentNode.insertBefore(composer,board);composer.hidden=true;composer.innerHTML='';composer.removeAttribute('data-time-session-id');}
function openCampaignComposer(kind,sessionId,preset={}){
 const composer=placeCampaignComposer(sessionId);composer.innerHTML=campaignComposerMarkup(kind,sessionId,preset);composer.hidden=false;composer.dataset.kind=kind;composer.dataset.sessionId=sessionId;composer.scrollIntoView({behavior:'smooth',block:'nearest'});
}
function addCampaignEvent(kind,sessionId,data={}){
 const session=campaignState.sessions.find(x=>x.id===sessionId);if(!session)return;
 const minutes=Math.max(0,Math.round(Number(data.hours||0)*60)),atMinute=campaignState.clockMinute;
 session.events=session.events||[];
 const event={id:campaignId(),kind,title:data.title||campaignKindLabel(kind),summary:data.summary||'',details:data.details||'',linkedId:data.linkedId||null,linkedType:data.linkedType||null,linkedQuestId:data.linkedQuestId||null,atMinute,advanceMinutes:minutes};session.events.unshift(event);
 if(kind==='quest'){if(event.linkedQuestId){const quest=(campaignState.quests||[]).find(q=>q.id===event.linkedQuestId);if(quest){event.title=quest.title;event.summary=quest.objective;event.details=quest.notes;event.status=quest.status||'active';}}else{const quest=addCampaignQuest(event.title,event.summary,event.details,session.id,event.id);event.linkedQuestId=quest.id;}}
 campaignState.clockMinute+=minutes;saveCampaign();resetCampaignComposer();renderCampaign();
}
function createCampaignSession(){
 const calendar=campaignState.calendarStart;if(!calendar||!Number.isInteger(Number(calendar.month))||!Number.isInteger(Number(calendar.day))||Number(calendar.day)<1){alert('Choose the campaign start year, month and day from the D&D calendar before creating a session.');return;}
 const createdAt=new Date(),session={id:campaignId(),number:campaignState.sessions.length+1,title:'Session '+(campaignState.sessions.length+1),startMinute:campaignState.clockMinute,weather:'',dreams:'',nextTime:'',events:[],createdAt:createdAt.toISOString(),createdLabel:createdAt.toLocaleDateString()};
 campaignState.sessions.unshift(session);saveCampaign();renderCampaign();
 const card=document.querySelector('[data-campaign-session="'+CSS.escape(session.id)+'"]');if(card)card.scrollIntoView({behavior:'smooth',block:'start'});
}
function campaignAdvanceTime(hours,note,kind='time',sessionId=null){
 const minutes=Math.max(0,Math.round(Number(hours||0)*60));if(!minutes)return;
 const session=campaignState.sessions.find(x=>x.id===sessionId)||campaignCurrentSession();if(!session){alert('Create a session before advancing campaign time.');return;}
 addCampaignEvent(kind,session.id,{title:kind==='rest'?'Long rest':'Time passes',summary:note||((minutes/60)+' hours pass'),details:note||'',hours:minutes/60});
}
document.getElementById('campaignEditDetails').addEventListener('click',()=>{const editor=document.getElementById('campaignDetailsEditor'),button=document.getElementById('campaignEditDetails'),opening=editor.hidden;editor.hidden=!opening;button.setAttribute('aria-expanded',String(opening));button.textContent=opening?'✓ Done':'✎ Edit';if(opening)document.getElementById('campaignName').focus();});
document.getElementById('campaignName').addEventListener('input',event=>{campaignState.name=event.target.value;saveCampaign();renderCampaignTabs();refreshHomeBadges();});
document.getElementById('campaignTabs').addEventListener('click',event=>{const tab=event.target.closest('[data-campaign-switch]');if(tab)switchCampaign(tab.dataset.campaignSwitch);if(event.target.closest('#createCampaign'))createCampaign();});
document.getElementById('deleteCampaign').addEventListener('click',deleteCampaign);
document.getElementById('addCampaignQuest').addEventListener('click',()=>{const form=document.getElementById('campaignQuestComposer');form.hidden=!form.hidden;if(!form.hidden){form.scrollIntoView({behavior:'smooth',block:'nearest'});document.getElementById('campaignNewQuestTitle').focus();}});
document.getElementById('cancelCampaignQuest').addEventListener('click',()=>{document.getElementById('campaignQuestComposer').hidden=true;});
document.getElementById('saveCampaignQuest').addEventListener('click',()=>{const title=document.getElementById('campaignNewQuestTitle').value.trim();if(!title){alert('Give the quest a title first.');document.getElementById('campaignNewQuestTitle').focus();return;}addCampaignQuest(title,document.getElementById('campaignNewQuestObjective').value,document.getElementById('campaignNewQuestNotes').value,null,null,document.getElementById('campaignNewQuestReward').value);document.getElementById('campaignNewQuestTitle').value='';document.getElementById('campaignNewQuestObjective').value='';document.getElementById('campaignNewQuestReward').value='';document.getElementById('campaignNewQuestNotes').value='';document.getElementById('campaignQuestComposer').hidden=true;});
document.getElementById('campaignQuestList').addEventListener('click',event=>{const remove=event.target.closest('[data-campaign-quest-remove]');if(!remove)return;const quest=campaignState.quests.find(q=>q.id===remove.dataset.campaignQuestRemove);if(!quest||!confirm('Remove “'+(quest.title||'this quest')+'” from the quest board and its original session entry?'))return;campaignState.sessions.forEach(session=>{session.events=(session.events||[]).filter(entry=>entry.linkedQuestId!==quest.id&&entry.id!==quest.sourceEventId);});campaignState.quests=campaignState.quests.filter(q=>q.id!==quest.id);saveCampaign();renderCampaign();});
document.getElementById('campaignQuestList').addEventListener('input',event=>{const field=event.target.dataset.campaignQuestField;if(!field||field==='status')return;const quest=campaignState.quests.find(q=>q.id===event.target.dataset.questId);if(!quest)return;quest[field]=event.target.value;campaignState.sessions.forEach(session=>(session.events||[]).forEach(entry=>{if(entry.linkedQuestId===quest.id||entry.id===quest.sourceEventId){if(field==='title')entry.title=quest.title;if(field==='objective')entry.summary=quest.objective;if(field==='reward')entry.reward=quest.reward;if(field==='notes')entry.details=quest.notes;}}));saveCampaign();});
document.getElementById('campaignQuestList').addEventListener('change',event=>{const field=event.target.dataset.campaignQuestField;if(field!=='status')return;const quest=campaignState.quests.find(q=>q.id===event.target.dataset.questId);if(!quest)return;quest.status=event.target.value;campaignState.sessions.forEach(session=>(session.events||[]).forEach(entry=>{if(entry.linkedQuestId===quest.id||entry.id===quest.sourceEventId)entry.status=quest.status;}));saveCampaign();renderCampaignQuests();});
const campaignMonthNames=['Hammer','Midwinter','Alturiak','Ches','Tarsakh','Greengrass','Mirtul','Kythorn','Flamerule','Midsummer','Shieldmeet','Eleasis','Eleint','Highharvestide','Marpenoth','Uktar','Feast of the Moon','Nightal'];
document.getElementById('campaignYear').addEventListener('change',()=>{campaignState.calendarStart.year=Math.max(1,Number(document.getElementById('campaignYear').value)||1492);saveCampaign();renderCampaign();});
document.getElementById('campaignMonth').addEventListener('change',e=>{campaignState.calendarStart.month=campaignMonthNames.indexOf(e.target.value);campaignState.calendarStart.day=null;saveCampaign();renderCampaign();});
document.getElementById('campaignDay').addEventListener('change',e=>{campaignState.calendarStart.day=e.target.value?Math.max(1,Math.min(30,Number(e.target.value))):null;saveCampaign();renderCampaign();});
document.getElementById('newCampaignSession').addEventListener('click',createCampaignSession);
document.getElementById('campaignComposer').addEventListener('click',event=>{
 if(event.target.closest('[data-campaign-cancel-composer]')){resetCampaignComposer();return;}
 const hoursPreset=event.target.closest('[data-campaign-hours-preset]');if(hoursPreset){const hoursInput=document.getElementById('campaignTimeHours');if(hoursInput){hoursInput.value=hoursPreset.dataset.campaignHoursPreset;hoursInput.focus();}return;}
 const timeSave=event.target.closest('#campaignSaveTime');if(timeSave){const hours=Number(document.getElementById('campaignTimeHours').value)||0,note=document.getElementById('campaignTimeNote').value.trim();if(hours<=0){alert('Enter a number of hours greater than zero.');return;}campaignAdvanceTime(hours,note,'time',document.getElementById('campaignComposer').dataset.timeSessionId);return;}
 const restSave=event.target.closest('#campaignSaveRest');if(restSave){const mode=document.getElementById('campaignRestFinish').value,sessionId=document.getElementById('campaignComposer').dataset.timeSessionId;let hours=Number(document.getElementById('campaignRestHours').value)||8;if(mode!=='duration'){const target=Number(mode),now=((campaignState.clockMinute%1440)+1440)%1440,delta=(target-now+1440)%1440;hours=(delta||1440)/60;if(hours<6){alert('That wake-up time is less than 6 hours away. Choose a later wake-up time, or use the duration option.');return;}}campaignAdvanceTime(hours,'The party takes a long rest.','rest',sessionId);return;}
 const save=event.target.closest('[data-campaign-save-event]');if(!save)return;
 const kind=save.dataset.campaignSaveEvent,sessionId=save.dataset.sessionId;let title=campaignKindLabel(kind),summary='',details='',hours=Number(document.getElementById('campaignComposerHours')?.value)||0,linkedId=null,linkedType=null;
 if(kind==='encounter'){const list=document.getElementById('campaignEncounterMonsters').value.trim();summary=document.getElementById('campaignComposerSummary').value.trim();details=list;title=list.split('\n').filter(Boolean).join(', ')||'Monster encounter';}
 else if(kind==='location'||kind==='shop'){const id=document.getElementById('campaignLinkedLocation')?.value||'',place=savedShops.find(x=>x.id===id),manual=document.getElementById('campaignManualName').value.trim();title=place?.title||manual||'Unnamed location';linkedId=place?.id||null;linkedType=place?.locationType||null;summary=document.getElementById('campaignComposerSummary').value.trim();details=place?('Type: '+(place.locationType==='poi'?(place.poiType||'Point of interest'):place.locationType==='tavern'?(place.kind||'Tavern & inn'):'Shop')+'\n'+(place.summary||'')+(place.notes?'\nCampaign notes: '+place.notes:'')):'';}
 else if(kind==='npc'){const id=document.getElementById('campaignLinkedNpc').value,npc=npcState.saved.find(x=>x.id===id),manual=document.getElementById('campaignManualName').value.trim();title=npc?.name||manual||'Unnamed NPC';linkedId=npc?.id||null;linkedType=npc?'npc':null;summary=document.getElementById('campaignComposerSummary').value.trim();details=npc?[(npc.race||''),(npc.occupation||''),(npc.background||''),(npc.secret?'Secret: '+npc.secret:'')].filter(Boolean).join('\n'):'';}
 else if(kind==='magicItem'){title=document.getElementById('campaignManualName').value.trim()||'Unnamed magical item';summary=document.getElementById('campaignComposerSummary').value.trim();details=document.getElementById('campaignComposerDetails').value.trim();}
 else if(kind==='loot'){title=document.getElementById('campaignManualName').value.trim()||'Treasure recovered';summary=document.getElementById('campaignComposerSummary').value.trim();details=document.getElementById('campaignComposerDetails').value.trim();}
 else if(kind==='weather'){const condition=document.getElementById('campaignWeatherCondition').value,option=document.getElementById('campaignWeatherCondition').selectedOptions[0],category=option?.parentElement?.label||'Standard weather';title=condition;summary=category;details=document.getElementById('campaignWeatherNotes').value.trim();}
 else if(kind==='quest'){const existingQuestId=document.getElementById('campaignExistingQuest')?.value||'',existingQuest=(campaignState.quests||[]).find(q=>q.id===existingQuestId);if(existingQuest){title=existingQuest.title;summary=existingQuest.objective;details=existingQuest.notes;linkedId=existingQuest.id;linkedType='campaignQuest';}else{title=document.getElementById('campaignManualName').value.trim()||'Untitled quest or goal';summary=document.getElementById('campaignComposerSummary').value.trim();details=document.getElementById('campaignComposerDetails').value.trim();}}
 else{summary=document.getElementById('campaignComposerSummary').value.trim();title='Campaign note';}
 addCampaignEvent(kind,sessionId,{title,summary,details,hours,linkedId,linkedType,linkedQuestId:kind==='quest'&&linkedType==='campaignQuest'?linkedId:null});const c=document.getElementById('campaignComposer');c.hidden=true;c.innerHTML='';
});

document.getElementById('campaignSessions').addEventListener('input',event=>{
 const sessionId=event.target.dataset.sessionId,session=campaignState.sessions.find(x=>x.id===sessionId);if(!session)return;
 const field=event.target.dataset.campaignSessionField;if(field){session[field]=event.target.value;saveCampaign();return;}
 const eventField=event.target.dataset.campaignEventField;if(eventField){const entry=(session.events||[]).find(x=>x.id===event.target.dataset.eventId);if(entry){entry[eventField]=event.target.value;if(entry.kind==='quest'){const quest=campaignState.quests.find(q=>q.id===entry.linkedQuestId||q.sourceEventId===entry.id);if(quest){if(eventField==='title')quest.title=entry.title;if(eventField==='summary')quest.objective=entry.summary;if(eventField==='details')quest.notes=entry.details;if(eventField==='status')quest.status=entry.status;}}saveCampaign();if(entry.kind==='quest')renderCampaignQuests();}}
});
document.getElementById('campaignSessions').addEventListener('change',event=>{const field=event.target.dataset.campaignEventField;if(field!=='status')return;const session=campaignState.sessions.find(x=>x.id===event.target.dataset.sessionId);const entry=session?.events?.find(x=>x.id===event.target.dataset.eventId);if(!entry)return;const quest=campaignState.quests.find(q=>q.id===entry.linkedQuestId||q.sourceEventId===entry.id);if(quest){quest.status=event.target.value;saveCampaign();renderCampaignQuests();}});
document.getElementById('campaignSessions').addEventListener('click',event=>{
 const addToggle=event.target.closest('[data-campaign-add-toggle]');if(addToggle){const menu=addToggle.nextElementSibling,opening=menu.hidden;document.querySelectorAll('.campaign-add-entry-menu').forEach(item=>item.hidden=true);document.querySelectorAll('[data-campaign-add-toggle]').forEach(item=>item.setAttribute('aria-expanded','false'));menu.hidden=!opening;addToggle.setAttribute('aria-expanded',String(opening));return;}
 const timeButton=event.target.closest('[data-campaign-session-time]');if(timeButton){const sessionId=timeButton.dataset.sessionId,kind=timeButton.dataset.campaignSessionTime,composer=placeCampaignComposer(sessionId);composer.dataset.timeSessionId=sessionId;if(kind==='rest'){composer.innerHTML='<h3>☾ Long rest</h3><div class="campaign-composer-grid"><div class="campaign-field"><label for="campaignRestHours">Rest duration</label><select id="campaignRestHours"><option value="6">6 hours</option><option value="7">7 hours</option><option value="8" selected>8 hours</option></select></div><div class="campaign-field"><label for="campaignRestFinish">Wake-up time (optional)</label><select id="campaignRestFinish"><option value="duration">Use selected rest duration</option><option value="480">Dawn · 08:00</option><option value="720">Midday · 12:00</option><option value="1080">Evening · 18:00</option><option value="0">Midnight · 00:00</option></select><small class="campaign-field-hint">Wake-up times must be at least 6 hours away. If you choose a later time, the clock advances to that time, even if the party rests longer than 8 hours.</small></div></div><div class="campaign-composer-actions"><button type="button" class="campaign-primary" id="campaignSaveRest">Finish long rest</button><button type="button" data-campaign-cancel-composer>Cancel</button></div>';}else{composer.innerHTML='<h3>＋ Time passed</h3><div class="campaign-time-presets" aria-label="Quick time options"><button type="button" data-campaign-hours-preset="1">＋1 hour</button><button type="button" data-campaign-hours-preset="4">＋4 hours</button><button type="button" data-campaign-hours-preset="8">＋8 hours</button><button type="button" data-campaign-hours-preset="12">＋12 hours</button></div><div class="campaign-composer-grid campaign-time-grid"><div class="campaign-field"><label for="campaignTimeHours">Hours passed</label><input id="campaignTimeHours" type="number" min="0.25" max="720" step="0.25" value="1"></div><div class="campaign-field"><label for="campaignTimeNote">What happened during this time? (optional)</label><input id="campaignTimeNote" placeholder="Travel, research, waiting, crafting…"></div></div><div class="campaign-composer-actions"><button type="button" class="campaign-primary" id="campaignSaveTime">Advance clock</button><button type="button" data-campaign-cancel-composer>Cancel</button></div>';}composer.hidden=false;composer.scrollIntoView({behavior:'smooth',block:'nearest'});return;}
 const linked=event.target.closest('[data-campaign-open-linked]');if(linked){if(linked.dataset.campaignOpenLinked==='npc')openSavedNpcById(linked.dataset.linkedId);else if(linked.dataset.campaignOpenLinked==='location')openSavedLocationById(linked.dataset.linkedId);return;}
 const add=event.target.closest('[data-campaign-add]');if(add){const menu=add.closest('.campaign-add-entry-menu'),trigger=menu?.previousElementSibling;if(menu)menu.hidden=true;if(trigger)trigger.setAttribute('aria-expanded','false');openCampaignComposer(add.dataset.campaignAdd,add.dataset.sessionId);return;}
 const delEvent=event.target.closest('[data-campaign-delete-event]');if(delEvent){const session=campaignState.sessions.find(x=>x.id===delEvent.dataset.sessionId);if(session){const entry=(session.events||[]).find(x=>x.id===delEvent.dataset.campaignDeleteEvent);if(entry?.kind==='quest'&&entry.linkedQuestId){const quest=campaignState.quests.find(q=>q.id===entry.linkedQuestId);if(quest?.sourceEventId===entry.id)campaignState.quests=campaignState.quests.filter(q=>q.id!==quest.id);}session.events=session.events.filter(x=>x.id!==delEvent.dataset.campaignDeleteEvent);saveCampaign();renderCampaign();}return;}
 const delSession=event.target.closest('[data-campaign-delete-session]');if(delSession&&confirm('Delete this session and all its entries?')){const removedId=delSession.dataset.campaignDeleteSession;campaignState.quests=(campaignState.quests||[]).filter(q=>q.sourceSessionId!==removedId);campaignState.sessions=campaignState.sessions.filter(x=>x.id!==removedId);campaignState.sessions.forEach((x,i)=>x.number=campaignState.sessions.length-i);saveCampaign();renderCampaign();}
});
renderCampaign();

/* Portable backup and restore for user-created app data */
const APP_BACKUP_VERSION=1;
const APP_BACKUP_NAME='dungeon-masters-toolkit-backup';
const APP_STORAGE_KEYS={
 players:'dm-companion-player-library-v1',
 campaign:'dm-companion-campaign-journal-v1',
 shops:'dm-companion-saved-shops-v1',
 npcs:'dm-companion-npc-library-v1',
 spells:'dm-companion-spell-library-v1',
 items:'dm-companion-magic-item-library-v1',
 recent:'monster-manual-recent-v1',
 encounters:SAVED_ENCOUNTERS_KEY
};
function readBackupData(){
 const read=(key,fallback)=>{try{const value=localStorage.getItem(key);return value===null?fallback:JSON.parse(value);}catch{return fallback;}};
 return {
  players:read(APP_STORAGE_KEYS.players,{players:[],activeId:null}),
  campaign:read(APP_STORAGE_KEYS.campaign,{campaigns:[],activeCampaignId:null}),
  shops:read(APP_STORAGE_KEYS.shops,[]),
  npcs:read(APP_STORAGE_KEYS.npcs,{saved:[]}),
  spells:read(APP_STORAGE_KEYS.spells,{favourites:[],groups:[]}),
  items:read(APP_STORAGE_KEYS.items,{favourites:[]}),
  recent:read(APP_STORAGE_KEYS.recent,[]),
  encounters:read(APP_STORAGE_KEYS.encounters,[])
 };
}
function exportAppData(){
 const backup={app:APP_BACKUP_NAME,version:APP_BACKUP_VERSION,exportedAt:new Date().toISOString(),data:readBackupData()};
 const blob=new Blob([JSON.stringify(backup,null,2)],{type:'application/json'});
 const url=URL.createObjectURL(blob),link=document.createElement('a');
 link.href=url;link.download='dungeon-masters-toolkit-backup-'+new Date().toISOString().slice(0,10)+'.json';
 document.body.appendChild(link);link.click();link.remove();URL.revokeObjectURL(url);
 document.getElementById('dataToolsStatus').textContent='Backup created. Keep the JSON file somewhere safe so you can restore it later.';
}
function validateAppBackup(backup){
 if(!backup||backup.app!==APP_BACKUP_NAME||backup.version!==APP_BACKUP_VERSION||!backup.data||typeof backup.data!=='object')throw new Error('This file is not a recognised Dungeon Master’s Toolkit backup, or its version is not supported.');
 const d=backup.data;
 if(!Array.isArray(d.shops)||!d.npcs||!Array.isArray(d.npcs.saved)||!d.spells||!Array.isArray(d.spells.favourites)||!Array.isArray(d.spells.groups)||!d.items||!Array.isArray(d.items.favourites)||!Array.isArray(d.recent))throw new Error('The backup is missing required data or contains an invalid structure.');
 if(d.campaign!==undefined&&(!d.campaign||typeof d.campaign!=='object'||(Array.isArray(d.campaign.campaigns)?(!d.campaign.campaigns.every(c=>c&&typeof c==='object'&&Array.isArray(c.sessions)&&Number.isFinite(c.clockMinute))||d.campaign.campaigns.length>200):(!Array.isArray(d.campaign.sessions)||!Number.isFinite(d.campaign.clockMinute)||d.campaign.sessions.length>2000))))throw new Error('The campaign journal in this backup is invalid.');
 if(d.shops.length>5000||d.npcs.saved.length>5000||d.spells.favourites.length>5000||d.spells.groups.length>5000||d.items.favourites.length>5000||d.recent.length>100)throw new Error('The backup contains an unexpectedly large amount of data.');
 if(!d.shops.every(x=>x&&typeof x==='object')||!d.npcs.saved.every(x=>x&&typeof x==='object'&&typeof x.id==='string')||!d.spells.groups.every(x=>x&&typeof x==='object'))throw new Error('Some saved records in this backup are invalid.');
 if(d.encounters!==undefined&&(!Array.isArray(d.encounters)||d.encounters.length>2000||!d.encounters.every(x=>x&&typeof x.id==='string'&&typeof x.name==='string'&&Array.isArray(x.monsters))))throw new Error('The saved encounters in this backup are invalid.');
 if(!d.spells.favourites.every(x=>typeof x==='string')||!d.items.favourites.every(x=>typeof x==='string')||!d.recent.every(x=>Number.isInteger(x)&&x>=0&&x<monsters.length))throw new Error('The backup contains invalid favourites or recent monster entries.');
 return d;
}
function restoreAppData(file){
 if(!file)return;
 if(file.size>15*1024*1024){alert('This backup is larger than 15 MB and cannot be imported.');return;}
 const reader=new FileReader();
 reader.onload=()=>{
  try{
   const backup=JSON.parse(String(reader.result)),data=validateAppBackup(backup);
   if(!confirm('Import this backup and replace the saved campaigns, NPCs, shops, spell collections, magical item favourites and recent monsters on this device? Export your current data first if you want to keep it.'))return;
   const values={
    [APP_STORAGE_KEYS.campaign]:JSON.stringify(data.campaign||{campaigns:[],activeCampaignId:null}),
    [APP_STORAGE_KEYS.shops]:JSON.stringify(data.shops),
    [APP_STORAGE_KEYS.npcs]:JSON.stringify({saved:data.npcs.saved}),
    [APP_STORAGE_KEYS.spells]:JSON.stringify({favourites:data.spells.favourites,groups:data.spells.groups}),
    [APP_STORAGE_KEYS.players]:JSON.stringify(data.players||{players:[],activeId:null}),
    [APP_STORAGE_KEYS.items]:JSON.stringify({favourites:data.items.favourites}),
    [APP_STORAGE_KEYS.recent]:JSON.stringify(data.recent),
    [APP_STORAGE_KEYS.encounters]:JSON.stringify(data.encounters||[])
   };
   const previous={};Object.values(APP_STORAGE_KEYS).forEach(key=>previous[key]=localStorage.getItem(key));
   try{Object.entries(values).forEach(([key,value])=>localStorage.setItem(key,value));}
   catch(error){Object.entries(previous).forEach(([key,value])=>{if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,value);});throw error;}
   document.getElementById('dataToolsStatus').textContent='Backup imported. Reloading the toolkit with your restored data…';
   location.reload();
  }catch(error){alert('Unable to import this backup: '+(error.message||'The file could not be read.'));}
  finally{document.getElementById('importAppDataFile').value='';}
 };
 reader.onerror=()=>{alert('Unable to read that file. Please try again.');document.getElementById('importAppDataFile').value='';};
 reader.readAsText(file);
}
document.getElementById('dataToolsToggle').addEventListener('click',()=>{
 const toggle=document.getElementById('dataToolsToggle');
 const panel=document.getElementById('dataToolsPanel');
 const expanded=toggle.getAttribute('aria-expanded')==='true';
 toggle.setAttribute('aria-expanded',String(!expanded));
 panel.hidden=expanded;
 toggle.querySelector('.data-tools-toggle-hint').innerHTML=expanded?'Backup and restore <span aria-hidden="true">＋</span>':'Backup and restore <span aria-hidden="true">−</span>';
});
document.getElementById('exportAppData').addEventListener('click',exportAppData);
document.getElementById('importAppData').addEventListener('click',()=>document.getElementById('importAppDataFile').click());
document.getElementById('importAppDataFile').addEventListener('change',event=>restoreAppData(event.target.files&&event.target.files[0]));

populateFilters();
renderMonsterResults();
populateSpellFilters();
renderSpellCollections();
renderSpellList();

setSelectionVisible(true);
refreshHomeBadges();
showAppScreen('homeScreen');
