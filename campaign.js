/* Campaign journal: sessions, linked references and a persistent in-world clock */
const campaignStoreKey='dm-companion-campaign-journal-v1';
function makeCampaign(name='My Campaign'){return {id:campaignId(),name,clockMinute:480,calendarStart:{year:1492,month:null,day:null},sessions:[],quests:[]};}
function normalizeCampaign(c){const sessions=Array.isArray(c.sessions)?c.sessions:[],quests=Array.isArray(c.quests)?c.quests:[];sessions.forEach(session=>(session.events||[]).filter(event=>event.kind==='quest').forEach(event=>{if(!quests.some(q=>q.sourceEventId===event.id))quests.push({id:event.id||campaignId(),title:event.title||'Untitled quest',objective:event.summary||'',notes:event.details||'',status:event.status||'active',sourceSessionId:session.id,sourceEventId:event.id||null,createdAt:session.createdAt||new Date().toISOString()});}));return {...c,id:c.id||campaignId(),name:c.name||'Untitled Campaign',clockMinute:Number.isFinite(c.clockMinute)?c.clockMinute:480,calendarStart:c.calendarStart||{year:1492,month:null,day:null},sessions,quests};}
let campaignLibrary={campaigns:[],activeCampaignId:null},campaignState;
const campaignSavedState=DMStorage.read(campaignStoreKey,null);if(campaignSavedState&&Array.isArray(campaignSavedState.campaigns)){campaignLibrary={campaigns:campaignSavedState.campaigns.map(normalizeCampaign),activeCampaignId:campaignSavedState.activeCampaignId||null};}else if(campaignSavedState&&typeof campaignSavedState==='object'){const legacy=normalizeCampaign(campaignSavedState);campaignLibrary={campaigns:[legacy],activeCampaignId:legacy.id};}
if(!campaignLibrary.campaigns.length){const initial=makeCampaign();campaignLibrary={campaigns:[initial],activeCampaignId:initial.id};}
if(!campaignLibrary.campaigns.some(c=>c.id===campaignLibrary.activeCampaignId))campaignLibrary.activeCampaignId=campaignLibrary.campaigns[0].id;
campaignState=campaignLibrary.campaigns.find(c=>c.id===campaignLibrary.activeCampaignId)||campaignLibrary.campaigns[0];
function saveCampaign(){const index=campaignLibrary.campaigns.findIndex(c=>c.id===campaignState.id);if(index>=0)campaignLibrary.campaigns[index]=campaignState;campaignLibrary.activeCampaignId=campaignState.id;if(!DMStorage.write(campaignStoreKey,campaignLibrary))alert('Unable to save the campaign journal. Check available browser storage.');}
function updateCampaignTabNavigation(revealActive=false){const host=document.getElementById('campaignTabs');if(!host)return;if(revealActive){const active=host.querySelector('.campaign-tab.active');if(active){const hostRect=host.getBoundingClientRect(),headingRect=host.closest('.campaign-heading')?.getBoundingClientRect(),activeCentre=active.getBoundingClientRect().left-hostRect.left+host.scrollLeft+active.offsetWidth/2,targetCentre=headingRect?headingRect.left+headingRect.width/2-hostRect.left:host.clientWidth/2,centred=activeCentre-targetCentre;host.scrollTo({left:Math.max(0,Math.min(host.scrollWidth-host.clientWidth,centred)),behavior:'smooth'});}}}
function renderCampaignTabs(){const host=document.getElementById('campaignTabs');if(!host)return;host.innerHTML='<select id="campaignSelector" class="campaign-selector" aria-label="Select campaign">'+campaignLibrary.campaigns.map(c=>'<option value="'+esc(c.id)+'" '+(c.id===campaignState.id?'selected':'')+'>'+esc(c.name||'Untitled Campaign')+'</option>').join('')+'<option value="__create_new_campaign__">＋ Create new campaign…</option></select>';populateCampaignVisibilitySelects();}
function switchCampaign(id){const next=campaignLibrary.campaigns.find(c=>c.id===id);if(!next)return;saveCampaign();campaignState=next;saveCampaign();document.getElementById('campaignComposer').hidden=true;document.getElementById('campaignComposer').innerHTML='';renderCampaign();}
function createCampaign(){const name=prompt('What would you like to call this campaign?','New Campaign');if(name===null)return;const clean=name.trim().slice(0,80);if(!clean){alert('Please enter a campaign name.');return;}saveCampaign();const next=makeCampaign(clean);campaignLibrary.campaigns.push(next);campaignState=next;saveCampaign();renderCampaign();const editor=document.getElementById('campaignDetailsEditor'),editButton=document.getElementById('campaignEditDetails');editor.hidden=false;editButton.hidden=true;editButton.setAttribute('aria-expanded','true');editButton.textContent='✎ Edit';document.getElementById('campaignName').focus();}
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
function campaignQuestDetails(q){if(typeof q.details==='string'&&q.details.trim())return q.details;return [q.objective,q.reward,q.notes].map(value=>String(value||'').trim()).filter(Boolean).join('\n\n');}
function renderCampaignQuests(){const quests=campaignState.quests||[],counts={active:0,paused:0,completed:0,failed:0};quests.forEach(q=>counts[q.status||'active']=(counts[q.status||'active']||0)+1);document.getElementById('campaignQuestCount').textContent=counts.active+' active';const host=document.getElementById('campaignQuestList');host.innerHTML=quests.length?quests.map(q=>'<article class="campaign-quest-card" data-campaign-quest="'+esc(q.id)+'"><details class="campaign-quest-details"><summary class="campaign-quest-summary dm-expand-trigger"><strong>'+esc(q.title||'Untitled quest')+'</strong><span class="campaign-quest-summary-meta"><button type="button" class="campaign-quest-edit-title" data-campaign-quest-edit="'+esc(q.id)+'" aria-label="Edit quest title">Edit</button><span class="campaign-quest-expand dm-expand-icon" aria-hidden="true">＋</span></span></summary><div class="campaign-quest-expanded"><div class="campaign-quest-title-editor" data-campaign-quest-title-editor="'+esc(q.id)+'" hidden><label for="campaignQuestTitle-'+esc(q.id)+'">Quest title</label><div class="campaign-quest-title-editor-row"><input id="campaignQuestTitle-'+esc(q.id)+'" type="text" maxlength="160" value="'+esc(q.title||'')+'" data-campaign-quest-title-input="'+esc(q.id)+'"><button type="button" data-campaign-quest-title-save="'+esc(q.id)+'">Save</button><button type="button" data-campaign-quest-title-cancel="'+esc(q.id)+'">Cancel</button></div></div><div class="campaign-quest-card-head"><select data-campaign-quest-field="status" data-quest-id="'+esc(q.id)+'" aria-label="Quest status"><option value="active" '+((q.status||'active')==='active'?'selected':'')+'>Active</option><option value="paused" '+(q.status==='paused'?'selected':'')+'>On hold</option><option value="completed" '+(q.status==='completed'?'selected':'')+'>Completed</option><option value="failed" '+(q.status==='failed'?'selected':'')+'>Failed</option></select><button type="button" class="campaign-quest-remove" data-campaign-quest-remove="'+esc(q.id)+'">Remove quest</button></div><label>Details<textarea data-campaign-quest-field="details" data-quest-id="'+esc(q.id)+'" placeholder="Quest information, clues, rewards, leads or anything else to remember…">'+esc(campaignQuestDetails(q))+'</textarea></label></div></details></article>').join(''):'<div class="campaign-quest-empty">No quests yet. Add a quest here, or create one from a session below.</div>';}
function addCampaignQuest(title,details,sourceSessionId=null,sourceEventId=null){const quest={id:campaignId(),title:title.trim(),details:String(details||'').trim(),status:'active',sourceSessionId,sourceEventId,createdAt:new Date().toISOString()};campaignState.quests=campaignState.quests||[];campaignState.quests.unshift(quest);saveCampaign();renderCampaignQuests();return quest;}

function campaignLinkedRecordAction(event){
 if(event.linkedType==='character'&&event.linkedId)return '<button type="button" class="campaign-linked-record" data-campaign-open-linked="character" data-linked-id="'+esc(event.linkedId)+'">♙ View Adventurer</button>';
 if(event.linkedType==='npc'&&event.linkedId&&npcState.saved.some(n=>n.id===event.linkedId))return '<button type="button" class="campaign-linked-record" data-campaign-open-linked="npc" data-linked-id="'+esc(event.linkedId)+'">♙ View full Denizen profile</button>';
 if(['poi','tavern','shop','reference','settlement'].includes(event.linkedType)&&event.linkedId&&savedShops.some(p=>p.id===event.linkedId))return '<button type="button" class="campaign-linked-record" data-campaign-open-linked="location" data-linked-id="'+esc(event.linkedId)+'">⌖ View full location</button>';
 return '';
}
function campaignLocationCategory(place){
 if(!place)return 'poi';
 const type=place.locationType==='reference'?(place.referenceType||'poi'):place.locationType;
 if(['region','realm','area','setting'].includes(type))return 'region';
 if(['settlement','city'].includes(type))return 'settlement';
 if(['building','shop','tavern','inn','temple'].includes(type))return 'building';
 return 'poi';
}
function campaignLocationIcon(place){
 const category=campaignLocationCategory(place);
 return '<img class="campaign-location-icon campaign-location-icon--'+category+'" src="assets/location-'+category+'-ink.png" alt="" aria-hidden="true" width="160" height="160" decoding="async" draggable="false">';
}
function campaignRouteEditorMarkup(event,sessionId,eventDate,eventClock,extra=''){
 const title=event.title||campaignKindLabel(event.kind),details=campaignEventDetails(event);
 return '<div class="campaign-route-info" hidden><strong>'+esc(title)+'</strong><small>'+esc(eventDate)+' · '+esc(eventClock)+'</small><div class="campaign-route-edit"><label>Title<input type="text" maxlength="160" data-campaign-event-field="title" data-session-id="'+esc(sessionId)+'" data-event-id="'+esc(event.id)+'" value="'+esc(title)+'"></label><label>Details<textarea class="campaign-note-details" rows="4" data-campaign-event-field="details" data-session-id="'+esc(sessionId)+'" data-event-id="'+esc(event.id)+'">'+esc(details)+'</textarea></label>'+extra+'<button type="button" class="campaign-event-delete" data-campaign-delete-event="'+esc(event.id)+'" data-session-id="'+esc(sessionId)+'">Delete entry</button></div></div>';
}

function campaignLocationRouteMarkup(event,sessionId,eventDate,eventClock){
 const place=event.linkedId?savedShops.find(item=>item.id===event.linkedId):null;
 const locationTypeLabels={setting:'Setting',region:'Region',realm:'Realm',area:'Area',city:'City',settlement:'Settlement',landmark:'Landmark',building:'Building',shop:'Shop',inn:'Inn / tavern',tavern:'Tavern',temple:'Temple',poi:'Point of interest'};
 const rawType=place?(place.locationType==='reference'?(place.referenceType||'landmark'):place.locationType):(event.locationType||'poi');
 const type=locationTypeLabels[rawType]||(rawType?rawType.charAt(0).toUpperCase()+rawType.slice(1):'Location');
 const placeDetails=place?[type,place.area,place.summary,place.notes?'Location notes: '+place.notes:''].filter(Boolean):[];
 const placeInfo=placeDetails.length?'<div class="campaign-route-linked-details">'+placeDetails.map(value=>'<p>'+esc(value)+'</p>').join('')+'</div>':'';
 const title=event.title||place?.title||'Unnamed location';
 const extra=placeInfo+(place?'<button type="button" class="campaign-location-open" data-campaign-open-linked="location" data-linked-id="'+esc(place.id)+'">View in Locations</button>':'');
 const locationMeta=eventClock+' · '+eventDate;
 return '<div class="campaign-location-route" data-session-id="'+esc(sessionId)+'"><div class="campaign-location-stop"><button type="button" class="campaign-location-dot" data-campaign-location-toggle aria-label="Show details for '+esc(title)+'" aria-expanded="false">'+campaignLocationIcon(place||{locationType:rawType})+'</button><div class="campaign-location-heading"><button type="button" class="campaign-location-ink" data-campaign-location-toggle aria-label="Show details for '+esc(title)+'" aria-expanded="false">'+esc(title)+'</button><small class="campaign-location-meta">'+esc(locationMeta)+'</small></div></div>'+campaignRouteEditorMarkup(event,sessionId,eventDate,eventClock,extra)+'</div>';
}
function campaignEncounterRouteMarkup(event,sessionId,eventDate,eventClock){
 const title=event.title||'Encounter';
 return '<div class="campaign-encounter-route" data-session-id="'+esc(sessionId)+'"><div class="campaign-encounter-stop" data-campaign-encounter-toggle role="button" tabindex="0" aria-label="Show encounter details for '+esc(title)+'" aria-expanded="false"><span class="campaign-encounter-symbol" aria-hidden="true"><svg viewBox="0 0 64 64" aria-hidden="true"><g fill="currentColor" stroke="currentColor" stroke-linejoin="round"><g transform="rotate(42 32 32)"><path d="M32 3 24.5 37 39.5 37Z"/><path d="M18 39Q32 43 46 39L44 44Q32 47 20 44Z"/><path d="M28 44 36 44 35 56 29 56Z"/><path d="M29 47 35 49 M29 51 35 53" fill="none" stroke="#f0c6b3" stroke-width="1.3" stroke-linecap="round"/><circle cx="32" cy="59" r="3.5"/></g><g transform="rotate(-42 32 32)"><path d="M32 3 24.5 37 39.5 37Z"/><path d="M18 39Q32 43 46 39L44 44Q32 47 20 44Z"/><path d="M28 44 36 44 35 56 29 56Z"/><path d="M29 47 35 49 M29 51 35 53" fill="none" stroke="#f0c6b3" stroke-width="1.3" stroke-linecap="round"/><circle cx="32" cy="59" r="3.5"/></g></g></svg></span><span class="campaign-encounter-ink">'+esc(title)+'</span></div>'+campaignRouteEditorMarkup(event,sessionId,eventDate,eventClock)+'</div>';
}
function campaignLongRestRouteMarkup(event,sessionId,eventDate,eventClock){
 const minutes=Math.max(0,Number(event.advanceMinutes)||0),hours=Math.floor(minutes/60),remaining=minutes%60,duration=hours?hours+'h'+(remaining?' '+remaining+'m':''):(remaining+'m');
 const restLabel=event.title||'Long rest';
 const wake=campaignTime((Number(event.atMinute)||0)+minutes),wakeClock=String(wake.hour).padStart(2,'0')+':'+String(wake.minute).padStart(2,'0');
 const info=campaignRouteEditorMarkup(event,sessionId,eventDate,eventClock);
 return '<div class="campaign-rest-route" data-session-id="'+esc(sessionId)+'"><div class="campaign-rest-stop" data-campaign-rest-toggle role="button" tabindex="0" aria-label="Show '+esc(restLabel.toLowerCase())+' details" aria-expanded="false"><span class="campaign-rest-symbol" aria-hidden="true"><svg viewBox="0 0 64 64" aria-hidden="true"><g fill="currentColor"><path d="M32 4C25 15 18 23 18 34c0 10 6 17 14 17s14-7 14-17C46 23 39 15 32 4Z"/><path d="M31 27c-5 7-7 11-5 16 1 3 3 5 6 6-2-5 1-8 4-12 1 4 3 7 2 11 5-3 7-8 5-13-2-5-7-9-12-16Z" fill="#f0c9a5"/><path d="M7 49 54 39l3 7L10 57Z"/><path d="m8 39 44 10-2 7L6 46Z"/></g></svg></span><span class="campaign-rest-ink">'+esc(restLabel)+' <small>'+esc(duration)+' · Wake '+esc(wakeClock)+'</small></span></div>'+info+'</div>';
}
function campaignTimePassageMarkup(event,sessionId,eventDate,eventClock){
 const minutes=Math.max(0,Number(event.advanceMinutes)||Math.round(Number(event.hours||0)*60)),hours=Math.floor(minutes/60),remaining=minutes%60;
 const durationWords=[hours?hours+' '+(hours===1?'hour':'hours'):'',remaining?remaining+' '+(remaining===1?'min':'mins'):''].filter(Boolean).join(' and ')||(minutes+' mins');
 const passageLabel=durationWords+' '+(minutes===1?'passes':'pass');
 const accessibleDuration=[hours?hours+' '+(hours===1?'hour':'hours'):'',remaining?remaining+' '+(remaining===1?'minute':'minutes'):''].filter(Boolean).join(' and ');
 return '<div class="campaign-time-passage" data-session-id="'+esc(sessionId)+'"><div class="campaign-time-stop" data-campaign-time-toggle role="button" tabindex="0" aria-label="Show details for '+esc(passageLabel)+'" aria-expanded="false"><span class="campaign-time-symbol" aria-hidden="true"><svg viewBox="0 0 64 64"><g fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 7h30M17 57h30M20 9c0 12 4 16 12 23-8 7-12 11-12 23M44 9c0 12-4 16-12 23 8 7 12 11 12 23"/></g><path d="M24 13h16c-.5 6-3.5 10-8 14-4.5-4-7.5-8-8-14Zm0 38h16c-.5-6-3.5-10-8-14-4.5 4-7.5 8-8 14Z" fill="currentColor" opacity=".62"/></svg></span><span class="campaign-time-ink">'+esc(passageLabel)+'</span></div>'+campaignRouteEditorMarkup(event,sessionId,eventDate,eventClock)+'</div>';
}
function campaignWeatherIcon(title){
 const name=String(title||'').toLowerCase();
 if(/blizzard|snow/.test(name))return '❄';
 if(/fog|mist/.test(name))return '〰';
 if(/rain|shower|drizzle|flood/.test(name))return '🌧';
 if(/storm|thunder|tornado|hurricane|hail|eruption/.test(name))return '⚡';
 if(/wind/.test(name))return '🌬';
 if(/dust/.test(name))return '🌫';
 if(/heat wave|heatwave|clear|sunny/.test(name))return '☀';
 if(/wildfire/.test(name))return '♨';
 if(/cloud|overcast/.test(name))return '☁';
 if(/earthquake/.test(name))return '⌁';
 return '◷';
}
function campaignEventIconMarkup(kind,title){
 const icons={note:'note',npc:'denizen',character:'adventurer',weather:'weather',loot:'treasure',shop:'shop',magicItem:'magic-item',quest:'quest'};
 const icon=icons[kind]||'note';
 return '<span class="campaign-journal-image campaign-journal-image--'+icon+'"><img src="assets/session-entry-icons.svg" alt="" aria-hidden="true" width="240" height="240" decoding="async" draggable="false"></span>';
}
function campaignKindLabel(kind){return {encounter:'Encounter',shop:'Shop visited',location:'Location visited',npc:'Denizen',character:'Adventurer',note:'Campaign note',time:'Time passed',rest:'Long rest',magicItem:'Magical item found',loot:'Treasure recovered',quest:'Quest',weather:'Weather'}[kind]||'Campaign event';}
function campaignResizeJournalTextarea(textarea){
 if(!textarea)return;
 textarea.style.height='auto';
 textarea.style.height=Math.max(textarea.scrollHeight,textarea.classList.contains('campaign-note-details')?112:42)+'px';
}
function campaignEventDetails(event){
 const summary=String(event.summary||'').trim(),details=String(event.details||'').trim();
 if(event.kind==='note')return details;
 if(!summary)return details;
 if(!details||summary===details)return summary;
 if(event.kind==='weather')return [details,summary].filter(Boolean).join('\n\n');
 if(event.kind==='encounter')return [details,summary].filter(Boolean).join('\n\n');
 return [summary,details].filter(Boolean).join('\n\n');
}
function campaignEventPreview(event){
 const details=String(campaignEventDetails(event)||'').replace(/\s+/g,' ').trim();
 if(!details)return '';
 const words=details.split(' ');
 return words.length>12?words.slice(0,12).join(' ')+'…':details;
}
function campaignMonsterSnapshot(){
 const counts={};tabs.forEach(tab=>{if(tab.monsterIndex!=null){const monster=monsters[Number(tab.monsterIndex)];if(monster){const key=monster.name+'|'+(monster.stats.Challenge||'—');counts[key]=(counts[key]||0)+1;}}});
 return Object.entries(counts).map(([key,count])=>{const [name,cr]=key.split('|');return count+' × '+name+' (CR '+cr+')';});
}
function openCampaignScreen(){showAppScreen('campaignScreen');try{renderCampaign();}catch(error){console.error('Campaign screen failed to render:',error);throw error;}}
window.openCampaignScreen=openCampaignScreen;
function syncCampaignAdventurerNames(){let changed=false;(campaignState.sessions||[]).forEach(session=>(session.events||[]).forEach(event=>{if(event.kind!=='character'||event.linkedType!=='character'||!event.linkedId)return;const currentName=window.getCampaignCharacterName?.(event.linkedId);if(currentName&&event.title!==currentName){event.title=currentName;changed=true;}}));if(changed)saveCampaign();}
function renderCampaign(){
 syncCampaignAdventurerNames();
 renderCampaignTabs();
 const deleteButton=document.getElementById('deleteCampaign');if(deleteButton)deleteButton.disabled=campaignLibrary.campaigns.length===1;
 const nameInput=document.getElementById('campaignName');if(document.activeElement!==nameInput)nameInput.value=campaignState.name||'My Campaign';
 const currentCampaignTime=campaignTime(campaignState.clockMinute);
 document.getElementById('campaignOverviewDate').textContent=currentCampaignTime.label;
 const moon=campaignSelunePhase();document.getElementById('campaignMoonPhase').textContent=moon?moon.symbol+' Selûne · '+moon.name+' · '+moon.illumination+'%':'🌙 Selûne · Set a campaign date';
 const cal=campaignState.calendarStart||{year:1492,month:0,day:1},monthNames=['Hammer','Midwinter','Alturiak','Ches','Tarsakh','Greengrass','Mirtul','Kythorn','Flamerule','Midsummer','Shieldmeet','Eleasis','Eleint','Highharvestide','Marpenoth','Uktar','Feast of the Moon','Nightal'];document.getElementById('campaignYear').value=cal.year||1492;const shieldmeetOption=Array.from(document.getElementById('campaignMonth').options).find(option=>option.value==='Shieldmeet');if(shieldmeetOption)shieldmeetOption.disabled=!campaignIsLeapYear(cal.year||1492);document.getElementById('campaignMonth').value=Number.isInteger(Number(cal.month))?monthNames[cal.month]:'';document.getElementById('campaignDay').value=Number(cal.day)>=1?cal.day:'';
 const sessions=campaignState.sessions||[];
 renderCampaignQuests();
 const list=document.getElementById('campaignSessions');
 list.innerHTML=sessions.length?sessions.map(session=>{
  const sessionEndMinute=(session.events||[]).reduce((end,event)=>Math.max(end,Number(event.atMinute||0)+Number(event.advanceMinutes||0)),Number(session.startMinute||0)),endTime=campaignTime(sessionEndMinute);
  const latestWeather=(session.events||[]).map((event,index)=>({...event,_index:index})).filter(event=>event.kind==='weather'&&Number(event.atMinute||0)<=sessionEndMinute).sort((a,b)=>Number(b.atMinute||0)-Number(a.atMinute||0)||a._index-b._index)[0]||(session.weather?{title:session.weather}:null);
  const weatherName=String(latestWeather?.title||'').toLowerCase();
  const weatherKey=/blizzard|snow/.test(weatherName)?'snow':/fog|mist/.test(weatherName)?'fog':/rain|shower|drizzle|flood/.test(weatherName)?'rain':/storm|thunder|tornado|hurricane|hail/.test(weatherName)?'storm':/wind/.test(weatherName)?'wind':/dust/.test(weatherName)?'dust':/heat wave|heatwave/.test(weatherName)?'heat':/earthquake/.test(weatherName)?'earthquake':/wildfire/.test(weatherName)?'wildfire':/cloud|overcast/.test(weatherName)?'cloudy':/clear|sunny/.test(weatherName)?'clear':'none';
  const sessionPeriod=endTime.hour>=5&&endTime.hour<7?'dawn':endTime.hour>=7&&endTime.hour<17?'day':endTime.hour>=17&&endTime.hour<20?'dusk':'night';
  const eventMarkup=(session.events||[]).map((event,eventIndex,eventList)=>{
   const previousTimedEvent=eventList.slice(0,eventIndex).reverse().find(previous=>previous.kind!=='location');
   const showEventTime=event.kind!=='location'&&(!previousTimedEvent||Number(previousTimedEvent.atMinute||0)!==Number(event.atMinute||0));
   const at=campaignTime(event.atMinute||0),eventDate=campaignCalendarLabel(at.day-1).replace(/,\s*\d+\s*DR$/,''),eventClock=String(at.hour).padStart(2,'0')+':'+String(at.minute).padStart(2,'0'),preview=campaignEventPreview(event),questStatus=event.kind==='quest'?campaignQuestStatusLabel(event.status||'active') : '';
   const eventHeading=event.kind==='note'&&(!event.title||event.title==='Campaign note')?(event.summary||'Campaign note'):(event.title||campaignKindLabel(event.kind));
   const transitionStart=campaignTime(event.atMinute||0),transitionEnd=campaignTime((Number(event.atMinute)||0)+(Number(event.advanceMinutes)||0)),transitionDays=transitionEnd.day-transitionStart.day;
   const transitionDateLabel=campaignCalendarLabel(transitionEnd.day-1).replace(/,\s*\d+\s*DR$/,''),dayCountLabel=transitionDays+' day'+(transitionDays===1?'':'s')+' passed';
   const dayTransition=event.kind==='time'&&transitionDays>0?'<div class="campaign-day-transition" aria-label="'+esc(transitionDateLabel)+', '+esc(dayCountLabel)+'"><div class="campaign-day-transition-date-row"><span class="campaign-day-transition-date">'+esc(transitionDateLabel)+'</span></div><small class="campaign-day-transition-count">'+esc(dayCountLabel)+'</small></div>':'';
   const titleEditor='<label>Title<input type="text" data-campaign-event-field="title" data-session-id="'+esc(session.id)+'" data-event-id="'+esc(event.id)+'" value="'+esc(event.kind==='note'&&(!event.title||event.title==='Campaign note')?(event.summary||'Campaign note'):(event.title||campaignKindLabel(event.kind)))+'"></label>';
   const detailsEditor='<label>Details<textarea class="campaign-note-details" rows="4" data-campaign-event-field="details" data-session-id="'+esc(session.id)+'" data-event-id="'+esc(event.id)+'">'+esc(campaignEventDetails(event))+'</textarea></label>';
   if(event.kind==='location')return campaignLocationRouteMarkup(event,session.id,eventDate,eventClock);
   if(event.kind==='encounter')return campaignEncounterRouteMarkup(event,session.id,eventDate,eventClock);
   if(event.kind==='rest')return campaignLongRestRouteMarkup(event,session.id,eventDate,eventClock);
   if(event.kind==='time')return dayTransition+campaignTimePassageMarkup(event,session.id,eventDate,eventClock);
   const canEditEventTitle=event.linkedType!=='npc'&&event.linkedType!=='character';
   const journalIcon=campaignEventIconMarkup(event.kind,event.title);
   const journalMeta=(showEventTime?eventClock+' · ':'')+eventDate;
   return dayTransition+'<div class="campaign-journal-entry" data-kind="'+esc(event.kind)+'" data-session-id="'+esc(session.id)+'"><button type="button" class="campaign-journal-stop" data-campaign-journal-toggle aria-expanded="false" aria-label="Show '+esc(campaignKindLabel(event.kind).toLowerCase())+' details for '+esc(eventHeading)+'"><span class="campaign-journal-symbol">'+journalIcon+'</span><span class="campaign-event-summary"><strong>'+esc(eventHeading)+'</strong></span><span class="campaign-journal-chevron" aria-hidden="true">⌄</span></button><div class="campaign-journal-info" hidden><strong class="campaign-journal-info-title">'+esc(eventHeading)+'</strong><small>'+esc(journalMeta)+'</small><div class="campaign-journal-edit">'+(canEditEventTitle?titleEditor:'')+(event.kind==='quest'?'<label>Status<select data-campaign-event-field="status" data-session-id="'+esc(session.id)+'" data-event-id="'+esc(event.id)+'"><option value="active" '+((event.status||'active')==='active'?'selected':'')+'>Active</option><option value="paused" '+(event.status==='paused'?'selected':'')+'>On hold</option><option value="completed" '+(event.status==='completed'?'selected':'')+'>Completed</option><option value="failed" '+(event.status==='failed'?'selected':'')+'>Failed</option></select></label>':'')+detailsEditor+campaignLinkedRecordAction(event)+'<button type="button" class="campaign-event-delete" data-campaign-delete-event="'+esc(event.id)+'" data-session-id="'+esc(session.id)+'">Delete entry</button></div></div></div>';
  });
  // Events are stored newest-first. Rebuild location groups oldest-first so every
  // entry added after a location belongs to that location until the next location.
  const eventGroups=[];
  let activeLocationGroup=null;
  const storedEvents=session.events||[];
  for(let eventIndex=storedEvents.length-1;eventIndex>=0;eventIndex--){
   if(storedEvents[eventIndex].kind==='location'){
    activeLocationGroup={locationIndex:eventIndex,eventIndexes:[]};
    eventGroups.push(activeLocationGroup);
   }else if(activeLocationGroup){
    activeLocationGroup.eventIndexes.push(eventIndex);
   }else{
    eventGroups.push({eventIndexes:[eventIndex]});
   }
  }
  const events=eventGroups.reverse().map(group=>{
   if(group.locationIndex===undefined)return group.eventIndexes.map(index=>eventMarkup[index]).join('');
   const groupEntries=group.eventIndexes.slice().reverse().map(index=>eventMarkup[index]).join('');
   const emptyState=groupEntries?'':'<p class="campaign-location-group-empty">No entries yet. Add encounters, notes, denizens or other events for this location.</p>';
   const inkId='campaign-location-ink-'+group.locationIndex;
   const inkSvg='<svg class="campaign-location-group-ink" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><defs>'+
    '<linearGradient id="'+inkId+'-h" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#694626" stop-opacity=".52"/><stop offset=".13" stop-color="#694626" stop-opacity=".78"/><stop offset=".27" stop-color="#694626" stop-opacity=".57"/><stop offset=".43" stop-color="#694626" stop-opacity=".88"/><stop offset=".59" stop-color="#694626" stop-opacity=".61"/><stop offset=".76" stop-color="#694626" stop-opacity=".82"/><stop offset=".91" stop-color="#694626" stop-opacity=".55"/><stop offset="1" stop-color="#694626" stop-opacity=".72"/></linearGradient>'+
    '<linearGradient id="'+inkId+'-v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#694626" stop-opacity=".56"/><stop offset=".16" stop-color="#694626" stop-opacity=".86"/><stop offset=".32" stop-color="#694626" stop-opacity=".59"/><stop offset=".49" stop-color="#694626" stop-opacity=".80"/><stop offset=".66" stop-color="#694626" stop-opacity=".53"/><stop offset=".83" stop-color="#694626" stop-opacity=".87"/><stop offset="1" stop-color="#694626" stop-opacity=".60"/></linearGradient>'+
    '</defs>'+
    '<path class="campaign-location-group-ink-main campaign-location-group-ink-top" stroke="url(#'+inkId+'-h)" d="M -0.6 5.3 L 12.5 5.3 L 28 4.8 L 43.5 5.2 L 59 4.6 L 74.5 5.1 L 88 4.7"/>'+
    '<path class="campaign-location-group-ink-main campaign-location-group-ink-right" transform="translate(5.7 0)" stroke="url(#'+inkId+'-v)" d="M 95.1 12.5 L 94.6 28 L 95.2 43.5 L 94.7 59 L 95.3 74 L 94.8 88 L 94.8 95.1"/>'+
    '<path class="campaign-location-group-ink-main campaign-location-group-ink-bottom" stroke="url(#'+inkId+'-h)" d="M 100.5 95.1 L 87.5 95.1 L 72 94.6 L 56 95.2 L 40 94.7 L 24 95.3 L -0.9 94.8"/>'+
    '<path class="campaign-location-group-ink-main campaign-location-group-ink-left" transform="translate(-5.7 0)" stroke="url(#'+inkId+'-v)" d="M 4.8 94.8 L 4.8 87 L 5.3 71 L 4.6 55 L 5.2 39 L 4.7 23 L 5.1 12.5 L 5.1 5.3"/>'+
    '<path class="campaign-location-group-ink-echo" d="M 20 7.4 L 37 6.9 L 48 7.2 M 69 6.8 L 82 6.5 M 76 92.5 L 59 93 M 28 92.8 L 17 92.5"/>'+
    '<path class="campaign-location-group-ink-echo" transform="translate(5.7 0)" d="M 93 30 L 92.7 45"/>'+
    '<path class="campaign-location-group-ink-echo" transform="translate(-5.7 0)" d="M 7.2 66 L 7.4 51"/>'+
    '</svg>';
   return '<section class="campaign-location-group" data-campaign-location-group="'+esc(storedEvents[group.locationIndex].id)+'">'+inkSvg+''+eventMarkup[group.locationIndex]+'<div class="campaign-location-group-events">'+(groupEntries||emptyState)+'</div></section>';
  }).join('');
  const atmosphereIcon=weatherKey==='clear'||weatherKey==='heat'?'☀':weatherKey==='cloudy'?'☁':weatherKey==='rain'||weatherKey==='flood'?'🌧':weatherKey==='fog'?'〰':weatherKey==='snow'?'❄':weatherKey==='storm'?'⚡':weatherKey==='wind'?'🌬':weatherKey==='dust'?'🌫':weatherKey==='earthquake'?'⌁':weatherKey==='wildfire'?'♨':'◷';
  const periodLabel={dawn:'Dawn',day:'Daylight',dusk:'Dusk',night:'Night'}[sessionPeriod];
  const atmosphereTime=String(endTime.hour).padStart(2,'0')+':'+String(endTime.minute).padStart(2,'0');
  const atmosphereDate=campaignCalendarLabel(endTime.day-1);
  const tendayDays=['Firstday','Secondday','Thirdday','Fourthday','Fifthday','Sixthday','Seventhday','Eighthday','Ninthday','Tenthday'];
  const atmosphereWeekday=tendayDays[(Math.max(0,endTime.day-1))%10];
  const atmosphereMarkup=latestWeather?'<div class="campaign-session-atmosphere"><div class="campaign-session-atmosphere-weather"><span class="campaign-session-atmosphere-icon" aria-hidden="true">'+atmosphereIcon+'</span><span class="campaign-session-atmosphere-copy"><strong>'+esc(latestWeather.title)+'</strong></span></div><div class="campaign-session-atmosphere-datetime"><div class="campaign-session-atmosphere-time-row"><span class="campaign-session-atmosphere-period">'+periodLabel+'</span><strong>'+atmosphereTime+'</strong></div><div class="campaign-session-atmosphere-date-row"><span class="campaign-session-atmosphere-weekday">'+atmosphereWeekday+'</span><small>'+esc(atmosphereDate)+'</small></div></div></div>':'';
  return '<article class="campaign-session" data-weather="'+weatherKey+'" data-campaign-session="'+esc(session.id)+'"><div class="campaign-session-head"><div class="campaign-session-main"><h3>'+esc(session.title||'Session')+'</h3><small class="campaign-session-created">Created '+esc(session.createdLabel||new Date(session.createdAt||Date.now()).toLocaleDateString())+'</small></div><div class="campaign-session-head-side"><button type="button" class="campaign-session-delete" data-campaign-delete-session="'+esc(session.id)+'">Delete session</button></div></div>'+atmosphereMarkup+'<div class="campaign-session-composer-slot" id="campaignComposerSlot-'+esc(session.id)+'"></div><div class="campaign-session-tools"><div class="campaign-add-entry-wrap"><button type="button" class="campaign-add-entry-trigger" data-campaign-add-toggle aria-expanded="false">＋ Add entry</button><div class="campaign-add-entry-menu" hidden><button type="button" data-campaign-add="note" data-session-id="'+esc(session.id)+'">✎ Note</button><button type="button" data-campaign-session-time="advance" data-session-id="'+esc(session.id)+'">◷ Time passed</button><button type="button" data-campaign-session-time="rest" data-session-id="'+esc(session.id)+'">☾ Rest</button><button type="button" data-campaign-add="encounter" data-session-id="'+esc(session.id)+'">⚔ Encounter</button><button type="button" data-campaign-add="weather" data-session-id="'+esc(session.id)+'">☁ Weather</button><button type="button" data-campaign-add="quest" data-session-id="'+esc(session.id)+'">⚑ Quest</button><button type="button" data-campaign-add="location" data-session-id="'+esc(session.id)+'">⌖ Location</button><button type="button" data-campaign-add="npc" data-session-id="'+esc(session.id)+'">♙ Denizen</button><button type="button" data-campaign-add="character" data-session-id="'+esc(session.id)+'">♙ Adventurer</button><button type="button" data-campaign-add="loot" data-session-id="'+esc(session.id)+'">◈ Loot</button></div></div></div><div class="campaign-event-list">'+(events||'<div class="campaign-empty">No entries yet. Add an encounter, shop, NPC interaction or note as the session unfolds.</div>')+'</div></article>';
 }).join(''):'<div class="campaign-empty">No sessions yet. Create your first session to start the campaign journal. Choose your campaign start date above to set the in-game calendar.</div>';
 drawCampaignJournalRoutes();
}

function drawCampaignJournalRoutes(){
 document.querySelectorAll('#campaignScreen .campaign-event-list').forEach(list=>{
  list.querySelector('.campaign-journal-route')?.remove();
  list.querySelector('.campaign-location-map-route')?.remove();
  const groups=Array.from(list.querySelectorAll('.campaign-location-group'));
  if(groups.length<2)return;
  const bounds=list.getBoundingClientRect();
  if(!bounds.width||!bounds.height)return;
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('class','campaign-location-map-route');
  svg.setAttribute('aria-hidden','true');
  svg.setAttribute('focusable','false');
  svg.setAttribute('viewBox','0 0 '+bounds.width+' '+bounds.height);
  svg.setAttribute('preserveAspectRatio','none');
  let hasRoute=false;
  for(let i=0;i<groups.length-1;i++){
   const current=groups[i],next=groups[i+1];
   // Only connect consecutive location groups. Never draw a route across standalone entries.
   if(current.nextElementSibling!==next)continue;
   const currentRect=current.getBoundingClientRect(),nextRect=next.getBoundingClientRect();
   const startY=currentRect.bottom-bounds.top+1;
   const endY=nextRect.top-bounds.top-1;
   if(endY-startY<12)continue;
   const centreX=bounds.width/2;
   const side=i%2===0?-1:1;
   const swing=Math.min(18,Math.max(10,bounds.width*.045));
   const fine=Math.min(9,Math.max(5,bounds.width*.022));
   const startX=centreX+side*swing;
   const endX=centreX-side*swing;
   const midY=(startY+endY)/2;
   const path=document.createElementNS('http://www.w3.org/2000/svg','path');
   path.setAttribute('class','campaign-location-map-route-path');
   path.setAttribute('d',
    'M '+startX.toFixed(1)+' '+startY.toFixed(1)+
    ' L '+(startX-side*fine).toFixed(1)+' '+(midY-4).toFixed(1)+
    ' L '+(endX-side*fine).toFixed(1)+' '+(midY+4).toFixed(1)+
    ' L '+endX.toFixed(1)+' '+endY.toFixed(1));
   path.setAttribute('fill','none');
   path.setAttribute('stroke','#76532d');
   path.setAttribute('stroke-width','2.1');
   path.setAttribute('stroke-dasharray','5 7 2 8');
   path.setAttribute('stroke-linecap','round');
   path.setAttribute('stroke-linejoin','round');
   path.setAttribute('opacity','.76');
   svg.appendChild(path);
   hasRoute=true;
  }
  if(hasRoute)list.insertBefore(svg,list.firstChild);
 });
}
function scheduleCampaignJournalRoutes(){requestAnimationFrame(()=>requestAnimationFrame(drawCampaignJournalRoutes));}
window.addEventListener('resize',scheduleCampaignJournalRoutes,{passive:true});

function campaignComposerMarkup(kind,sessionId,preset={}){
 const session=campaignState.sessions.find(x=>x.id===sessionId);if(!session)return '';
 const monstersHere=campaignMonsterSnapshot(),savedNpcOptions=npcState.saved.filter(isVisibleInActiveCampaign).map(npc=>'<option value="'+esc(npc.id)+'">'+esc(npc.name)+'</option>').join(''),savedCharacterOptions=(window.getCampaignCharacters?.()||[]).map(character=>'<option value="'+esc(character.id)+'">'+esc(character.name)+'</option>').join('');
 const heading=campaignKindLabel(kind),monsterText=monstersHere.length?monstersHere.join('\n'):'No monsters currently selected in the Monsters section.';
 let fields='';
 if(kind==='encounter')fields='<div class="campaign-field"><label>Title</label><input id="campaignManualName" maxlength="160" value="Encounter"></div><div class="campaign-field"><label>Details</label><textarea id="campaignComposerDetails" rows="5" placeholder="What happened? Monsters, outcome, discoveries or consequences…">'+esc(monsterText)+'</textarea></div>';
 else if(kind==='location'||kind==='shop'){const savedLocationOptions=savedShops.filter(isVisibleInActiveCampaign).map(place=>'<option value="'+esc(place.id)+'">'+esc(place.title)+'</option>').join('');fields='<div class="campaign-field"><label>Saved location (optional)</label><select id="campaignLinkedLocation"><option value="">Choose a saved location…</option>'+savedLocationOptions+'</select></div><div class="campaign-field"><label>Location title</label><input id="campaignManualName" maxlength="160" placeholder="e.g. The Copper Kettle"></div><div class="campaign-field" id="campaignManualLocationTypeField"><label for="campaignManualLocationType">Location type</label><select id="campaignManualLocationType"><option value="poi">Point of interest</option><option value="building">Building</option><option value="landmark">Landmark</option><option value="settlement">Settlement</option><option value="city">City</option><option value="area">Area / district</option><option value="region">Region</option><option value="realm">Realm</option><option value="shop">Shop</option><option value="tavern">Tavern</option><option value="inn">Inn</option><option value="temple">Temple</option><option value="setting">Setting</option></select></div>';}
 else if(kind==='npc')fields='<div class="campaign-field"><label>Saved Denizen (optional)</label><select id="campaignLinkedNpc"><option value="">Choose a saved Denizen or add a minor Denizen below…</option>'+savedNpcOptions+'</select></div><div class="campaign-field" id="campaignNpcManualTitle"><label>Minor Denizen</label><input id="campaignManualName" maxlength="160" placeholder="Name of an unsaved minor NPC"></div><div class="campaign-field"><label>Details</label><textarea id="campaignComposerDetails" rows="4" placeholder="What did they say? What changed? What does the party know?"></textarea></div>';
 else if(kind==='character')fields='<div class="campaign-field"><label>Adventurer</label><select id="campaignLinkedCharacter"><option value="">Choose a character…</option>'+savedCharacterOptions+'</select></div><div class="campaign-field"><label>Details</label><textarea id="campaignComposerDetails" rows="4" placeholder="Record developments, discoveries, decisions or other important notes…"></textarea></div>';
 else if(kind==='magicItem')fields='<div class="campaign-field"><label>Title</label><input id="campaignManualName" maxlength="120" placeholder="Item name" value="'+esc(preset.title||'')+'"></div><div class="campaign-field"><label>Details</label><textarea id="campaignComposerDetails" rows="5" placeholder="Rarity, properties, who received it and the story behind it…">'+esc(preset.details||'')+'</textarea></div>';
 else if(kind==='loot')fields='<div class="campaign-field"><label>Title</label><input id="campaignManualName" maxlength="160" value="'+esc(preset.title||'Treasure recovered')+'"></div><div class="campaign-field"><label>Details</label><textarea id="campaignComposerDetails" rows="5" placeholder="Record the treasure, who found it and how it was divided…">'+esc(preset.details||'')+'</textarea></div>';
 else if(kind==='weather')fields='<div class="campaign-field"><label>Title</label><select id="campaignWeatherCondition"><optgroup label="Standard weather"><option>Clear</option><option>Partly cloudy</option><option>Overcast</option><option>Showers</option><option>Foggy</option><option>Rain</option><option>Windy</option><option>Storm</option></optgroup><optgroup label="Extreme weather"><option>Dust storm</option><option>Blizzard</option><option>Tornado</option><option>Flood</option><option>Hurricane</option><option>Heat wave</option><option>Blinding fog</option><option>Wildfire</option><option>Earthquake</option><option>Hailstorm</option><option>Thunder storm</option><option>Eruption</option></optgroup></select></div><div class="campaign-field"><label>Details</label><textarea id="campaignWeatherNotes" rows="4" placeholder="Describe the conditions, impact on travel, visibility or atmosphere…"></textarea></div>';
 else if(kind==='quest')fields='<div class="campaign-field"><label>Link to an existing quest (optional)</label><select id="campaignExistingQuest"><option value="">Create a new quest</option>'+((campaignState.quests||[]).map(q=>'<option value="'+esc(q.id)+'">'+esc(q.title||'Untitled quest')+'</option>').join(''))+'</select></div><div class="campaign-field"><label>Title</label><input id="campaignManualName" maxlength="160" placeholder="e.g. Find the missing heir" autofocus></div><div class="campaign-field"><label>Details</label><textarea id="campaignComposerDetails" rows="5" placeholder="Quest information, clues, rewards, leads or anything else to remember…"></textarea></div>';
 else fields='<div class="campaign-field"><label>Title</label><input id="campaignManualName" maxlength="160" value="'+(kind==='note'?'Campaign note':'')+'"></div><div class="campaign-field"><label>Details</label><textarea id="campaignComposerDetails" class="campaign-note-details" rows="5" placeholder="Write what happened, what was discovered, decisions made, clues or anything worth remembering…"></textarea></div>';
 return '<h3>＋ '+heading+'</h3><div class="campaign-composer-grid">'+fields+'</div><div class="campaign-composer-actions"><button type="button" class="campaign-primary" data-campaign-save-event="'+kind+'" data-session-id="'+esc(sessionId)+'">Add to session</button><button type="button" data-campaign-cancel-composer>Cancel</button></div>';
}
function placeCampaignComposer(sessionId){const composer=document.getElementById('campaignComposer'),slot=document.getElementById('campaignComposerSlot-'+CSS.escape(sessionId));if(slot)slot.appendChild(composer);return composer;}
function resetCampaignComposer(){const composer=document.getElementById('campaignComposer'),board=document.querySelector('.campaign-quest-board');if(board)board.parentNode.insertBefore(composer,board);composer.hidden=true;composer.innerHTML='';composer.removeAttribute('data-time-session-id');}
function openCampaignComposer(kind,sessionId,preset={}){
 const composer=placeCampaignComposer(sessionId);composer.innerHTML=campaignComposerMarkup(kind,sessionId,preset);composer.hidden=false;composer.dataset.kind=kind;composer.dataset.sessionId=sessionId;
 composer.querySelectorAll('textarea.campaign-note-summary,textarea.campaign-note-details').forEach(campaignResizeJournalTextarea);
 const npcTitleField=composer.querySelector('#campaignNpcManualTitle');if(npcTitleField)npcTitleField.hidden=!!composer.querySelector('#campaignLinkedNpc')?.value;
 composer.scrollIntoView({behavior:'smooth',block:'nearest'});
}
function addCampaignEvent(kind,sessionId,data={}){
 const session=campaignState.sessions.find(x=>x.id===sessionId);if(!session)return;
 const minutes=Math.max(0,Math.round(Number(data.hours||0)*60)),atMinute=campaignState.clockMinute;
 session.events=session.events||[];
 const event={id:campaignId(),kind,title:data.title||campaignKindLabel(kind),summary:data.summary||'',details:data.details||'',linkedId:data.linkedId||null,linkedType:data.linkedType||null,locationType:data.locationType||null,linkedQuestId:data.linkedQuestId||null,atMinute,advanceMinutes:minutes};session.events.unshift(event);
 if(kind==='quest'){if(event.linkedQuestId){const quest=(campaignState.quests||[]).find(q=>q.id===event.linkedQuestId);if(quest){event.title=quest.title;event.summary='';event.details=campaignQuestDetails(quest);event.status=quest.status||'active';}}else{const quest=addCampaignQuest(event.title,[event.summary,event.details].filter(Boolean).join('\n\n'),session.id,event.id);event.linkedQuestId=quest.id;event.summary='';}}
 campaignState.clockMinute+=minutes;saveCampaign();resetCampaignComposer();renderCampaign();
}
function createCampaignSession(){
 const calendar=campaignState.calendarStart;if(!calendar||!Number.isInteger(Number(calendar.month))||!Number.isInteger(Number(calendar.day))||Number(calendar.day)<1){alert('Choose the campaign start year, month and day from the D&D calendar before creating a session.');return;}
 const previousSession=campaignState.sessions[0]||null;
 let startMinute=campaignState.clockMinute,inheritedWeather='';
 if(previousSession){
  const previousEndMinute=(previousSession.events||[]).reduce((end,event)=>Math.max(end,Number(event.atMinute||0)+Number(event.advanceMinutes||0)),Number(previousSession.startMinute||0));
  startMinute=previousEndMinute;
  const previousWeather=(previousSession.events||[]).map((event,index)=>({...event,_index:index})).filter(event=>event.kind==='weather'&&Number(event.atMinute||0)<=previousEndMinute).sort((a,b)=>Number(b.atMinute||0)-Number(a.atMinute||0)||a._index-b._index)[0];
  inheritedWeather=String(previousWeather?.title||previousSession.weather||'');
  campaignState.clockMinute=startMinute;
 }
 const createdAt=new Date(),session={id:campaignId(),number:campaignState.sessions.length+1,title:'Session '+(campaignState.sessions.length+1),startMinute,weather:inheritedWeather,dreams:'',nextTime:'',events:[],createdAt:createdAt.toISOString(),createdLabel:createdAt.toLocaleDateString()};
 campaignState.sessions.unshift(session);saveCampaign();renderCampaign();
 const card=document.querySelector('[data-campaign-session="'+CSS.escape(session.id)+'"]');if(card){card.classList.add('campaign-session--entering');card.scrollIntoView({behavior:'smooth',block:'start'});}
}
function campaignAdvanceTime(hours,note,kind='time',sessionId=null){
 const minutes=Math.max(0,Math.round(Number(hours||0)*60));if(!minutes)return;
 const session=campaignState.sessions.find(x=>x.id===sessionId)||campaignCurrentSession();if(!session){alert('Create a session before advancing campaign time.');return;}
 addCampaignEvent(kind,session.id,{title:kind==='rest'?'Long rest':'Time passes',summary:'',details:note||'',hours:minutes/60});
}
document.getElementById('campaignEditDetails').addEventListener('click',()=>{const editor=document.getElementById('campaignDetailsEditor'),button=document.getElementById('campaignEditDetails');editor.hidden=false;button.hidden=true;button.setAttribute('aria-expanded','true');if(!editor.hidden)document.getElementById('campaignName').focus();});
document.getElementById('saveCampaignDetails').addEventListener('click',()=>{saveCampaign();const editor=document.getElementById('campaignDetailsEditor'),button=document.getElementById('campaignEditDetails');editor.hidden=true;button.hidden=false;button.setAttribute('aria-expanded','false');button.textContent='✎ Edit';});
document.getElementById('campaignName').addEventListener('input',event=>{campaignState.name=event.target.value;saveCampaign();renderCampaignTabs();refreshHomeBadges();});
document.getElementById('campaignTabs').addEventListener('change',event=>{if(event.target.id!=='campaignSelector')return;if(event.target.value==='__create_new_campaign__'){createCampaign();renderCampaignTabs();return;}switchCampaign(event.target.value);});

document.getElementById('deleteCampaign').addEventListener('click',deleteCampaign);
document.getElementById('addCampaignQuest').addEventListener('click',()=>{const form=document.getElementById('campaignQuestComposer');form.hidden=!form.hidden;if(!form.hidden){form.scrollIntoView({behavior:'smooth',block:'nearest'});document.getElementById('campaignNewQuestTitle').focus();}});
document.getElementById('cancelCampaignQuest').addEventListener('click',()=>{document.getElementById('campaignQuestComposer').hidden=true;});
document.getElementById('saveCampaignQuest').addEventListener('click',()=>{const title=document.getElementById('campaignNewQuestTitle').value.trim();if(!title){alert('Give the quest a title first.');document.getElementById('campaignNewQuestTitle').focus();return;}addCampaignQuest(title,document.getElementById('campaignNewQuestDetails').value);document.getElementById('campaignNewQuestTitle').value='';document.getElementById('campaignNewQuestDetails').value='';document.getElementById('campaignQuestComposer').hidden=true;});
document.getElementById('campaignQuestList').addEventListener('click',event=>{const edit=event.target.closest('[data-campaign-quest-edit]');if(edit){event.preventDefault();event.stopPropagation();const card=edit.closest('.campaign-quest-card'),details=card?.querySelector('.campaign-quest-details'),editor=card?.querySelector('[data-campaign-quest-title-editor]'),input=card?.querySelector('[data-campaign-quest-title-input]');if(details)details.open=true;if(editor)editor.hidden=false;if(input){input.focus();input.select();}return;}const saveTitle=event.target.closest('[data-campaign-quest-title-save]');if(saveTitle){const id=saveTitle.dataset.campaignQuestTitleSave,quest=campaignState.quests.find(q=>q.id===id),input=document.querySelector('[data-campaign-quest-title-input="'+CSS.escape(id)+'"]'),title=input?.value.trim();if(!quest)return;if(!title){alert('Give the quest a title first.');input?.focus();return;}quest.title=title;campaignState.sessions.forEach(session=>(session.events||[]).forEach(entry=>{if(entry.linkedQuestId===id||entry.id===quest.sourceEventId)entry.title=title;}));saveCampaign();renderCampaignQuests();return;}const cancelTitle=event.target.closest('[data-campaign-quest-title-cancel]');if(cancelTitle){const card=cancelTitle.closest('.campaign-quest-card'),editor=card?.querySelector('[data-campaign-quest-title-editor]');if(editor)editor.hidden=true;return;}const remove=event.target.closest('[data-campaign-quest-remove]');if(!remove)return;const quest=campaignState.quests.find(q=>q.id===remove.dataset.campaignQuestRemove);if(!quest||!confirm('Remove “'+(quest.title||'this quest')+'” from the quest board and its original session entry?'))return;campaignState.sessions.forEach(session=>{session.events=(session.events||[]).filter(entry=>entry.linkedQuestId!==quest.id&&entry.id!==quest.sourceEventId);});campaignState.quests=campaignState.quests.filter(q=>q.id!==quest.id);saveCampaign();renderCampaign();});
document.getElementById('campaignQuestList').addEventListener('input',event=>{const field=event.target.dataset.campaignQuestField;if(field!=='details')return;const quest=campaignState.quests.find(q=>q.id===event.target.dataset.questId);if(!quest)return;quest.details=event.target.value;campaignState.sessions.forEach(session=>(session.events||[]).forEach(entry=>{if(entry.linkedQuestId===quest.id||entry.id===quest.sourceEventId){entry.summary=quest.details;entry.details='';}}));saveCampaign();});
document.getElementById('campaignQuestList').addEventListener('change',event=>{const field=event.target.dataset.campaignQuestField;if(field!=='status')return;const quest=campaignState.quests.find(q=>q.id===event.target.dataset.questId);if(!quest)return;quest.status=event.target.value;campaignState.sessions.forEach(session=>(session.events||[]).forEach(entry=>{if(entry.linkedQuestId===quest.id||entry.id===quest.sourceEventId)entry.status=quest.status;}));saveCampaign();renderCampaignQuests();});
const campaignMonthNames=['Hammer','Midwinter','Alturiak','Ches','Tarsakh','Greengrass','Mirtul','Kythorn','Flamerule','Midsummer','Shieldmeet','Eleasis','Eleint','Highharvestide','Marpenoth','Uktar','Feast of the Moon','Nightal'];
document.getElementById('campaignYear').addEventListener('change',()=>{campaignState.calendarStart.year=Math.max(1,Number(document.getElementById('campaignYear').value)||1492);saveCampaign();renderCampaign();});
document.getElementById('campaignMonth').addEventListener('change',e=>{campaignState.calendarStart.month=campaignMonthNames.indexOf(e.target.value);campaignState.calendarStart.day=null;saveCampaign();renderCampaign();});
document.getElementById('campaignDay').addEventListener('change',e=>{campaignState.calendarStart.day=e.target.value?Math.max(1,Math.min(30,Number(e.target.value))):null;saveCampaign();renderCampaign();});
document.getElementById('newCampaignSession').addEventListener('click',createCampaignSession);
document.getElementById('campaignComposer').addEventListener('change',event=>{
 const npcSelect=event.target.closest('#campaignLinkedNpc');if(npcSelect){const titleField=document.getElementById('campaignNpcManualTitle');if(titleField)titleField.hidden=!!npcSelect.value;}
});
document.getElementById('campaignComposer').addEventListener('click',event=>{
 if(event.target.closest('[data-campaign-cancel-composer]')){resetCampaignComposer();return;}
 const chooseLongRest=event.target.closest('#campaignChooseLongRest');if(chooseLongRest){const composer=document.getElementById('campaignComposer');composer.innerHTML='<h3>☾ Long rest</h3><div class="campaign-composer-grid"><div class="campaign-field"><label for="campaignRestHours">Rest duration</label><select id="campaignRestHours"><option value="6">6 hours</option><option value="7">7 hours</option><option value="8" selected>8 hours</option></select></div><div class="campaign-field"><label for="campaignRestFinish">Wake-up time (optional)</label><select id="campaignRestFinish"><option value="duration">Use selected rest duration</option><option value="480">Dawn · 08:00</option><option value="720">Midday · 12:00</option><option value="1080">Evening · 18:00</option><option value="0">Midnight · 00:00</option></select><small class="campaign-field-hint">Wake-up times must be at least 6 hours away. If you choose a later time, the clock advances to that time, even if the party rests longer than 8 hours.</small></div></div><div class="campaign-field"><label for="campaignRestDetails">Details (optional)</label><textarea id="campaignRestDetails" rows="2" placeholder="Dreams, watches, interruptions, events during the rest…"></textarea></div><div class="campaign-composer-actions"><button type="button" class="campaign-primary" id="campaignSaveRest">Finish long rest</button><button type="button" data-campaign-cancel-composer>Cancel</button></div>';return;}
 const chooseShortRest=event.target.closest('#campaignChooseShortRest');if(chooseShortRest){const sessionId=document.getElementById('campaignComposer').dataset.timeSessionId;addCampaignEvent('rest',sessionId,{title:'Short rest',details:'The party takes a short rest.',hours:10/60});return;}
 const timeAdjust=event.target.closest('[data-campaign-time-adjust]');if(timeAdjust){const composer=document.getElementById('campaignComposer'),currentMinute=Number(campaignState.clockMinute)||0,targetMinute=Math.max(currentMinute,Number(composer.dataset.targetMinute)||currentMinute)+Number(timeAdjust.dataset.campaignTimeAdjust);composer.dataset.targetMinute=String(targetMinute);const target=document.getElementById('campaignTimeTarget'),save=document.getElementById('campaignSaveTime');if(target)target.textContent=campaignTime(targetMinute).label;if(save)save.disabled=targetMinute<=currentMinute;return;}
 const timeSave=event.target.closest('#campaignSaveTime');if(timeSave){const composer=document.getElementById('campaignComposer'),currentMinute=Number(campaignState.clockMinute)||0,targetMinute=Math.max(currentMinute,Number(composer.dataset.targetMinute)||currentMinute),minutes=targetMinute-currentMinute,note=document.getElementById('campaignTimeNote').value.trim();if(minutes<=0)return;campaignAdvanceTime(minutes/60,note,'time',composer.dataset.timeSessionId);return;}
 const restSave=event.target.closest('#campaignSaveRest');if(restSave){const mode=document.getElementById('campaignRestFinish').value,sessionId=document.getElementById('campaignComposer').dataset.timeSessionId;let hours=Number(document.getElementById('campaignRestHours').value)||8;if(mode!=='duration'){const target=Number(mode),now=((campaignState.clockMinute%1440)+1440)%1440,delta=(target-now+1440)%1440;hours=(delta||1440)/60;if(hours<6){alert('That wake-up time is less than 6 hours away. Choose a later wake-up time, or use the duration option.');return;}}const note=document.getElementById('campaignRestDetails')?.value.trim()||'The party takes a long rest.';campaignAdvanceTime(hours,note,'rest',sessionId);return;}
 const save=event.target.closest('[data-campaign-save-event]');if(!save)return;
 const kind=save.dataset.campaignSaveEvent,sessionId=save.dataset.sessionId;let title=campaignKindLabel(kind),summary='',details='',hours=0,linkedId=null,linkedType=null,locationType=null;
 if(kind==='encounter'){title=document.getElementById('campaignManualName').value.trim()||'Encounter';details=document.getElementById('campaignComposerDetails').value.trim();}
 else if(kind==='location'||kind==='shop'){const id=document.getElementById('campaignLinkedLocation')?.value||'',place=savedShops.find(x=>x.id===id),manual=document.getElementById('campaignManualName').value.trim();title=place?.title||manual||'Unnamed location';linkedId=place?.id||null;linkedType=place?.locationType||null;locationType=place?null:(document.getElementById('campaignManualLocationType')?.value||'poi');details='';}
  else if(kind==='npc'){const id=document.getElementById('campaignLinkedNpc').value,npc=npcState.saved.find(x=>x.id===id),manual=document.getElementById('campaignManualName').value.trim();title=npc?.name||manual||'Minor NPC';linkedId=npc?.id||null;linkedType=npc?'npc':null;details=document.getElementById('campaignComposerDetails').value.trim();if(npc)details=[[(npc.race||''),(npc.occupation||''),(npc.background||''),(npc.secret?'Secret: '+npc.secret:'')].filter(Boolean).join('\n'),details].filter(Boolean).join('\n\n');}
 else if(kind==='character'){const id=document.getElementById('campaignLinkedCharacter')?.value||'',character=(window.getCampaignCharacters?.()||[]).find(x=>x.id===id);if(!character){alert('Select a character first.');document.getElementById('campaignLinkedCharacter')?.focus();return;}title=character.name;linkedId=character.id;linkedType='character';details=document.getElementById('campaignComposerDetails').value.trim();}
 else if(kind==='magicItem'){title=document.getElementById('campaignManualName').value.trim()||'Unnamed magical item';details=document.getElementById('campaignComposerDetails').value.trim();}
 else if(kind==='loot'){title=document.getElementById('campaignManualName').value.trim()||'Treasure recovered';details=document.getElementById('campaignComposerDetails').value.trim();}
 else if(kind==='weather'){title=document.getElementById('campaignWeatherCondition').value;details=document.getElementById('campaignWeatherNotes').value.trim();}
 else if(kind==='quest'){const existingQuestId=document.getElementById('campaignExistingQuest')?.value||'',existingQuest=(campaignState.quests||[]).find(q=>q.id===existingQuestId);if(existingQuest){title=existingQuest.title;details=campaignQuestDetails(existingQuest);linkedId=existingQuest.id;linkedType='campaignQuest';}else{title=document.getElementById('campaignManualName').value.trim()||'Untitled quest';details=document.getElementById('campaignComposerDetails').value.trim();}}
 else{title=document.getElementById('campaignManualName')?.value.trim()||'Campaign note';details=document.getElementById('campaignComposerDetails')?.value.trim()||'';}
 addCampaignEvent(kind,sessionId,{title,summary,details,hours,linkedId,linkedType,locationType,linkedQuestId:kind==='quest'&&linkedType==='campaignQuest'?linkedId:null});const c=document.getElementById('campaignComposer');c.hidden=true;c.innerHTML='';
});

document.getElementById('campaignComposer').addEventListener('change',event=>{if(event.target.id==='campaignLinkedLocation'){const place=savedShops.find(item=>item.id===event.target.value),title=document.getElementById('campaignManualName'),typeField=document.getElementById('campaignManualLocationTypeField');if(place&&title)title.value=place.title;if(typeField)typeField.hidden=!!place;}});
document.getElementById('campaignComposer').addEventListener('input',event=>{
 if(event.target.matches('textarea.campaign-note-summary,textarea.campaign-note-details'))campaignResizeJournalTextarea(event.target);
});
document.getElementById('campaignSessions').addEventListener('keydown',event=>{const stop=event.target.closest('.campaign-encounter-stop[data-campaign-encounter-toggle],.campaign-rest-stop[data-campaign-rest-toggle]');if(stop&&!event.target.closest('[data-campaign-delete-event]')&&(event.key==='Enter'||event.key===' ')){event.preventDefault();stop.click();}});
document.getElementById('campaignSessions').addEventListener('toggle',event=>{
 if(event.target.matches('.campaign-event')&&event.target.open)event.target.querySelectorAll('.campaign-event-edit textarea').forEach(campaignResizeJournalTextarea);
},true);
document.getElementById('campaignSessions').addEventListener('input',event=>{
 const sessionId=event.target.dataset.sessionId,session=campaignState.sessions.find(x=>x.id===sessionId);if(!session)return;
 const field=event.target.dataset.campaignSessionField;if(field){session[field]=event.target.value;saveCampaign();return;}
 const eventField=event.target.dataset.campaignEventField;if(eventField){const entry=(session.events||[]).find(x=>x.id===event.target.dataset.eventId);if(entry){
  entry[eventField]=event.target.value;
  const encounterRoute=event.target.closest('.campaign-encounter-route');if(encounterRoute&&entry.kind==='encounter'&&eventField==='title'){const ink=encounterRoute.querySelector('.campaign-encounter-ink');if(ink)ink.textContent=entry.title||'Encounter';}if(encounterRoute&&entry.kind==='encounter'&&eventField==='details'&&event.target.matches('textarea'))campaignResizeJournalTextarea(event.target);const eventCard=event.target.closest('.campaign-journal-entry'),eventSummary=eventCard?.querySelector('.campaign-event-summary');
  const route=event.target.closest('.campaign-location-route,.campaign-encounter-route,.campaign-rest-route,.campaign-time-passage');
  if(route&&eventField==='title'){const popupTitle=route.querySelector('.campaign-route-info>strong');if(popupTitle)popupTitle.textContent=entry.title||campaignKindLabel(entry.kind);const ink=route.querySelector('.campaign-location-ink,.campaign-encounter-ink');if(ink)ink.textContent=entry.title||campaignKindLabel(entry.kind);const restInk=route.querySelector('.campaign-rest-ink');if(restInk&&restInk.firstChild)restInk.firstChild.nodeValue=(entry.title||campaignKindLabel(entry.kind))+' ';}
  if(route&&eventField==='details'&&event.target.matches('textarea'))campaignResizeJournalTextarea(event.target);

  if(eventSummary){
   if(eventField==='title'){if(entry.kind==='note')entry.summary='';const heading=eventSummary.querySelector('strong');if(heading)heading.textContent=entry.title||campaignKindLabel(entry.kind);const popupTitle=eventCard?.querySelector('.campaign-journal-info-title');if(popupTitle)popupTitle.textContent=entry.title||campaignKindLabel(entry.kind);const toggle=eventCard?.querySelector('.campaign-journal-stop');if(toggle)toggle.setAttribute('aria-label','Show '+campaignKindLabel(entry.kind).toLowerCase()+' details for '+(entry.title||campaignKindLabel(entry.kind)));}
   if(eventField==='details'){
    entry.summary='';
    if(event.target.matches('textarea'))campaignResizeJournalTextarea(event.target);
    const preview=campaignEventPreview(entry),small=eventSummary.querySelector('small');
    if(small){const statusBadge=small.querySelector('.campaign-quest-status');if(statusBadge){statusBadge.textContent=campaignQuestStatusLabel(entry.status||'active');if(statusBadge.nextSibling)statusBadge.nextSibling.textContent=preview?' · '+preview:'';}else small.textContent=preview;}const popupDetails=eventCard?.querySelector('.campaign-journal-info .campaign-note-details');if(popupDetails)popupDetails.value=entry.details||'';
   }
  }
  if(entry.kind==='quest'){const quest=campaignState.quests.find(q=>q.id===entry.linkedQuestId||q.sourceEventId===entry.id);if(quest){if(eventField==='title')quest.title=entry.title;if(eventField==='details')quest.details=entry.details;if(eventField==='status')quest.status=entry.status;}}
  saveCampaign();if(entry.kind==='quest')renderCampaignQuests();
 }}
});
document.getElementById('campaignSessions').addEventListener('change',event=>{const field=event.target.dataset.campaignEventField;if(field!=='status')return;const session=campaignState.sessions.find(x=>x.id===event.target.dataset.sessionId);const entry=session?.events?.find(x=>x.id===event.target.dataset.eventId);if(!entry)return;const quest=campaignState.quests.find(q=>q.id===entry.linkedQuestId||q.sourceEventId===entry.id);if(quest){quest.status=event.target.value;saveCampaign();renderCampaignQuests();}});
document.getElementById('campaignSessions').addEventListener('click',event=>{
 const addToggle=event.target.closest('[data-campaign-add-toggle]');if(addToggle){const menu=addToggle.nextElementSibling,opening=menu.hidden;document.querySelectorAll('.campaign-add-entry-menu').forEach(item=>item.hidden=true);document.querySelectorAll('[data-campaign-add-toggle]').forEach(item=>item.setAttribute('aria-expanded','false'));menu.hidden=!opening;addToggle.setAttribute('aria-expanded',String(opening));return;}
 const timeButton=event.target.closest('[data-campaign-session-time]');if(timeButton){const menu=timeButton.closest('.campaign-add-entry-menu'),trigger=menu?.previousElementSibling;if(menu)menu.hidden=true;if(trigger)trigger.setAttribute('aria-expanded','false');const sessionId=timeButton.dataset.sessionId,kind=timeButton.dataset.campaignSessionTime,composer=placeCampaignComposer(sessionId);composer.dataset.timeSessionId=sessionId;if(kind==='rest'){composer.innerHTML='<h3>☾ Rest</h3><p>Choose how the party rests.</p><div class="campaign-composer-actions campaign-rest-choices"><button type="button" class="campaign-primary" id="campaignChooseLongRest">☾ Long rest</button><button type="button" class="campaign-primary" id="campaignChooseShortRest">◷ Short rest · 10 minutes</button><button type="button" data-campaign-cancel-composer>Cancel</button></div>';}else{const currentMinute=Number(campaignState.clockMinute)||0,currentLabel=campaignTime(currentMinute).label;composer.dataset.targetMinute=String(currentMinute);composer.innerHTML='<h3>＋ Time passed</h3><div class="campaign-time-adjuster"><div class="campaign-time-readout"><span>Current time</span><strong>'+esc(currentLabel)+'</strong></div><div class="campaign-time-readout campaign-time-target"><span>Advance to</span><strong id="campaignTimeTarget">'+esc(currentLabel)+'</strong></div><div class="campaign-time-adjust-controls" aria-label="Adjust destination time"><button type="button" data-campaign-time-adjust="-60" aria-label="Go back one hour">−1 hr</button><button type="button" data-campaign-time-adjust="-10" aria-label="Go back ten minutes">−10 min</button><button type="button" data-campaign-time-adjust="10" aria-label="Advance ten minutes">＋10 min</button><button type="button" data-campaign-time-adjust="60" aria-label="Advance one hour">＋1 hr</button></div></div><div class="campaign-field"><label for="campaignTimeNote">Details (optional)</label><input id="campaignTimeNote" placeholder="Travel, research, waiting, crafting…"></div><div class="campaign-composer-actions"><button type="button" class="campaign-primary" id="campaignSaveTime" disabled>Advance clock</button><button type="button" data-campaign-cancel-composer>Cancel</button></div>';}composer.hidden=false;composer.scrollIntoView({behavior:'smooth',block:'nearest'});return;}
 const journalToggle=event.target.closest('[data-campaign-journal-toggle]');
 if(journalToggle){const entry=journalToggle.closest('.campaign-journal-entry'),panel=entry?.querySelector('.campaign-journal-info');if(panel){panel.hidden=!panel.hidden;journalToggle.setAttribute('aria-expanded',String(!panel.hidden));scheduleCampaignJournalRoutes();}return;}
 const locationToggle=event.target.closest('[data-campaign-location-toggle]');if(locationToggle){const route=locationToggle.closest('.campaign-location-route'),panel=route?.querySelector('.campaign-route-info');if(panel){panel.hidden=!panel.hidden;route.querySelectorAll('[data-campaign-location-toggle]').forEach(toggle=>toggle.setAttribute('aria-expanded',String(!panel.hidden)));}return;}
 const encounterStop=event.target.closest('.campaign-encounter-stop[data-campaign-encounter-toggle]');if(encounterStop&&!event.target.closest('[data-campaign-delete-event]')){const panel=encounterStop.closest('.campaign-encounter-route')?.querySelector('.campaign-route-info');if(panel){panel.hidden=!panel.hidden;encounterStop.setAttribute('aria-expanded',String(!panel.hidden));}return;}
 const restToggle=event.target.closest('.campaign-rest-stop[data-campaign-rest-toggle]');if(restToggle&&!event.target.closest('[data-campaign-delete-event]')){const panel=restToggle.closest('.campaign-rest-route')?.querySelector('.campaign-route-info');if(panel){panel.hidden=!panel.hidden;restToggle.setAttribute('aria-expanded',String(!panel.hidden));}return;} 
 const timeToggle=event.target.closest('.campaign-time-stop[data-campaign-time-toggle]');if(timeToggle&&!event.target.closest('[data-campaign-delete-event]')){const panel=timeToggle.closest('.campaign-time-passage')?.querySelector('.campaign-route-info');if(panel){panel.hidden=!panel.hidden;timeToggle.setAttribute('aria-expanded',String(!panel.hidden));}return;} 
 const linked=event.target.closest('[data-campaign-open-linked]');if(linked){if(linked.dataset.campaignOpenLinked==='npc')openSavedNpcById(linked.dataset.linkedId);else if(linked.dataset.campaignOpenLinked==='location')openSavedLocationById(linked.dataset.linkedId);else if(linked.dataset.campaignOpenLinked==='character')window.openCampaignCharacter?.(linked.dataset.linkedId);return;}
 const add=event.target.closest('[data-campaign-add]');if(add){const menu=add.closest('.campaign-add-entry-menu'),trigger=menu?.previousElementSibling;if(menu)menu.hidden=true;if(trigger)trigger.setAttribute('aria-expanded','false');openCampaignComposer(add.dataset.campaignAdd,add.dataset.sessionId);return;}
 const delEvent=event.target.closest('[data-campaign-delete-event]');if(delEvent){const session=campaignState.sessions.find(x=>x.id===delEvent.dataset.sessionId);if(session){const entry=(session.events||[]).find(x=>x.id===delEvent.dataset.campaignDeleteEvent);if(entry?.kind==='quest'&&entry.linkedQuestId){const quest=campaignState.quests.find(q=>q.id===entry.linkedQuestId);if(quest?.sourceEventId===entry.id)campaignState.quests=campaignState.quests.filter(q=>q.id!==quest.id);}session.events=session.events.filter(x=>x.id!==delEvent.dataset.campaignDeleteEvent);saveCampaign();renderCampaign();}return;}
 const delSession=event.target.closest('[data-campaign-delete-session]');if(delSession&&confirm('Delete this session and all its entries?')){const removedId=delSession.dataset.campaignDeleteSession;campaignState.quests=(campaignState.quests||[]).filter(q=>q.sourceSessionId!==removedId);campaignState.sessions=campaignState.sessions.filter(x=>x.id!==removedId);campaignState.sessions.forEach((x,i)=>x.number=campaignState.sessions.length-i);saveCampaign();renderCampaign();}
});
document.getElementById('campaignSessions').addEventListener('keydown',event=>{
 const journal=event.target.closest('.campaign-journal-stop[data-campaign-journal-toggle]');if(journal&&['Enter',' '].includes(event.key)){event.preventDefault();journal.click();return;}
 const toggle=event.target.closest('.campaign-time-stop[data-campaign-time-toggle]');
 if(!toggle||!['Enter',' '].includes(event.key))return;
 event.preventDefault();toggle.click();
});
renderCampaign();

