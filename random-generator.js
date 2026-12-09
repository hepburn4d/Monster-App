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


