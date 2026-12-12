const itemStoreKey='dm-companion-magic-item-library-v1';
const itemState={collection:'all',expanded:null,favourites:[]};
const itemSavedState=DMStorage.read(itemStoreKey,{});
itemState.favourites=Array.isArray(itemSavedState.favourites)?itemSavedState.favourites:[];
const magicItemRecords=Array.isArray(window.MAGIC_ITEMS)?window.MAGIC_ITEMS:[];
const equipmentItemRecords=Array.isArray(window.PLAYER_MUNDANE_ITEMS)?window.PLAYER_MUNDANE_ITEMS:[];
itemState.favourites=itemState.favourites.filter(name=>equipmentItemRecords.some(item=>item.name===name)||magicItemRecords.some(item=>item.name===name));
function allItemRecords(){
 const magicNames=new Set(magicItemRecords.map(item=>String(item.name||'').trim().toLowerCase()));
 const equipment=equipmentItemRecords.filter(item=>!magicNames.has(String(item.name||'').trim().toLowerCase())).map(item=>({...item,id:'equipment:'+item.name,kind:'equipment',type:item.category,category:item.category,rarity:'',attunement:null,source:"Player's Handbook (2024)"}));
 const magic=magicItemRecords.map(item=>({...item,id:'magic:'+item.name,kind:'magic',category:item.type,type:item.type,cost:'',weight:'',meta:'',magic:true}));
 return [...equipment,...magic];
}
function saveItemState(){if(!DMStorage.write(itemStoreKey,{favourites:itemState.favourites}))console.warn('Unable to save item preferences in browser storage.');}
function populateItemFilters(){
 const raritySelect=document.getElementById('itemRarityFilter');
 raritySelect.innerHTML='<option value="">All rarities</option>'+['Common','Uncommon','Rare','Very Rare','Legendary','Artifact','Varies','Unspecified'].map(v=>'<option value="'+esc(v)+'">'+esc(v)+'</option>').join('');
 updateItemTypeOptions();
}
function updateItemTypeOptions(){
 const select=document.getElementById('itemTypeFilter'),previous=select.value;
 let types=[];
 if(itemState.collection==='equipment')types=[...new Set(equipmentItemRecords.map(x=>x.category))].sort();
 else if(itemState.collection==='magic')types=[...new Set(magicItemRecords.map(x=>x.type))].sort();
 else types=[...new Set([...equipmentItemRecords.map(x=>x.category),...magicItemRecords.map(x=>x.type)])].sort();
 select.innerHTML='<option value="">All categories / types</option>'+types.map(v=>'<option value="'+esc(v)+'">'+esc(v)+'</option>').join('');
 if(types.includes(previous))select.value=previous;
 const rarityWrap=document.getElementById('itemRarityFilterWrap');
 rarityWrap.hidden=itemState.collection==='equipment';
 if(itemState.collection==='equipment')document.getElementById('itemRarityFilter').value='';
}
function openItemScreen(){populateItemFilters();renderMagicItems();showAppScreen('itemsScreen');}
function formatMagicItemDescription(value){
 const escapeHtml=value=>String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
 const inline=value=>escapeHtml(value).replace(/\*\*\*(.+?)\*\*\*/g,'<strong><em>$1</em></strong>').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>');
 return String(value||'').trim().split(/\n\s*\n/).filter(Boolean).map(block=>{
  const lines=block.split('\n').filter(line=>line.trim());
  if(lines[0]?.trim().startsWith('|')){
   const rows=lines.map(line=>line.trim().replace(/^\|/,'').replace(/\|$/,'').split('|').map(cell=>cell.trim())).filter(cells=>!cells.every(cell=>/^:?-{3,}:?$/.test(cell)));
   if(rows.length){const header=rows[0],body=rows.slice(1);return '<div class="magic-item-table-wrap"><table class="magic-item-table"><thead><tr>'+header.map(cell=>'<th>'+inline(cell)+'</th>').join('')+'</tr></thead><tbody>'+body.map(row=>'<tr>'+row.map(cell=>'<td>'+inline(cell)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';}
  }
  if(lines.every(line=>/^\s*[-*]\s+/.test(line)))return '<ul>'+lines.map(line=>'<li>'+inline(line.replace(/^\s*[-*]\s+/,''))+'</li>').join('')+'</ul>';
  return '<p>'+lines.map(inline).join('<br>')+'</p>';
 }).join('');
}
function renderMagicItems(){
 const q=document.getElementById('itemSearch').value.trim().toLowerCase();
 const rarity=document.getElementById('itemRarityFilter').value,type=document.getElementById('itemTypeFilter').value;
 const list=allItemRecords().filter(item=>{
  if(itemState.collection==='equipment'&&item.kind!=='equipment')return false;
  if(itemState.collection==='magic'&&item.kind!=='magic')return false;
  if(itemState.collection==='favourites'&&!itemState.favourites.includes(item.name))return false;
  if(type&&item.type!==type)return false;
  if(rarity&&item.rarity!==rarity)return false;
  if(q&&![item.name,item.category,item.type,item.rarity,item.description,item.cost,item.weight,item.source,item.attunement?'requires attunement':'no attunement'].join(' ').toLowerCase().includes(q))return false;
  return true;
 }).sort((a,b)=>String(a.name||'').localeCompare(String(b.name||''),undefined,{sensitivity:'base',numeric:true}));
 document.getElementById('itemResultCount').textContent=list.length+' '+(list.length===1?'item':'items');
 document.getElementById('itemFavouriteCount').textContent=itemState.favourites.length;
 document.querySelectorAll('[data-item-collection]').forEach(button=>button.classList.toggle('active',button.dataset.itemCollection===itemState.collection));
 if(!list.length){document.getElementById('itemList').innerHTML='<div class="item-empty"><strong>No matching items found</strong><p>Try another search or adjust your filters.</p></div>';return;}
 document.getElementById('itemList').innerHTML=list.map(item=>{
  const fav=itemState.favourites.includes(item.name),expanded=itemState.expanded===item.id;
  const rarityClass=item.rarity?'rarity-'+item.rarity.toLowerCase().replace(/\s+/g,'-'):'';
  const metadata=item.kind==='magic'
   ?'<span class="magic-item-tag '+rarityClass+'">'+esc(item.rarity||'Rarity unspecified')+'</span><span class="magic-item-tag">'+esc(item.type||'Magic item')+'</span>'+(item.attunement===true?'<span class="magic-item-tag">Requires attunement</span>':item.attunement===false?'<span class="magic-item-tag">No attunement</span>':'')
   :'<span class="magic-item-tag item-kind-equipment">'+esc(item.category)+'</span>'+(item.cost?'<span class="magic-item-tag">Cost '+esc(item.cost)+'</span>':'')+(item.weight&&item.weight!=='—'?'<span class="magic-item-tag">Weight '+esc(item.weight)+'</span>':'');
  const detail=item.kind==='magic'
   ?'<p class="magic-item-source">Source: '+esc(item.source||'Unspecified')+'</p><div class="magic-item-description-text">'+formatMagicItemDescription(item.description||'No description is available for this item.')+'</div>'
   :'<div class="magic-item-equipment-details">'+(item.description?'<p>'+esc(item.description)+'</p>':'<p>No additional equipment notes are available.</p>')+'<p class="magic-item-source">Source: '+esc(item.source||"Player's Handbook (2024)")+'</p></div>';
  return '<div class="magic-item-shell '+(expanded?'expanded':'')+'"><details class="magic-item '+(item.kind==='equipment'?'equipment-item':'magic-item-record')+'" data-item-id="'+esc(item.id)+'" '+(expanded?'open':'')+'><summary class="magic-item-main dm-expand-trigger"><span class="magic-item-name">'+esc(item.name)+'</span><span class="magic-item-meta">'+metadata+'</span></summary><div class="magic-item-description">'+detail+'</div></details><button type="button" class="magic-item-favourite dm-favourite-button '+(fav?'active':'')+'" data-item-favourite="'+esc(item.name)+'" aria-label="'+(fav?'Remove from':'Add to')+' favourites" title="'+(fav?'Remove from favourites':'Add to favourites')+'" aria-pressed="'+fav+'">'+(fav?'★':'☆')+'</button></div>';
 }).join('');
}
document.getElementById('itemSearch').addEventListener('input',renderMagicItems);
['itemRarityFilter','itemTypeFilter'].forEach(id=>document.getElementById(id).addEventListener('change',renderMagicItems));
document.getElementById('itemFiltersToggle').addEventListener('click',()=>{
 const controls=document.getElementById('itemControls'),expanded=controls.hidden;controls.hidden=!expanded;
 document.getElementById('itemFiltersToggle').setAttribute('aria-expanded',String(expanded));
 document.getElementById('itemFiltersToggle').setAttribute('aria-label',expanded?'Hide filters':'Show filters');
});
document.querySelector('.item-collections').addEventListener('click',event=>{
 const button=event.target.closest('[data-item-collection]');if(!button)return;
 itemState.collection=button.dataset.itemCollection;itemState.expanded=null;updateItemTypeOptions();renderMagicItems();
});
document.getElementById('randomMagicItem').addEventListener('click',()=>{
 const q=document.getElementById('itemSearch').value.trim().toLowerCase(),rarity=document.getElementById('itemRarityFilter').value,type=document.getElementById('itemTypeFilter').value;
 const pool=allItemRecords().filter(item=>(!rarity||(item.kind==='magic'&&item.rarity===rarity))&&(!type||item.type===type)&&(!q||[item.name,item.category,item.type,item.rarity,item.description,item.cost,item.weight,item.source,item.attunement?'requires attunement':'no attunement'].join(' ').toLowerCase().includes(q)));
 if(!pool.length){document.getElementById('itemList').innerHTML='<div class="item-empty"><strong>No items match your current filters</strong><p>Clear a filter or search to widen the random selection.</p></div>';return;}
 const bias=Number(document.getElementById('itemRandomBias')?.value)||0;
 const base={Common:50,Uncommon:30,Rare:15,'Very Rare':4,Legendary:1,Artifact:.2,Varies:8};
 const tier={Common:0,Uncommon:1,Rare:2,'Very Rare':3,Legendary:4,Artifact:5,Varies:2};
 const weights=pool.map(item=>item.kind==='magic'?(base[item.rarity]??8)*Math.pow(1+bias*.85,tier[item.rarity]??2):50);
 let roll=Math.random()*weights.reduce((a,b)=>a+b,0),chosen=pool[0];for(let i=0;i<pool.length;i++){roll-=weights[i];if(roll<=0){chosen=pool[i];break;}}
 itemState.collection=chosen.kind==='magic'?'magic':'equipment';itemState.expanded=chosen.id;
 document.getElementById('itemSearch').value='';document.getElementById('itemRarityFilter').value='';document.getElementById('itemTypeFilter').value='';
 updateItemTypeOptions();renderMagicItems();
 const card=document.querySelector('[data-item-id="'+CSS.escape(chosen.id)+'"]');if(card)requestAnimationFrame(()=>card.scrollIntoView({behavior:'smooth',block:'center'}));
});
document.getElementById('itemList').addEventListener('click',event=>{
 const summary=event.target.closest('.magic-item-main');
 if(summary){
  const details=summary.closest('[data-item-id]');
  if(details){
   event.preventDefault();
   itemState.expanded=itemState.expanded===details.dataset.itemId?null:details.dataset.itemId;
   renderMagicItems();
  }
  return;
 }
 const favourite=event.target.closest('[data-item-favourite]');if(!favourite)return;
 event.preventDefault();event.stopPropagation();const name=favourite.dataset.itemFavourite;
 itemState.favourites=itemState.favourites.includes(name)?itemState.favourites.filter(x=>x!==name):[...itemState.favourites,name];
 saveItemState();renderMagicItems();
});
