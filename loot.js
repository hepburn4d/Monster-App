/* Loot generator */
function lootRoll(sides){return 1+Math.floor(Math.random()*sides);}
function lootPick(list){return list[Math.floor(Math.random()*list.length)];}
function lootCrNumber(value){const v=String(value).replace(/\s/g,'');return v.includes('/')?(()=>{const [a,b]=v.split('/').map(Number);return a/b;})():Number(v)||0;}
function lootTier(cr){return cr<1?0:cr<5?1:cr<11?2:cr<17?3:4;}
function lootDerivedCr(amount,style){
 const amountTier={low:0,standard:1,generous:2}[amount]??1;
 const focusBonus={magicalWeapons:1,scrolls:1,potions:1,magicItems:1,artifacts:2,legend:2}[style]||0;
 const tier=Math.max(0,Math.min(4,amountTier+focusBonus));
 return [0.5,3,8,14,22][tier];
}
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
 const amount=document.getElementById('lootAmount').value,style=document.getElementById('lootStyle').value;
 const cr=lootDerivedCr(amount,style),{coins,finds,magic}=lootBuildCrReward(cr,amount,style);
 const labels={gems:'Gems',magicalWeapons:'Magical weapons',mundaneWeapons:'Mundane weapons',coins:'Coins',scrolls:'Scrolls',mixed:'Variety',potions:'Potions',artifacts:'Artifacts',magicItems:'Magical items',legend:'Item of legend',traps:'Trap'};
 const amountLabel={low:'Modest',standard:'Standard',generous:'Generous'}[amount]||'Standard';
 const title=labels[style]+' treasure',index=(lootGenerated.cr=[]).push({title,details:lootDetailsText(coins,finds,magic)})-1;
 document.getElementById('crLootResults').innerHTML=renderLootCard(title,amountLabel+' · '+labels[style]+' focus',coins,finds,magic,'cr',index);
});

document.getElementById('clearMonsterLoot').addEventListener('click',()=>{lootGenerated.monster=[];document.getElementById('monsterLootResults').innerHTML='';});
document.getElementById('clearCrLoot').addEventListener('click',()=>{lootGenerated.cr=[];document.getElementById('crLootResults').innerHTML='';});
document.getElementById('lootScreen').addEventListener('click',event=>{
 const add=event.target.closest('[data-loot-add]');if(!add||add.disabled||add.dataset.added==='true')return;
 const entry=lootGenerated[add.dataset.lootAdd]?.[Number(add.dataset.lootIndex)];if(!entry)return;
 const session=campaignCurrentSession();if(!session){alert('Create a campaign session first, then you can add treasure to it.');return;}
 add.disabled=true;
 addCampaignEvent('loot',session.id,{title:entry.title||'Treasure recovered',summary:'',details:entry.details||'',hours:0});
 add.dataset.added='true';
 add.textContent='✓ Added to campaign';
 add.setAttribute('aria-label','Loot added to the latest campaign session');
});




/* Dice values roller — private scope avoids classic-script global collisions. */
(function initDiceValuesRoller(){
 const diceTypes=[{key:'d4',sides:4},{key:'d6',sides:6},{key:'d8',sides:8},{key:'d10',sides:10},{key:'d12',sides:12},{key:'d20',sides:20},{key:'d100',sides:100}];
 const quantities=Object.fromEntries(diceTypes.map(die=>[die.key,0]));
 const picker=document.getElementById('dicePicker');
 const rollButton=document.getElementById('rollDice');
 const clearButton=document.getElementById('clearDice');
 const results=document.getElementById('diceResults');
 let rolling=false;
 function updateDicePicker(){
  let total=0;
  diceTypes.forEach(die=>{
   const quantity=quantities[die.key],row=picker.querySelector('[data-dice-row="'+die.key+'"]');
   row.querySelector('.dice-count').textContent=String(quantity);
   row.querySelector('[data-dice-step="-1"]').disabled=quantity===0||rolling;
   row.querySelector('[data-dice-step="1"]').disabled=quantity>=20||rolling;
   total+=quantity;
  });
  rollButton.disabled=total===0||rolling;
  clearButton.disabled=total===0||rolling;
 }
 picker.addEventListener('click',event=>{
  const button=event.target.closest('[data-dice-step]');
  if(!button||rolling)return;
  const key=button.dataset.diceType;
  if(!Object.prototype.hasOwnProperty.call(quantities,key))return;
  quantities[key]=Math.max(0,Math.min(20,quantities[key]+Number(button.dataset.diceStep)));
  updateDicePicker();
 });
 clearButton.addEventListener('click',()=>{
  if(rolling)return;
  diceTypes.forEach(die=>quantities[die.key]=0);
  results.innerHTML='';
  updateDicePicker();
 });
 rollButton.addEventListener('click',()=>{
  if(rolling)return;
  const selected=diceTypes.flatMap(die=>Array.from({length:quantities[die.key]},()=>die));
  if(!selected.length)return;
  const rolls=selected.map(die=>({die,value:1+Math.floor(Math.random()*die.sides)}));
  const colourThemes={
   ruby:['#b84d55','#64232f'],sapphire:['#477fb9','#1c365f'],emerald:['#3f9a70','#174c3a'],
   amethyst:['#9665b6','#48275f'],gold:['#c59a43','#65451d'],obsidian:['#626a78','#202631'],ivory:['#e6d9b7','#9d8961']
  };
  const theme=colourThemes[document.getElementById('diceColour').value]||colourThemes.ruby;
  const dieStyle='--die-top:'+theme[0]+';--die-bottom:'+theme[1];
  const reducedMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  rolling=!reducedMotion;
  const criticalHit=rolls.some(roll=>roll.die.key==='d20'&&roll.value===20);
  const criticalMiss=rolls.some(roll=>roll.die.key==='d20'&&roll.value===1);
  const criticalMarkup=(criticalHit?'<div class="dice-critical-callout critical-hit" role="status"><strong>Critical Success!</strong></div>':'')+(criticalMiss?'<div class="dice-critical-callout critical-miss" role="status"><strong>Critical Fail!</strong></div>':'');
  results.innerHTML=rolls.map((roll,index)=>{
   const criticalClass=roll.die.key==='d20'&&roll.value===20?' dice-critical-hit':roll.die.key==='d20'&&roll.value===1?' dice-critical-miss':'';
   return '<div class="dice-result dice-shape-'+roll.die.key+(document.getElementById('diceColour').value==='ivory'?' dice-ivory':'')+criticalClass+' '+(rolling?'die-rolling':'')+'" style="'+dieStyle+';animation-delay:'+(index%8*45)+'ms"><span>D'+roll.die.sides+'</span><strong>'+(rolling?'…':roll.value)+'</strong></div>';
  }).join('');
  if(rolling){
   updateDicePicker();
   window.setTimeout(()=>{
    const cards=results.querySelectorAll('.dice-result');
    cards.forEach((card,index)=>{card.classList.remove('die-rolling');card.querySelector('strong').textContent=String(rolls[index].value);});
    rolling=false;
    const total=rolls.reduce((sum,roll)=>sum+roll.value,0);
    results.insertAdjacentHTML('beforeend','<div class="dice-roll-total"><span>Total ('+rolls.length+' dice)</span><strong>'+total+'</strong></div>'+criticalMarkup);
    updateDicePicker();
   },900);
  }else{
   const total=rolls.reduce((sum,roll)=>sum+roll.value,0);
   results.insertAdjacentHTML('beforeend','<div class="dice-roll-total"><span>Total ('+rolls.length+' dice)</span><strong>'+total+'</strong></div>'+criticalMarkup);
   updateDicePicker();
  }
 });
 updateDicePicker();
})();


/* Home-card quick D20: independent from the Roll Engine navigation button. */
(function initQuickD20Roll(){
 const button=document.getElementById('quickD20Roll');
 const feedback=document.getElementById('quickD20Feedback');
 const effect=document.getElementById('quickD20Effect');
 if(!button||!feedback||!effect)return;
 let rolling=false;
 button.addEventListener('click',event=>{
  event.preventDefault();
  event.stopPropagation();
  if(rolling)return;
  rolling=true;
  feedback.textContent='';
  feedback.className='quick-d20-feedback';
  feedback.hidden=true;
  effect.className='quick-d20-effect';
  effect.textContent='';
  effect.hidden=true;
  button.classList.remove('dice-critical-hit','dice-critical-miss');
  const spinTurns=4+Math.floor(Math.random()*3);
  const spinEnd=7+spinTurns*360;
  button.style.setProperty('--quick-d20-spin-end',spinEnd+'deg');
  button.querySelector('strong').textContent='';
  const value=1+Math.floor(Math.random()*20);
  const reducedMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finish=()=>{
   button.classList.remove('die-rolling');
   button.querySelector('strong').textContent=String(value);
   rolling=false;
   if(value===20){
    button.classList.add('dice-critical-hit');
    feedback.textContent='Critical Success!';
    effect.className='quick-d20-effect quick-d20-sparkles';
    effect.innerHTML='<span>✦</span><span>✦</span><span>✦</span><span>✦</span>';
    effect.hidden=false;
   }else if(value===1){
    button.classList.add('dice-critical-miss');
    feedback.textContent='Critical Fail!';
    effect.className='quick-d20-effect';
    effect.textContent='☠';
    effect.classList.add('quick-d20-skull');
    effect.hidden=false;
   }
   button.setAttribute('aria-label','D20 result '+value+'. Roll again');
   if(value===1)window.setTimeout(()=>{effect.hidden=true;},1200);
   if(value===20)window.setTimeout(()=>{effect.hidden=true;},1050);
   if(value===1||value===20)feedback.hidden=false;
  };
  if(reducedMotion)finish();
  else{
   // Wait for the actual CSS animation end; a fixed timeout can fire a frame early
   // and snap the die back to its resting transform before the final frame is painted.
   button.addEventListener('animationend',event=>{
    if(event.target===button&&event.animationName==='quick-d20-spin-bounce')finish();
   },{once:true});
   button.classList.add('die-rolling');
  }
 });
})();


/* Wild Magic Surge d100 — sourced from the two supplied table images. */
const wildMagicSurgeEffects = [null,"Roll on this table at the start of each of your turns for the next minute, ignoring this result on subsequent rolls.","You expend all sorcery points, taking 1d6 force damage for each point lost. You gain temporary hit points equal to the damage taken for the next hour.","Roll on this table twice, ignoring this result on subsequent rolls.","You cast see invisibility on yourself.","A halo of letters appears around your head. For the next hour, you are aware if someone you can hear is lying.","For the next minute, any flammable object you touch that isn’t being worn or carried by another creature bursts into flame. Giggling laughter can be heard from the fire.","You cast dragon’s breath. The damage type is random.","You cast fireball as a 3rd-level spell centered on yourself.","You cast ice storm as a 4th-level spell centered on yourself.","You cast magic missile as a 5th-level spell.","You cast reduce on yourself.","Roll a d10. Your height changes by a number of inches equal to the roll. If the roll is odd, you shrink. If the roll is even, you grow.","Ill omen falls upon you. When making an ability check, attack roll, or saving throw, the DM may force you to roll with disadvantage once.","You cast confusion centered on yourself.","You cast hold person on a creature within 20 feet. If you choose no creature, you cast it on yourself.","For the next minute, you regain 5 hit points at the start of each of your turns.","For 10 minutes, you speak in a stranger’s unusual voice. The voice is disruptive, but how it sounds is up to you.","You grow a long beard made of feathers that remains until you sneeze, at which point the feathers explode out from your face.","For the next minute, creatures within 30 feet of you gain 5 temporary hit points at the start of your turn. These hit points do not stack.","You cast grease centered on yourself.","Your hair turns bright pink.","The air charges with magic. Creatures have disadvantage on saving throws against the next spell you cast in the next minute that involves a saving throw.","You infuse creatures with magic. Creatures of your choice within 30 feet of you have advantage against the next effect that involves a saving throw.","Your skin turns a vibrant shade of blue. A remove curse spell can end this effect.","You encase yourself in a block of earth that fills all 5-foot spaces surrounding you. If a creature is in a space where the earth appears, they are pushed to the nearest unoccupied space. Each 5-foot section of the block has 20 hit points, and an AC of 17.","An eye appears on your forehead for the next hour. During that time, you have advantage on Perception checks that rely on sight.","Your hands become iron fists for the next minute. You cannot move your fingers, but your unarmed strikes deal 1d6 bludgeoning damage.","For the next minute, all your spells with a casting time of 1 action have a casting time of 1 bonus action.","You become slightly intoxicated and have difficulty concentrating. You have disadvantage on maintaining concentration on spells for the next hour.","You teleport up to 60 feet to an unoccupied space of your choice that you can see.","For the next minute, any spell you cast with that costs one action allows you to immediately fly 15 feet via magic winds that carry you briefly and deposit you on a surface. This movement doesn’t provoke attacks of opportunity.","You are transported to the Astral Plane until the end of your next turn, after which time you return to the space you previously occupied or the nearest unoccupied space if that space is occupied.","You cast misty step, arriving at your location in a burst of delicious foods.","Maximize the damage of the next damaging spell you cast within the next minute.","Icy power swirls around you. For the next minute, you may cast ray of frost as a bonus action.","Roll a d10. Your age changes by a number of years equal to the roll. If the roll is odd, you get younger (minimum 1 year old). If the roll is even, you get older.","Your next damaging spell cast within the next minute creates a spectral fist that knocks the target(s) prone.","1d6 flumphs controlled by the DM appear in unoccupied spaces within 60 feet of you and are frightened of you. They vanish after 1 minute.","For the next hour, you leave a trail of flowers, fungi, and moss wherever you step.","You regain 2d10 hit points.","You switch positions with a creature of your choice within 60 feet in a puff of smoke.","You turn into a potted plant until the start of your next turn. While a plant, you are incapacitated and have vulnerability to all damage. If you drop to 0 hit points, your pot breaks, and your form reverts.","You cast grasping vine.","For the next minute, you can teleport up to 20 feet as a bonus action on each of your turns.","For the next minute, you are moved 5 feet in random direction at the end of each of your turns.","You cast levitate on yourself.","For the next hour, you can walk on walls and ceilings.","A unicorn controlled by the DM appears in a space within 5 feet of you, then disappears 1 minute later.","A loud voice narrates your thoughts and actions for the next minute. It can be heard clearly from up to 100 feet away.","You can’t speak for the next minute. Whenever you try, pink bubbles float out of your mouth.","You cry uncontrollably for the next minute. Whenever you try to speak, you hiccup wildly and snot shoots from your nose.","A spectral shield hovers near you for the next minute, granting you a +2 bonus to AC and immunity to magic missile.","A banana appears on your shoulder for the next minute. While holding the banana in your hand or mouth, you gain a +2 bonus to all saving throws.","You are immune to being intoxicated by alcohol for the next 5d6 days. A tattoo that says “sober” appears on your forehead for the same amount of time.","Up to four creatures of your choice within 60 feet are knocked prone by a mysterious force.","Your hair falls out but grows back within 24 hours.","Your skin rots and decomposes. You gain disadvantage on all persuasion checks, but undead ignore you unless attacked. This can be alleviated via a greater restoration spell.","A modron chosen and controlled by the DM appears in an unoccupied space within 5 feet of you, then disappears 1 minute later.","You can speak with small animals for 1 hour. Birds and critters seek you to tell you random secrets they’ve acquired.","You regain your lowest-level expended spell slot.","Your eyes glow like multicolored lanterns for the next 24 hours.","For the next minute, you must shout when you speak.","You cast entangle centered on yourself.","You cast fog cloud centered on yourself.","You create a burst of psychic feedback to yourself and a creature within 60 feet. The creature takes 6d6 psychic damage and you are stunned until the end of your next turn.","Up to three creatures of your choice within 30 feet of you take 4d10 lightning damage.","An illusory copy of you appears. At the start of your next turn, it runs to the nearest creature you regard as an enemy within 60 feet and explodes, dealing 3d10 force damage in a 20 foot radius. If there is no enemy, it runs to you.","You perceive the nearest creature as saying something hurtful about you. You are frightened of that creature until the end of your next turn.","A random creature within 30 feet is charmed by you until the end of your next turn.","Each creature within 30 feet of you becomes invisible for the next minute. The invisibility ends on a creature when it attacks or casts a spell.","You no longer require food, other than at least one cup of tea a day. If you roll this outcome again, then you revert.","You gain resistance to all damage for the next minute.","You cast fear.","A random creature within 60 feet of you becomes poisoned for 1d4 hours. If they use an action to vomit and take 3d10 poison damage, then the poisoned condition ends.","You cast stoneskin on yourself. While the spell is active, your walking speed becomes 10 feet.","You glow with bright light in a 30-foot radius for the next minute. Any creature that ends its turn within 5 feet of you is blinded until the end of its next turn.","You cast speak with dead on the next corpse you touch.","You cast polymorph on yourself. If you fail the saving throw, you turn into a sheep for the spell’s duration.","You cast bestow curse as a 5th-level spell on the next creature you touch.","Illusory butterflies and flower petals flutter in the air within 10 feet of you for the next minute.","A massive farting sound emanates from you. It is audible from 300 feet away.","You can take one additional action immediately.","Your tongue turns into silver. You speak and understand all languages for an hour.","Each creature within 30 feet of you takes 1d10 necrotic damage. You regain hit points equal to the sum of the necrotic damage dealt.","A burst of color erupts from you. Each creature within 30 feet of you heals 3d10 hit points, except you.","You cast mirror image.","You cast detect thoughts. This lasts for 1 hour and you do not need to concentrate to maintain the effect. Each time you use your action to focus, you take 1d6 psychic damage.","Toxic pustules grow on your body and explode. Creatures within 5 feet take 3d10 acid damage. For the next 1d6 days you have disadvantage on all Charisma checks.","You cast web.","You become invisible for the next minute. During that time, other creatures can’t hear you. The invisibility ends if you attack or cast a spell.","You learn a random 1st-level spell.","If you die within the next minute, you immediately come back to life as if by the reincarnate spell.","You become athletic. You have advantage on all strength, constitution, and dexterity checks for the next minute.","Your size increases by one size category for the next minute.","Charisma radiates from you for the next minute. You may use your action to strike a pose. A creature of your choice that can see you gains a d8 inspiration dice that they may add to an attack roll, ability check, or saving throw. This dice lasts until the end of the minute and does not stack if the creature already has one of these dice.","You and all creatures within 30 feet of you gain vulnerability to piercing damage for the next minute.","Reroll, and you may spend 1 sorcery point to move one space up or down this table from the rolled result. You may pay this multiple times to move multiple spaces.","You are surrounded by faint, ethereal music for the next minute.","A pillar of wild magic explodes from you, and you regain all expended sorcery points.","You cast greater restoration on yourself and regain all lost hit points."];
(function initWildMagicSurge(){
 const root=document.getElementById('wildMagicSurge');
 if(!root)return;
 const rollButton=root.querySelector('#rollWildMagicSurge');
 const numberInput=root.querySelector('#wildMagicSurgeNumber');
 const lookupButton=root.querySelector('#lookupWildMagicSurge');
 const output=root.querySelector('#wildMagicSurgeResult');
 function showEffect(value){
  const number=Number(value);
  if(!Number.isInteger(number)||number<1||number>100){output.innerHTML='<p class="wild-magic-error" role="alert">Choose a number from 1 to 100.</p>';return;}
  output.innerHTML='<div class="wild-magic-result-number">'+number+'</div><p class="wild-magic-result-text">'+esc(wildMagicSurgeEffects[number])+'</p>';
 }
 rollButton.addEventListener('click',()=>{const value=1+Math.floor(Math.random()*100);numberInput.value=String(value);showEffect(value);});
 lookupButton.addEventListener('click',()=>showEffect(numberInput.value));
 numberInput.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();showEffect(numberInput.value);}});
})();
