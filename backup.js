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
 encounters:SAVED_ENCOUNTERS_KEY,
 planner:'dm-companion-campaign-planner-v1',
 sourcebooks:'dm-companion-story-sourcebooks-v1',
 party:'dm-companion-party-config-v1'
};
function readBackupData(){
 const read=(key,fallback)=>DMStorage.read(key,fallback);
 return {
  players:read(APP_STORAGE_KEYS.players,{players:[],activeId:null}),
  campaign:read(APP_STORAGE_KEYS.campaign,{campaigns:[],activeCampaignId:null}),
  shops:read(APP_STORAGE_KEYS.shops,[]),
  npcs:read(APP_STORAGE_KEYS.npcs,{saved:[]}),
  spells:read(APP_STORAGE_KEYS.spells,{favourites:[],groups:[]}),
  items:read(APP_STORAGE_KEYS.items,{favourites:[]}),
  recent:read(APP_STORAGE_KEYS.recent,[]),
  encounters:read(APP_STORAGE_KEYS.encounters,[]),
  planner:read(APP_STORAGE_KEYS.planner,{chapters:[],events:[],stories:[],soloAdventures:[],soloProgress:{},soloSettings:{diceMode:'automatic',concealedOutcomes:false}}),
  sourcebooks:read(APP_STORAGE_KEYS.sourcebooks,[]),
  party:read(APP_STORAGE_KEYS.party,{members:Array.from({length:4},(_,i)=>({name:'Character '+(i+1),level:5}))})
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

function clearAppData(){
 const warning='WARNING: This will permanently delete all Dungeon Master’s Toolkit data saved in this browser, including campaigns and session notes, Adventure Library stories, Solo Adventure progress, earlier story chapters and events, imported private sourcebooks, player characters, encounters and party settings, NPCs, locations, spell collections, magical item favourites and recent monsters. This cannot be undone. Export a backup first if you may want any of this data later.\n\nAre you sure you want to clear all app data?';
 if(!confirm(warning))return;
 const failed=Object.values(APP_STORAGE_KEYS).filter(key=>!DMStorage.remove(key));
 if(failed.length){
  document.getElementById('dataToolsStatus').textContent='Some data could not be cleared. Please check browser storage settings and try again.';
  alert('Unable to clear all app data. No page reload was performed.');
  return;
 }
 document.getElementById('dataToolsStatus').textContent='All app data cleared. Reloading the toolkit…';
 location.reload();
}
function validateAppBackup(backup){
 if(!backup||backup.app!==APP_BACKUP_NAME||backup.version!==APP_BACKUP_VERSION||!backup.data||typeof backup.data!=='object')throw new Error('This file is not a recognised Dungeon Master’s Toolkit backup, or its version is not supported.');
 const d=backup.data;
 if(!Array.isArray(d.shops)||!d.npcs||!Array.isArray(d.npcs.saved)||!d.spells||!Array.isArray(d.spells.favourites)||!Array.isArray(d.spells.groups)||!d.items||!Array.isArray(d.items.favourites)||!Array.isArray(d.recent))throw new Error('The backup is missing required data or contains an invalid structure.');
 if(d.campaign!==undefined&&(!d.campaign||typeof d.campaign!=='object'||(Array.isArray(d.campaign.campaigns)?(!d.campaign.campaigns.every(c=>c&&typeof c==='object'&&Array.isArray(c.sessions)&&Number.isFinite(c.clockMinute))||d.campaign.campaigns.length>200):(!Array.isArray(d.campaign.sessions)||!Number.isFinite(d.campaign.clockMinute)||d.campaign.sessions.length>2000))))throw new Error('The campaign journal in this backup is invalid.');
 if(d.shops.length>5000||d.npcs.saved.length>5000||d.spells.favourites.length>5000||d.spells.groups.length>5000||d.items.favourites.length>5000||d.recent.length>100)throw new Error('The backup contains an unexpectedly large amount of data.');
 if(!d.shops.every(x=>x&&typeof x==='object')||!d.npcs.saved.every(x=>x&&typeof x==='object'&&typeof x.id==='string')||!d.spells.groups.every(x=>x&&typeof x==='object'))throw new Error('Some saved records in this backup are invalid.');
 if(d.encounters!==undefined&&(!Array.isArray(d.encounters)||d.encounters.length>2000||!d.encounters.every(x=>x&&typeof x.id==='string'&&typeof x.name==='string'&&Array.isArray(x.monsters))))throw new Error('The saved encounters in this backup are invalid.');
 if(d.sourcebooks!==undefined&&(!Array.isArray(d.sourcebooks)||d.sourcebooks.length>100||!d.sourcebooks.every(x=>x&&typeof x.id==='string'&&typeof x.title==='string'&&typeof x.content==='string')||d.sourcebooks.some(x=>x.content.length>8*1024*1024)))throw new Error('The sourcebook library in this backup is invalid.');
 if(d.planner!==undefined){
  const p=d.planner,record=x=>x&&typeof x==='object'&&!Array.isArray(x);
  if(!record(p)||!Array.isArray(p.chapters)||!Array.isArray(p.events)||p.chapters.length>5000||p.events.length>10000||!p.chapters.every(x=>record(x)&&typeof x.id==='string'&&typeof x.title==='string')||!p.events.every(x=>record(x)&&typeof x.id==='string'&&typeof x.title==='string'))throw new Error('The Campaign Planner data in this backup is invalid.');
  if(p.stories!==undefined&&(!Array.isArray(p.stories)||p.stories.length>5000||!p.stories.every(x=>record(x)&&typeof x.id==='string'&&typeof x.title==='string'&&(x.sections===undefined||Array.isArray(x.sections)))))throw new Error('The Adventure Library stories in this backup are invalid.');
  if(p.soloAdventures!==undefined&&(!Array.isArray(p.soloAdventures)||p.soloAdventures.length>500||!p.soloAdventures.every(x=>record(x)&&typeof x.id==='string'&&typeof x.title==='string'&&(x.steps===undefined||Array.isArray(x.steps))&&(x.steps||[]).length<=1000)))throw new Error('The Solo Adventures in this backup are invalid.');
  if(p.soloProgress!==undefined&&(!record(p.soloProgress)||Object.keys(p.soloProgress).length>500||!Object.values(p.soloProgress).every(x=>record(x)&&(x.stepId===undefined||typeof x.stepId==='string')&&(x.status===undefined||['in-progress','completed'].includes(x.status))&&(x.history===undefined||Array.isArray(x.history)))))throw new Error('The Solo Adventure progress in this backup is invalid.');
   if(p.soloSettings!==undefined&&(!record(p.soloSettings)||!['automatic','manual'].includes(p.soloSettings.diceMode)||typeof p.soloSettings.concealedOutcomes!=='boolean'))throw new Error('The Solo Adventure play preferences in this backup are invalid.');
 }
 if(d.party!==undefined&&(!d.party||typeof d.party!=='object'||Array.isArray(d.party)||!Array.isArray(d.party.members)||d.party.members.length>12||!d.party.members.every(m=>m&&typeof m==='object'&&!Array.isArray(m)&&Number.isInteger(Number(m.level))&&Number(m.level)>=1&&Number(m.level)<=20&&(m.name===undefined||typeof m.name==='string'))))throw new Error('The party configuration in this backup is invalid.');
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
   if(!confirm('Import this backup and replace the saved campaigns, Adventure Library stories, Solo Adventure progress, earlier Campaign Planner chapters and events, imported sourcebooks, party settings (when included), NPCs, shops, spell collections, magical item favourites and recent monsters on this device? Export your current data first if you want to keep it.'))return;
   const values={
    [APP_STORAGE_KEYS.campaign]:JSON.stringify(data.campaign||{campaigns:[],activeCampaignId:null}),
    [APP_STORAGE_KEYS.shops]:JSON.stringify(data.shops),
    [APP_STORAGE_KEYS.npcs]:JSON.stringify({saved:data.npcs.saved}),
    [APP_STORAGE_KEYS.spells]:JSON.stringify({favourites:data.spells.favourites,groups:data.spells.groups}),
    [APP_STORAGE_KEYS.players]:JSON.stringify(data.players||{players:[],activeId:null}),
    [APP_STORAGE_KEYS.items]:JSON.stringify({favourites:data.items.favourites}),
    [APP_STORAGE_KEYS.recent]:JSON.stringify(data.recent),
    [APP_STORAGE_KEYS.encounters]:JSON.stringify(data.encounters||[]),
    [APP_STORAGE_KEYS.planner]:JSON.stringify(data.planner||{chapters:[],events:[],stories:[],soloAdventures:[],soloProgress:{},soloSettings:{diceMode:'automatic',concealedOutcomes:false}}),
    [APP_STORAGE_KEYS.sourcebooks]:JSON.stringify(data.sourcebooks||[])
   };
   // Version-1 backups created before party support have no party field; preserve the current party in that case.
   if(data.party!==undefined)values[APP_STORAGE_KEYS.party]=JSON.stringify(data.party);
   const previous={};Object.values(APP_STORAGE_KEYS).forEach(key=>previous[key]=DMStorage.readRaw(key));
   try{Object.entries(values).forEach(([key,value])=>{if(!DMStorage.writeRaw(key,value))throw new Error('Storage write failed for '+key);});}
   catch(error){Object.entries(previous).forEach(([key,value])=>{if(value===null)DMStorage.remove(key);else DMStorage.writeRaw(key,value);});throw error;}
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
});
document.getElementById('exportAppData').addEventListener('click',exportAppData);
document.getElementById('clearAppData').addEventListener('click',clearAppData);
document.getElementById('importAppData').addEventListener('click',()=>document.getElementById('importAppDataFile').click());
document.getElementById('importAppDataFile').addEventListener('change',event=>restoreAppData(event.target.files&&event.target.files[0]));