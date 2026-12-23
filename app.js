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

function campaignChoicesHtml(selected='all',id='campaignVisibility'){
 let library={campaigns:[]};const x=DMStorage.read('dm-companion-campaign-journal-v1',null);if(x&&Array.isArray(x.campaigns))library=x;else if(x&&x.id)library={campaigns:[x]};
 const campaigns=Array.isArray(library.campaigns)?library.campaigns:[];
 return '<div class="campaign-visibility-field"><label for="'+esc(id)+'">Campaign visibility</label><select id="'+esc(id)+'" data-campaign-visibility><option value="all"'+(selected==='all'?' selected':'')+'>All campaigns</option>'+campaigns.map(c=>'<option value="'+esc(c.id)+'"'+(selected===c.id?' selected':'')+'>'+esc(c.name||'Untitled Campaign')+'</option>').join('')+'</select></div>';
}
function populateCampaignVisibilitySelects(){
 let library={campaigns:[]};const x=DMStorage.read('dm-companion-campaign-journal-v1',null);if(x&&Array.isArray(x.campaigns))library=x;else if(x&&x.id)library={campaigns:[x]};
 const campaigns=Array.isArray(library.campaigns)?library.campaigns:[];
 document.querySelectorAll('[data-campaign-visibility]').forEach(select=>{
  if(select.options.length>1)return;const selected=select.value||'all';
  select.innerHTML='<option value="all">All campaigns</option>'+campaigns.map(c=>'<option value="'+esc(c.id)+'">'+esc(c.name||'Untitled Campaign')+'</option>').join('');
  select.value=selected;
 });
}
function activeCampaignIdForLibrary(){const x=DMStorage.read('dm-companion-campaign-journal-v1',null);return x?.activeCampaignId||x?.id||null;}
function isVisibleInActiveCampaign(item){const active=activeCampaignIdForLibrary(),scope=item?.campaignIds??item?.campaignId??'all';if(scope==='all'||!scope)return true;if(Array.isArray(scope))return !scope.length||scope.includes(active);return scope===active;}
function showAppScreen(id){['homeScreen','plannerScreen','monsterScreen','placeholderScreen','spellScreen','itemsScreen','shopsScreen','npcScreen','lootScreen','quickReferenceScreen','campaignScreen','playersScreen'].forEach(screenId=>document.getElementById(screenId).hidden=true);document.getElementById(id).hidden=false;window.scrollTo({top:0,behavior:'instant'});}
/* Merge the former Locations and Denizens home cards into Campaign Planner. */
(function(){const locationCard=document.querySelector('.home-card[data-screen="shops"]');const denizenCard=document.querySelector('.home-card[data-screen="npcs"]');if(locationCard){locationCard.dataset.screen='planner';const title=locationCard.querySelector('.home-card-title');if(title)title.textContent='Stories';const description=locationCard.querySelector('small');if(description)description.textContent='Build your story, places, characters and encounters.';}if(denizenCard)denizenCard.hidden=true;const spellsCard=document.querySelector('.home-card[data-screen="spells"]');const playersCard=document.querySelector('.home-card[data-screen="players"]');if(spellsCard&&playersCard)spellsCard.insertAdjacentElement('afterend',playersCard);const journalCard=document.querySelector('.home-card[data-screen="campaign"]');if(locationCard&&journalCard)journalCard.insertAdjacentElement('afterend',locationCard);})();
function refreshHomeBadges(){
 const set=(key,value,label)=>{const el=document.querySelector('[data-home-badge="'+key+'"]');if(el){el.textContent=String(value);el.setAttribute('aria-label',label+' '+value);}};
 /* Read the active campaign directly from storage as well as the in-memory state.
    This keeps the home card correct after mobile Safari/PWA page restores. */
 let homeCampaign=typeof campaignState!=='undefined'?campaignState:null;
 const stored=DMStorage.read('dm-companion-campaign-journal-v1',null);if(stored&&Array.isArray(stored.campaigns)){const activeId=stored.activeCampaignId||(typeof campaignState!=='undefined'?campaignState?.id:null);homeCampaign=stored.campaigns.find(c=>c.id===activeId)||homeCampaign;}else if(stored&&stored.id){homeCampaign=stored;}
 const campaignDescription=document.getElementById('campaignHomeDescription');
 const campaignTitle=document.getElementById('campaignHomeTitle');
 const campaignName=(homeCampaign?.name||'').trim();
 const hasNamedCampaign=!!campaignName&&campaignName!=='My Campaign';
 if(campaignDescription){campaignDescription.hidden=hasNamedCampaign;campaignDescription.textContent='Keep session notes, quests and events.';}
 if(campaignTitle){campaignTitle.hidden=!hasNamedCampaign;campaignTitle.textContent=hasNamedCampaign?campaignName:'';campaignTitle.title=hasNamedCampaign?campaignName:'';}
 const latestSession=homeCampaign?.sessions?.[0];
 set('campaign',latestSession?'Session '+(latestSession.number||(homeCampaign?.sessions?.length||0)):'Session —','Latest session');
 set('encounters',typeof getEncounterMonsterCount==='function'?getEncounterMonsterCount():0,'Monsters available in the encounter repository');
 set('locations',(typeof savedShops!=='undefined'?savedShops.filter(isVisibleInActiveCampaign).length:0)+(typeof npcState!=='undefined'?npcState.saved.filter(isVisibleInActiveCampaign).length:0),'Campaign planner assets');
 const itemNames=new Set();if(typeof PLAYER_MUNDANE_ITEMS!=='undefined')PLAYER_MUNDANE_ITEMS.forEach(item=>itemNames.add(String(item.name||'').trim().toLowerCase()));if(typeof MAGIC_ITEMS!=='undefined')MAGIC_ITEMS.forEach(item=>itemNames.add(String(item.name||'').trim().toLowerCase()));itemNames.delete('');set('items',itemNames.size,'Items in the compendium');
 const playerRecords=DMStorage.read('dm-companion-player-library-v1',{players:[]})?.players||[];set('players',playerRecords.filter(isVisibleInActiveCampaign).length,'Player characters in this campaign');
 set('spells',typeof SPELLS!=='undefined'?SPELLS.length:0,'Spells');
 set('npcs',typeof npcState!=='undefined'?npcState.saved.filter(isVisibleInActiveCampaign).length:0,'Saved NPCs');
}
function showHome(){refreshHomeBadges();showAppScreen('homeScreen');}
window.addEventListener('pageshow',()=>refreshHomeBadges());
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshHomeBadges();});
window.addEventListener('storage',event=>{if(event.key==='dm-companion-campaign-journal-v1')refreshHomeBadges();});

/* Home-screen mode preference: hide DM-only entry points in Player mode without touching saved data. */
(function(){
 const modeKey='dm-toolkit-interface-mode-v1';
 const dmOnlyScreens=['monsters','planner'];
 const modeButtons=Array.from(document.querySelectorAll('[data-app-mode]'));
 function applyHomeMode(mode,save){
  const selected=mode==='player'?'player':'dm';
  const playerMode=selected==='player';
  dmOnlyScreens.forEach(screen=>{
   const card=document.querySelector('.home-card[data-screen="'+screen+'"]');
   if(card)card.hidden=playerMode;
  });
  modeButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.appMode===selected)));
  if(save)DMStorage.write(modeKey,selected);
 }
 const toggle=document.getElementById('homeModeToggle');
 if(toggle)toggle.addEventListener('click',event=>{
  const button=event.target.closest('[data-app-mode]');
  if(button&&toggle.contains(button)){
   applyHomeMode(button.dataset.appMode,true);
   const settingsToggle=document.getElementById('dataToolsToggle');
   const settingsPanel=document.getElementById('dataToolsPanel');
   if(settingsToggle&&settingsPanel){
    settingsToggle.setAttribute('aria-expanded','false');
    settingsPanel.hidden=true;
    const hint=settingsToggle.querySelector('.data-tools-toggle-hint');
    if(hint)hint.innerHTML='Backup and restore <span aria-hidden="true">＋</span>';
   }
  }
 });
 applyHomeMode(DMStorage.read(modeKey,'dm'),false);
 window.addEventListener('storage',event=>{
  if(event.key===modeKey)applyHomeMode(event.newValue||'dm',false);
 });
})();


/* Prevent accidental two-finger pinch zoom on touch devices.
   Single-finger scrolling and normal browser accessibility settings remain available. */
(function(){
 function blockMultiTouchZoom(event){
  if(event.touches&&event.touches.length>1&&event.cancelable)event.preventDefault();
 }
 document.addEventListener('touchmove',blockMultiTouchZoom,{passive:false,capture:true});
 ['gesturestart','gesturechange'].forEach(type=>{
  document.addEventListener(type,event=>{
   if(event.cancelable)event.preventDefault();
  },{passive:false,capture:true});
 });
})();


/* Keep the home menu stationary when it genuinely fits the viewport.
   Re-check after layout changes so Settings, smaller screens and hidden/visible
   menu cards can still make the page scroll naturally when needed. */
(function(){
 const home=document.getElementById('homeScreen');
 if(!home)return;
 let scheduled=false;
 function updateHomeScrollLock(){
  scheduled=false;
  const isHome=!home.hidden;
  const doc=document.documentElement;
  const body=document.body;
  if(!isHome){doc.classList.remove('home-screen-fits');return;}
  doc.classList.remove('home-screen-fits');
  const pageHeight=Math.max(doc.scrollHeight,body.scrollHeight);
  const viewportHeight=window.innerHeight||doc.clientHeight;
  doc.classList.toggle('home-screen-fits',pageHeight<=viewportHeight+2);
 }
 function scheduleUpdate(){
  if(scheduled)return;
  scheduled=true;
  requestAnimationFrame(updateHomeScrollLock);
 }
 window.addEventListener('resize',scheduleUpdate,{passive:true});
 window.addEventListener('orientationchange',scheduleUpdate,{passive:true});
 window.addEventListener('pageshow',scheduleUpdate);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)scheduleUpdate();});
 if(typeof MutationObserver!=='undefined'){
  const observer=new MutationObserver(scheduleUpdate);
  observer.observe(home,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['hidden','class','style','aria-expanded']});
 }
 scheduleUpdate();
})();
