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
const stored=DMStorage.read(shopStoreKey,[]);savedShops=Array.isArray(stored)?stored:[];
let latestGeneratedShop=null;
function persistSavedShops(){if(!DMStorage.write(shopStoreKey,savedShops)){alert('Unable to save locations in this browser. Check available storage.');return false;}renderSavedShops();return true;}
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
window.openShopScreen=openShopScreen;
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
document.getElementById('shopSavedList').addEventListener('change',e=>{const q=e.target.closest('[data-campaign-visibility]');if(!q)return;const shop=savedShops.find(x=>x.id===q.id.replace(/^shopScope-/,''));if(shop){shop.campaignId=q.value;if(DMStorage.write(shopStoreKey,savedShops))renderSavedShops();else alert('Unable to save locations in this browser. Check available storage.');}});
document.getElementById('shopSavedList').addEventListener('input',e=>{const id=e.target.dataset.shopNote;if(!id)return;const shop=savedShops.find(x=>x.id===id);if(shop){shop.notes=e.target.value;if(!DMStorage.write(shopStoreKey,savedShops))console.warn('Unable to save location notes in browser storage.');}});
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

