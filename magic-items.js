const itemStoreKey='dm-companion-magic-item-library-v1';
let itemState={collection:'all',expanded:null,favourites:[]};
const itemSavedState=DMStorage.read(itemStoreKey,{});itemState.favourites=Array.isArray(itemSavedState.favourites)?itemSavedState.favourites:[];
itemState.favourites=itemState.favourites.filter(name=>(window.MAGIC_ITEMS||[]).some(item=>item.name===name));
function saveItemState(){if(!DMStorage.write(itemStoreKey,{favourites:itemState.favourites}))console.warn('Unable to save magical-item preferences in browser storage.');}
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
  return '<div class="magic-item-shell '+(expanded?'expanded':'')+'"><details class="magic-item" data-item-name="'+esc(item.name)+'" '+(expanded?'open':'')+'><summary class="magic-item-main dm-expand-trigger"><span class="magic-item-name">'+esc(item.name)+'</span><span class="magic-item-meta"><span class="magic-item-tag '+rarityClass+'">'+esc(item.rarity)+'</span><span class="magic-item-tag">'+esc(item.type)+'</span><span class="magic-item-tag">'+(item.attunement===true?'Requires attunement':item.attunement===false?'No attunement':'Attunement not specified')+'</span></span></summary><div class="magic-item-description"><p class="magic-item-source">Source: '+esc(item.source||"Unspecified")+'</p><div class="magic-item-description-text">'+formatMagicItemDescription(item.description||'No description is available for this item.')+'</div></div></details><button type="button" class="magic-item-favourite dm-favourite-button '+(fav?'active':'')+'" data-item-favourite="'+esc(item.name)+'" aria-label="'+(fav?'Remove from':'Add to')+' favourites" title="'+(fav?'Remove from favourites':'Add to favourites')+'" aria-pressed="'+fav+'">'+(fav?'★':'☆')+'</button></div>';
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

