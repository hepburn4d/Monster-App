/* NPC creator and persistent campaign library */
const npcStoreKey='dm-companion-npc-library-v1';
let npcState={mode:'random',current:null,saved:[]};
const npcStoredState=DMStorage.read(npcStoreKey,{});npcState.saved=Array.isArray(npcStoredState.saved)?npcStoredState.saved:[];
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
function saveNpcs(){if(!DMStorage.write(npcStoreKey,{saved:npcState.saved}))alert('Unable to save NPCs in this browser. Check available storage.');}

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
function openNpcScreen(){showAppScreen('npcScreen');try{renderNpcSaved();document.getElementById('npcGenerated').innerHTML='';setNpcSection('generator');}catch(error){console.error('NPC screen failed to render:',error);throw error;}}
window.openNpcScreen=openNpcScreen;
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


