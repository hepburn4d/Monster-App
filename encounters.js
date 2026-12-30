/* Encounters feature module. Loaded after app.js so it can use shared data and UI helpers. */
function crValue(m){return (m.stats.Challenge||'').trim().split(/\s+/)[0]||'Unknown'}
function optionLabel(m){return m.name+(m.stats.Challenge?' · CR '+crValue(m):'')}
const crFilter=document.getElementById('crFilter'),typeFilter=document.getElementById('typeFilter'),randomCr=document.getElementById('randomCr');
const recentKey='monster-manual-recent-v1';
function crNumber(m){const v=crValue(m).replace(/\s/g,'');if(v.includes('/')){const [a,b]=v.split('/').map(Number);return a/b;}const n=Number(v);return Number.isFinite(n)?n:999;}
function creatureType(m){return (m.sizeType||'').match(/\b(Aberration|Beast|Celestial|Construct|Dragon|Elemental|Fey|Fiend|Giant|Humanoid|Monstrosity|Ooze|Plant|Undead)\b/i)?.[0]||'Other';}
function recentIndexes(){return DMStorage.read(recentKey,[]).filter(i=>Number.isInteger(i)&&monsters[i]);}
function rememberMonster(index){let recent=recentIndexes().filter(i=>i!==Number(index));recent.unshift(Number(index));DMStorage.write(recentKey,recent.slice(0,8));}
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
 const groups={};
 filtered.forEach(m=>{const t=creatureType(m);(groups[t]??=[]).push(m);});
 results.innerHTML=Object.entries(groups).sort((a,b)=>a[0].localeCompare(b[0])).map(([type,items])=>`<details class="browse-group"><summary class="dm-expand-trigger">${esc(type)} <span class="muted">(${items.length})</span></summary><div class="monster-results">${items.map(monsterButton).join('')}</div></details>`).join('');
}
function metric(label,value,icon='',footer=''){return `<div class="metric ${label==='Challenge'?'challenge-metric':''}"><span class="metric-label">${icon?`<svg class="metric-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon}</svg>`:''}${esc(label)}</span><strong>${esc(value||'—')}</strong>${footer?`<small class="challenge-metric-source">${esc(footer)}</small>`:''}</div>`}
function detail(label,value){if(!value)return '';return `<div class="detail"><b>${esc(label)}</b><span>${esc(value)}</span></div>`}

function resolveMonsterIntroDescription(monster){
 const ownDescription=monster?.intro?.description;
 if(ownDescription)return ownDescription;
 const targetName=String(monster?.name||'').toLowerCase();
 const exactMatch=monsters.find(candidate=>candidate!==monster&&String(candidate.name||'').toLowerCase()===targetName&&candidate.intro?.description);
 if(exactMatch)return exactMatch.intro.description;
 const genericWords=new Set(['young','adult','ancient','juvenile','wyrmling','youth','warrior','skirmisher','sentinel','captain','deceiver','crime','lord','pup','trooper','regent','swarm','of','fanatic','hierophant','aspirant','iota','commander','sentry','oracle','knight','pack','necrohulk']);
 const tokens=value=>String(value||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').split(/\s+/).filter(word=>word&&!genericWords.has(word)).map(word=>word.length>4&&word.endsWith('s')?word.slice(0,-1):word);
 const target=tokens(monster?.name);
 if(!target.length)return '';
 let bestLength=0,bestSuffix=false,bestDescription='';
 for(const candidate of monsters){
  if(candidate===monster||!candidate.intro?.description)continue;
  const source=tokens(candidate.name);
  let matchLength=0,matchSuffix=false;
  for(let length=Math.min(target.length,source.length);length>0;length--){
   let found=false;
   for(let ti=0;ti<=target.length-length&&!found;ti++){
    for(let si=0;si<=source.length-length;si++){
     if(target.slice(ti,ti+length).join(' ')===source.slice(si,si+length).join(' ')){
      const suffix=ti+length===target.length;
      if(length>matchLength||(length===matchLength&&suffix&&!matchSuffix)){matchLength=length;matchSuffix=suffix;}
      found=true;break;
     }
    }
   }
   if(found)break;
  }
  if(matchLength>bestLength||(matchLength===bestLength&&matchSuffix&&!bestSuffix)){
   bestLength=matchLength;bestSuffix=matchSuffix;bestDescription=candidate.intro.description;
  }
 }
 return bestDescription;
}
function limitedUseTracker(key,maxUses,tab,label,lairMax){
 const activeMax=tab?.limitedUseInLair?.[key]&&lairMax?lairMax:maxUses;
 const used=tab?.limitedUseUsed?.[key]||[];
 const count=used.filter((value,index)=>index<activeMax&&value).length;
 return '<span class="limited-use-tracker" data-limited-use-key="'+esc(key)+'" data-base-max="'+maxUses+'" data-lair-max="'+(lairMax||maxUses)+'"><span class="limited-use-dots" role="group" aria-label="'+esc(label)+' uses">'+Array.from({length:activeMax},(_,i)=>'<button type="button" class="limited-use-dot '+(used[i]?'used':'')+'" data-limited-use="'+i+'" aria-pressed="'+(!!used[i])+'" aria-label="'+esc(label)+' use '+(i+1)+' '+(used[i]?'used':'available')+'"></button>').join('')+'</span><span class="limited-use-count">'+count+'/'+activeMax+'</span>'+(lairMax&&lairMax>maxUses?'<button type="button" class="limited-use-lair '+(tab?.limitedUseInLair?.[key]?'active':'')+'" data-limited-lair aria-pressed="'+!!tab?.limitedUseInLair?.[key]+'">Lair</button>':'')+'</span>';
}
function dailyUseLine(line,tab,monsterIndex,sectionTitle,saveDc=null){
 const match=line.match(/^(\d+)\s*\/\s*day(\s+each)?\s*:\s*(.*)$/i);
 if(!match)return null;
 const maxUses=Number(match[1]),each=!!match[2],body=match[3];
 const tokens=[],re=/\*([^*]+)\*(?:\s*\(([^)]*)\))?/g;let token;
 while((token=re.exec(body))!==null)tokens.push({name:token[1].trim(),note:(token[2]||'').trim()});
 if(!tokens.length)return null;
 const groupKey=monsterIndex+':'+sectionTitle+':daily:'+body.replace(/[^a-z0-9]+/gi,' ').trim().toLowerCase();
 const entries=tokens.map(entry=>{
  const spell=monsterSpellLookup.get(entry.name.toLowerCase()),label=spell?spell.name:entry.name;
  const key=each?monsterIndex+':'+sectionTitle+':daily:'+entry.name.replace(/[^a-z0-9]+/gi,' ').trim().toLowerCase():groupKey;
  const spellNeedsSave=!!(spell&&/saving throw/i.test(String(spell.description||'')));
  return '<div class="monster-spellcast-entry"><span class="limited-use-entry-name">'+(spell?'<button type="button" class="monster-spell-link" data-monster-spell="'+esc(spell.name)+'">'+esc(label)+'</button>':esc(label))+'</span>'+(spellNeedsSave&&saveDc?'<span class="monster-save-dc-chip">Save DC '+saveDc+'</span>':'')+(entry.note?'<span class="monster-spellcast-note">'+esc(entry.note)+'</span>':'')+(each?limitedUseTracker(key,maxUses,tab,label):'')+'</div>';
 });
 return '<div class="monster-spellcast-group daily-use-group"><div class="monster-spellcast-frequency">'+esc(match[1]+'/day'+(each?' each':''))+'</div><div class="monster-spellcast-list">'+entries.join('')+'</div>'+(each?'':limitedUseTracker(groupKey,maxUses,tab,'Shared daily uses'))+'</div>';
}
function spellcastingContent(lines,tab,monsterIndex,sectionTitle,saveDc=null){
 const intro=[];
 const groups=[];
 lines.forEach(line=>{
  const match=line.match(/^([^:]+):\s*(.*)$/);
  if(!match){if(line.trim())intro.push(line);return;}
  const frequency=match[1].trim(),body=match[2];
  const dailyMarkup=dailyUseLine(frequency+': '+body,tab,monsterIndex,sectionTitle,saveDc);
  if(dailyMarkup){groups.push(dailyMarkup);return;}
  const spells=[];
  const re=/\*([^*]+)\*(?:\s*\(([^)]*)\))?/g;
  let token;
  while((token=re.exec(body))!==null){
   const name=token[1].trim(),note=(token[2]||'').trim();
   const spell=monsterSpellLookup.get(name.toLowerCase());
   const label=spell?spell.name:name;
   spells.push('<div class="monster-spellcast-entry"><button type="button" class="monster-spell-link"'+(spell?' data-monster-spell="'+esc(spell.name)+'"':' disabled aria-disabled="true"')+'>'+esc(label)+'</button>'+(spell&&saveDc&&/saving throw/i.test(String(spell.description||''))?'<span class="monster-save-dc-chip">Save DC '+saveDc+'</span>':'')+(note?'<span class="monster-spellcast-note">'+esc(note)+'</span>':'')+'</div>');
  }
  if(spells.length)groups.push('<div class="monster-spellcast-group"><div class="monster-spellcast-frequency">'+esc(frequency)+'</div><div class="monster-spellcast-list">'+spells.join('')+'</div></div>');
  else intro.push(line);
 });
 return (intro.length?'<p>'+intro.map(inline).join('<br>')+'</p>':'')+groups.join('');
}
function features(items,tab,monsterIndex){
 return items.map(item=>{
   const raw=item.content.split(/\n/).map(x=>x.trim()).filter(Boolean);
    const sectionSaveDc=String(item.content||'').match(/spell save DC\s*(\d+)/i)?.[1]||null;
   const legendaryLine=raw.find(line=>/legendary action uses\s*:/i.test(line));
   const legendaryMatch=legendaryLine?.match(/legendary action uses\s*:\s*(\d+)(?:\s*\(\s*(\d+)\s+in\s+lair\s*\))?/i);
   const legendaryDescription=legendaryLine?.replace(/^\*{0,3}\s*legendary action uses\s*:\s*\d+(?:\s*\(\s*\d+\s+in\s+lair\s*\))?\.?\s*/i,'').trim()||'';
   const legendaryBase=legendaryMatch?Number(legendaryMatch[1]):0;
   const legendaryLairMax=legendaryMatch?.[2]?Number(legendaryMatch[2]):legendaryBase;
   const legendaryKey=String(monsterIndex);
   const legendaryUsed=tab?.legendaryActionUsed?.[legendaryKey]||[];
   const legendaryInLair=!!tab?.legendaryInLair?.[legendaryKey];
   const legendaryMax=legendaryInLair?legendaryLairMax:legendaryBase;
   const legendaryTracker=legendaryMatch?'<div class="legendary-use-tracker" data-base-max="'+legendaryBase+'" data-lair-max="'+legendaryLairMax+'"><div class="legendary-use-heading"><span>Legendary actions</span><span class="legendary-use-count">'+legendaryUsed.filter((v,i)=>i<legendaryMax&&v).length+' / '+legendaryMax+' used</span></div><div class="legendary-use-controls"><div class="legendary-use-dots" role="group" aria-label="Legendary action uses">'+Array.from({length:legendaryMax},(_,i)=>'<button type="button" class="legendary-use-dot '+(legendaryUsed[i]?'used':'')+'" data-legendary-use="'+i+'" aria-pressed="'+(!!legendaryUsed[i])+'" aria-label="Legendary action use '+(i+1)+' '+(legendaryUsed[i]?'used':'available')+'"></button>').join('')+'</div>'+(legendaryLairMax>legendaryBase?'<button type="button" class="legendary-lair-toggle '+(legendaryInLair?'active':'')+'" data-legendary-lair aria-pressed="'+legendaryInLair+'">In lair</button>':'')+'</div></div>':'';
   const rendered=[];
   if(legendaryTracker)rendered.push(legendaryTracker);
   for(let i=0;i<raw.length;i++){
    const line=raw[i];
    if(/legendary action uses\s*:/i.test(line)){
     if(legendaryDescription)rendered.push('<div class="feature"><p>'+inline(legendaryDescription)+'</p></div>');
     continue;
    }
    const heading=line.match(/^\*{2,3}(.+?)\*{2,3}\.?\s*(.*)$/);
    if(heading&&heading[1].trim().toLowerCase()==='spellcasting'){
     const spellLines=[heading[2]];
     while(i+1<raw.length&&!/^\*{2,3}.+?\*{2,3}\.?/.test(raw[i+1]))spellLines.push(raw[++i]);
     rendered.push('<div class="feature spellcasting-feature"><div class="feature-title-row"><strong>Spellcasting</strong></div>'+spellcastingContent(spellLines,tab,monsterIndex,item.title,sectionSaveDc)+'</div>');
     continue;
    }
    if(heading){
     const recharge=/\brecharge\s+\d+(?:\s*[–-]\s*\d+)?/i.test(heading[1]);
     const daily=heading[1].match(/\((\d+)\s*\/\s*day(?:,\s*or\s*(\d+)\s*\/\s*day\s+in\s+lair)?\)/i);
     const title=daily?heading[1].replace(daily[0],'').trim():heading[1];
     const rechargeKey=monsterIndex+":"+heading[1].replace(/[^a-z0-9]+/gi," ").trim().toLowerCase();
     const dailyKey=monsterIndex+":"+item.title+":"+title.replace(/[^a-z0-9]+/gi," ").trim().toLowerCase();
     const used=!!tab?.rechargeUsed?.[rechargeKey];
     const dailyTracker=daily?limitedUseTracker(dailyKey,Number(daily[1]),tab,title,daily[2]?Number(daily[2]):null):'';
     const localSaveDc=heading[2].match(/\bDC\s*(\d+)/i)?.[1]||(sectionSaveDc&&/saving throw/i.test(heading[2])?sectionSaveDc:null);
     rendered.push('<div class="feature"><div class="feature-title-row"><strong>'+inline(title)+'</strong><span class="feature-title-controls">'+(localSaveDc&&/saving throw/i.test(heading[2])?'<span class="monster-save-dc-chip">Save DC '+localSaveDc+'</span>':'')+dailyTracker+(recharge?'<button type="button" class="recharge-toggle '+(used?'used':'')+'" data-recharge-key="'+esc(rechargeKey)+'" aria-pressed="'+used+'" aria-label="'+esc(title)+': '+(used?'used':'ready')+'">'+(used?'Used':'Ready')+'</button>':'')+'</span></div><p>'+inline(heading[2])+'</p></div>');
     continue;
    }
    const dailyMarkup=dailyUseLine(line,tab,monsterIndex,item.title,sectionSaveDc);
    if(dailyMarkup){rendered.push(dailyMarkup);continue;}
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
 const tracker=event.target.closest('.legendary-use-tracker');
 const tab=tabs.find(t=>t.id===activeTabId);if(!tab||!tracker)return;
 const monsterKey=String(tab.monsterIndex);
 if(!tab.legendaryActionUsed)tab.legendaryActionUsed={};
 if(!tab.legendaryInLair)tab.legendaryInLair={};
 const baseMax=Number(tracker.dataset.baseMax||0),lairMax=Number(tracker.dataset.lairMax||baseMax);
 const dots=tracker.querySelector('.legendary-use-dots');
 const count=tracker.querySelector('.legendary-use-count');
 if(lair){
  tab.legendaryInLair[monsterKey]=!tab.legendaryInLair[monsterKey];
  const inLair=tab.legendaryInLair[monsterKey],max=inLair?lairMax:baseMax;
  const used=tab.legendaryActionUsed[monsterKey]||[];
  dots.innerHTML=Array.from({length:max},(_,i)=>'<button type="button" class="legendary-use-dot '+(used[i]?'used':'')+'" data-legendary-use="'+i+'" aria-pressed="'+(!!used[i])+'" aria-label="Legendary action use '+(i+1)+' '+(used[i]?'used':'available')+'"></button>').join('');
  lair.classList.toggle('active',inLair);
  lair.setAttribute('aria-pressed',String(inLair));
  count.textContent=used.filter((value,i)=>i<max&&value).length+' / '+max+' used';
  return;
 }
 const index=Number(dot.dataset.legendaryUse),max=tab.legendaryInLair[monsterKey]?lairMax:baseMax;
 if(!Number.isInteger(index)||index<0||index>=max)return;
 const used=tab.legendaryActionUsed[monsterKey]||[];
 used[index]=!used[index];tab.legendaryActionUsed[monsterKey]=used;
 dot.classList.toggle('used',used[index]);
 dot.setAttribute('aria-pressed',String(!!used[index]));
 dot.setAttribute('aria-label','Legendary action use '+(index+1)+' '+(used[index]?'used':'available'));
 count.textContent=used.filter((value,i)=>i<max&&value).length+' / '+max+' used';
});
result.addEventListener('click',event=>{
 const dot=event.target.closest('[data-limited-use]'),lair=event.target.closest('[data-limited-lair]');
 if(!dot&&!lair)return;
 const tracker=event.target.closest('.limited-use-tracker');
 const tab=tabs.find(t=>t.id===activeTabId);if(!tab||!tracker)return;
 const key=tracker.dataset.limitedUseKey,baseMax=Number(tracker.dataset.baseMax||0),lairMax=Number(tracker.dataset.lairMax||baseMax);
 if(!tab.limitedUseUsed)tab.limitedUseUsed={};
 if(!tab.limitedUseInLair)tab.limitedUseInLair={};
 const dots=tracker.querySelector('.limited-use-dots'),count=tracker.querySelector('.limited-use-count');
 if(lair){
  tab.limitedUseInLair[key]=!tab.limitedUseInLair[key];
  const inLair=tab.limitedUseInLair[key],max=inLair?lairMax:baseMax,used=tab.limitedUseUsed[key]||[];
  dots.innerHTML=Array.from({length:max},(_,i)=>'<button type="button" class="limited-use-dot '+(used[i]?'used':'')+'" data-limited-use="'+i+'" aria-pressed="'+(!!used[i])+'" aria-label="Use '+(i+1)+' '+(used[i]?'used':'available')+'"></button>').join('');
  lair.classList.toggle('active',inLair);lair.setAttribute('aria-pressed',String(inLair));
  count.textContent=used.filter((value,i)=>i<max&&value).length+'/'+max;
  return;
 }
 const index=Number(dot.dataset.limitedUse),max=tab.limitedUseInLair[key]?lairMax:baseMax;
 if(!Number.isInteger(index)||index<0||index>=max)return;
 const used=tab.limitedUseUsed[key]||[];
 used[index]=!used[index];tab.limitedUseUsed[key]=used;
 dot.classList.toggle('used',used[index]);dot.setAttribute('aria-pressed',String(!!used[index]));
 dot.setAttribute('aria-label','Use '+(index+1)+' '+(used[index]?'used':'available'));
 count.textContent=used.filter((value,i)=>i<max&&value).length+'/'+max;
});
result.addEventListener('click',event=>{const recharge=event.target.closest('[data-recharge-key]');if(recharge){const tab=tabs.find(t=>t.id===activeTabId);if(!tab)return;if(!tab.rechargeUsed)tab.rechargeUsed={};const key=recharge.dataset.rechargeKey;tab.rechargeUsed[key]=!tab.rechargeUsed[key];const used=tab.rechargeUsed[key];recharge.classList.toggle('used',used);recharge.textContent=used?'Used':'Ready';recharge.setAttribute('aria-pressed',String(used));recharge.setAttribute('aria-label',recharge.getAttribute('aria-label').replace(/: (ready|used)$/i,used?': used':': ready'));return;}const chip=event.target.closest('[data-monster-condition]');if(!chip)return;const tab=tabs.find(t=>t.id===activeTabId);if(!tab)return;if(!Array.isArray(tab.conditions))tab.conditions=[];const name=chip.dataset.monsterCondition;const index=tab.conditions.indexOf(name);if(index>=0)tab.conditions.splice(index,1);else tab.conditions.push(name);const enabled=tab.conditions.includes(name);chip.setAttribute('aria-pressed',enabled?'true':'false');renderTabs();if(tab.monsterIndex!=null)showMonster(String(tab.monsterIndex));});
function monsterSpellSaveDc(monster){
 const sections=Array.isArray(monster?.sections)?monster.sections:[];
 const explicit=[];
 let spellcastingText='';
 sections.forEach(section=>{
  const content=String(section.content||'');
  const spellLines=content.split(/\n/);
  spellLines.forEach(line=>{
   const match=line.match(/spell save DC\s*(\d+)/i);
   if(match)explicit.push(Number(match[1]));
  });
  const match=content.match(/\*{0,3}Spellcasting\*{0,3}\.?[\s\S]{0,500}/i);
  if(match&&!spellcastingText)spellcastingText=match[0];
 });
 const unique=[...new Set(explicit)];
 if(unique.length===1)return String(unique[0]);
 if(unique.length>1)return 'Varies';
 if(!spellcastingText)return '';
 const abilityName=spellcastingText.match(/using\s+(Strength|Dexterity|Constitution|Intelligence|Wisdom|Charisma)\s+as the spellcasting ability/i)?.[1];
 if(!abilityName)return '';
 const key={Strength:'STR',Dexterity:'DEX',Constitution:'CON',Intelligence:'INT',Wisdom:'WIS',Charisma:'CHA'}[abilityName];
 const score=String(monster.abilities?.[key]||'').match(/\(([+-]\d+)\)/);
 const proficiency=String(monster.stats?.['Proficiency Bonus']||monster.stats?.Challenge||'').match(/PB\s*([+-]\d+)/i);
 if(!score||!proficiency)return '';
 return String(8+Number(proficiency[1])+Number(score[1]));
}
function showMonster(index){
 if(index===''){result.hidden=true;empty.hidden=false;return}
 const m=monsters[Number(index)];if(!m)return;
 const s=m.stats,a=m.abilities;
 empty.hidden=true;result.hidden=false;
 const ac=(s['Armor Class']||'').split(' (')[0];
 const hpMatch=(s['Hit Points']||'').match(/^\s*(\d+)/),hpMax=hpMatch?Number(hpMatch[1]):0;
 const activeTab=tabs.find(t=>t.id===activeTabId);
 const matchingMonsterTabs=tabs.filter(t=>t.monsterIndex!=null&&String(t.monsterIndex)===String(index));
 const monsterInstanceNumber=matchingMonsterTabs.length>1?matchingMonsterTabs.findIndex(t=>t.id===activeTabId)+1:0;
 if(activeTab&&String(activeTab.monsterIndex)===String(index)){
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
 const saveDc=monsterSpellSaveDc(m);
 const other=statFields.map(k=>detail(k,s[k])).join('')+(saveDc?detail('Spell Save DC',saveDc+(saveDc==='Varies'?' (see abilities)':'')):'');
 const sectionPriority=title=>{
   const t=title.toLowerCase();
   if(t==='actions')return 0;
   if(t==='legendary actions')return 1;
   if(t==='traits')return 2;
   return 3;
 };
 const orderedSections=[...m.sections].sort((a,b)=>sectionPriority(a.title)-sectionPriority(b.title));
 const sectionHtml=orderedSections.map(sec=>`<details><summary class="dm-expand-trigger">${esc(sec.title)}</summary><div class="inside">${features([sec],activeTab,String(index))}</div></details>`).join('');
 const intro=m.intro||{};
 const glanceDetails=[detail('Habitat',intro.habitat),detail('Treasure',intro.treasure)].join('');
 const introDescription=resolveMonsterIntroDescription(m);
 const activeConditions=Array.isArray(activeTab?.conditions)?activeTab.conditions:[];
 const conditionSummary=activeConditions.join(' · ');
 result.innerHTML=`<div class="hero"><div class="hero-topline"><div class="eyebrow">${esc((m.sizeType||'').split(',')[0].toUpperCase())}${hpMax>0&&hpPercent<50?' - INJURED':''}</div></div><h2>${esc(m.name)}${monsterInstanceNumber?' ('+monsterInstanceNumber+')':''}</h2>${conditionSummary?'<div class="hero-conditions">'+esc(conditionSummary)+'</div>':''}</div>
 <div class="metrics"><div class="metric ac-metric"><div class="ac-shield" aria-label="Armour class ${esc(ac||'—')}"><svg viewBox="0 0 72 82" aria-hidden="true" focusable="false"><path class="player-ac-shield-outline" d="M36 4 7 15v22c0 19 12 31 29 40 17-9 29-21 29-40V15L36 4Z"/><path class="player-ac-shield-inner" d="M36 11 14 19v18c0 15 9 26 22 33 13-7 22-18 22-33V19L36 11Z"/></svg><span>AC</span><strong>${esc(ac||'—')}</strong></div></div><div class="metric hp-metric" style="--hp-percent:${hpPercent}%"><span class="metric-label"><svg class="metric-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 8.8c0 5.2-8.8 10.2-8.8 10.2S3.2 14 3.2 8.8A4.7 4.7 0 0 1 12 6.2a4.7 4.7 0 0 1 8.8 2.6Z"/></svg>Hit Points</span><div class="hp-value-row"><strong>${hpCurrent}${hpMax?' / '+hpMax:''}</strong><div class="hp-controls"><button type="button" data-hp-step="-10" aria-label="Decrease hit points by 10">−10</button><button type="button" data-hp-step="-1" aria-label="Decrease hit points by 1">−</button><button type="button" data-hp-step="1" aria-label="Increase hit points by 1">＋</button><button type="button" data-hp-step="10" aria-label="Increase hit points by 10">＋10</button></div></div></div>${metric('Speed',speed,'<path d="M3 9h16"/><path d="m15 5 4 4-4 4"/><path d="M3 15h16"/><path d="m15 11 4 4-4 4"/>')}${metric('Challenge',cr,'<path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3L3 9.4l6.3-.9L12 2.8Z"/>',m.source||'Monster Manual (2024)')}</div>
 <div class="content">
 <section class="panel"><h3>Ability Scores</h3><div class="abilities">${abilityHtml}</div><details class="combat-collapse" open><summary class="dm-expand-trigger">Combat details</summary><div class="details">${detail('Initiative',init)}${detail('Hit Dice',s['Hit Points']?.match(/\((.*?)\)/)?.[1]||'')}${other}</div></details></section>
 <section class="panel"><h3>At a glance</h3>${glanceDetails?`<div class="details">${glanceDetails}</div>`:'' }
 <div class="monster-condition-box"><h4>Conditions</h4><div class="monster-condition-list">${(quickReferenceData.find(group=>group.title==='Conditions')?.items||[]).map(([name])=>`<button type="button" class="monster-condition-chip" data-monster-condition="${esc(name)}" aria-pressed="${activeTab?.conditions?.includes(name)?'true':'false'}">${esc(name)}</button>`).join('')}</div></div>
 ${sectionHtml||'<p class="muted">No additional features were found in this entry.</p>'}
 ${introDescription?`<details><summary class="dm-expand-trigger">Description</summary><div class="inside intro"><p>${inline(introDescription)}</p></div></details>`:''}</section></div>`;
}
let tabs=[],activeTabId=null,nextTabId=1;
const encounterTabPalette=['#b86c45','#5d9b9b','#8c78b8','#b28a42','#668eae','#a56d91','#78965b','#b16f63'];
const encounterTabColorMap=new Map();
let encounterTabColorSequence=0;
function encounterTabColorForMonster(monsterIndex){
 const key=String(monsterIndex);
 if(!encounterTabColorMap.has(key)){
  encounterTabColorMap.set(key,encounterTabPalette[encounterTabColorSequence++%encounterTabPalette.length]);
 }
 return encounterTabColorMap.get(key);
}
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
 const saved=DMStorage.read(PARTY_STORE_KEY,null);if(saved&&Array.isArray(saved.members)&&saved.members.length)return saved.members.filter(x=>x&&Number.isInteger(Number(x.level))).map((x,i)=>({name:String(x.name||'Character '+(i+1)).slice(0,32),level:Math.max(1,Math.min(20,Number(x.level)||1))})).slice(0,12);
 return Array.from({length:4},(_,i)=>({name:'Character '+(i+1),level:5}));
}
let partyMembers=loadPartyConfig();
function savePartyConfig(){if(!DMStorage.write(PARTY_STORE_KEY,{members:partyMembers}))console.warn('Unable to save party configuration in browser storage.');}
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

function getEncounterMonsterCount(){return Array.isArray(monsters)?monsters.length:0;}
function renderTabs(){
 const nav=document.getElementById('monsterTabs');
 const totals={};
 tabs.forEach(tab=>{if(tab.monsterIndex!=null)totals[tab.monsterIndex]=(totals[tab.monsterIndex]||0)+1;});
 const seen={};
 const previousScroll=nav.scrollLeft;
 nav.innerHTML=tabs.map(tab=>{
  const monster=tab.monsterIndex==null?null:monsters[Number(tab.monsterIndex)];
  const hpMax=monster?Number((monster.stats['Hit Points']||'').match(/^\s*(\d+)/)?.[1]||0):0;
  const hpCurrent=hpMax?(typeof tab.hpCurrent==='number'?tab.hpCurrent:hpMax):0;
  const hpPercent=hpMax?Math.max(0,Math.min(100,hpCurrent/hpMax*100)):0;let label='Choose monster',groupColor='#99505a',conditionCount=Array.isArray(tab.conditions)?tab.conditions.length:0;
  if(monster){const index=tab.monsterIndex;seen[index]=(seen[index]||0)+1;label=shortName(monster.name)+(totals[index]>1?' ('+seen[index]+')':'');groupColor=encounterTabColorForMonster(index);if(hpMax>0&&hpCurrent===0)label='☠ '+label;}
  const conditionBadge=conditionCount?'<span class="tab-condition-badge" title="'+conditionCount+' active condition'+(conditionCount===1?'':'s')+'">'+conditionCount+'</span>':'';
  return '<div class="monster-tab '+(tab.id===activeTabId?'active':'')+(hpMax>0&&hpPercent<50?' injured':'')+'" data-tab-id="'+tab.id+'" style="--tab-hp-percent:'+hpPercent+'%;--tab-group-color:'+groupColor+'"><button class="tab-select '+(conditionCount?'has-conditions':'')+'" type="button" data-tab-id="'+tab.id+'" aria-label="'+esc(label)+(conditionCount?'. '+conditionCount+' active condition'+(conditionCount===1?'':'s'):'')+'" aria-current="'+(tab.id===activeTabId?'page':'false')+'"><span class="tab-monster-name">'+esc(label)+'</span></button>'+conditionBadge+'<button class="tab-close" type="button" data-close-id="'+tab.id+'" aria-label="Remove '+esc(label)+' tab" title="Remove monster">×</button></div>';
 }).join('');
 const activeIndex=tabs.findIndex(tab=>tab.id===activeTabId);
 document.getElementById('tabsPrev').disabled=activeIndex<=0;
 document.getElementById('tabsNext').disabled=activeIndex<0||activeIndex>=tabs.length-1;
 nav.scrollLeft=previousScroll;
 updateEncounterCr();
 if(typeof refreshHomeBadges==='function')refreshHomeBadges();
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
 try{const value=DMStorage.read(SAVED_ENCOUNTERS_KEY,[]);return Array.isArray(value)?value.filter(x=>x&&typeof x.id==='string'&&typeof x.name==='string'&&Array.isArray(x.monsters)):[];}
 catch{return [];}
}
function writeSavedEncounters(items){if(!DMStorage.write(SAVED_ENCOUNTERS_KEY,items))alert('Unable to save encounters on this device. Check available browser storage.');}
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
window.loadSavedEncounterCopy=function(id){loadSavedEncounter(id);window.showAppScreen('monsterScreen');};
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
 requestAnimationFrame(()=>window.scrollTo({top:0,behavior:'smooth'}));
});
search.addEventListener('input',renderMonsterResults);
crFilter.addEventListener('change',renderMonsterResults);
typeFilter.addEventListener('change',renderMonsterResults);
document.getElementById('monsterResults').addEventListener('click',event=>{const b=event.target.closest('[data-monster-index]');if(b)chooseMonster(Number(b.dataset.monsterIndex));});
document.getElementById('recentResults').addEventListener('click',event=>{const b=event.target.closest('[data-monster-index]');if(b)chooseMonster(Number(b.dataset.monsterIndex));});
document.getElementById('randomMonster').addEventListener('click',()=>{const candidates=monsters.map((m,i)=>({m,i})).filter(x=>{const cr=crNumber(x.m);const crOk=!crFilter.value||(crFilter.value==='0-1'?cr<=1:crFilter.value==='2-4'?cr>=2&&cr<=4:crFilter.value==='5-10'?cr>=5&&cr<=10:crFilter.value==='11-16'?cr>=11&&cr<=16:crFilter.value==='17-20'?cr>=17&&cr<=20:cr>=21);return crOk&&(!typeFilter.value||creatureType(x.m)===typeFilter.value);});const list=candidates.length?candidates:monsters.map((m,i)=>({m,i}));const chosen=list[Math.floor(Math.random()*list.length)];chooseMonster(chosen.i);});
document.getElementById('randomByCr').addEventListener('click',()=>{if(!randomCr.value){randomCr.focus();return;}const candidates=monsters.map((m,i)=>({m,i})).filter(x=>crValue(x.m)===randomCr.value);if(candidates.length){const chosen=candidates[Math.floor(Math.random()*candidates.length)];chooseMonster(chosen.i);}});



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


populateFilters();
renderMonsterResults();
if(typeof refreshHomeBadges==='function')refreshHomeBadges();
setSelectionVisible(true);
