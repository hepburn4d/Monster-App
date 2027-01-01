/* Quick Reference feature module. Loaded before encounters.js because its condition list is shared there. */
// Quick Reference: concise rule summaries grouped for fast table lookup.
const quickReferenceData=[
 {title:'Movement',items:[
  ['Move','On your turn, move up to your Speed. You can split movement before and after actions, Bonus Actions or Reactions.'],
  ['Climbing','Each foot climbed costs 1 extra foot of movement, unless you use a Climb Speed.'],
  ['Crawling','Each foot crawled costs 1 extra foot of movement.'],
  ['Drop Prone','You can give yourself the Prone condition without spending an action or movement, provided your Speed is above 0.'],
  ['Stand Up','Spend movement equal to half your Speed, rounded down, to end the Prone condition.'],
  ['High Jump','With a 10-foot running start, jump vertically a number of feet equal to 3 + your Strength modifier (minimum 0). A standing jump covers half that distance.'],
  ['Long Jump','With a 10-foot running start, jump horizontally up to your Strength score in feet. A standing jump covers half that distance. Landing in Difficult Terrain may leave you Prone.'],
  ['Swimming','Each foot swum costs 1 extra foot of movement, unless you use a Swim Speed. Rough water may call for an Athletics check at the DM’s discretion.'],
  ['Teleportation','You appear instantly at the destination without crossing the intervening space. Teleportation does not provoke Opportunity Attacks.'],
  ['Difficult Terrain','Each foot moved through Difficult Terrain costs 1 extra foot, regardless of how many terrain effects overlap.']
 ]},
 {title:'Actions',items:[
  ['Attack','Make one attack with a weapon or Unarmed Strike. Features such as Extra Attack can grant additional attacks as part of this action.'],
  ['Dash','Gain extra movement for the turn equal to your Speed after modifiers. You can use a special speed, such as Fly or Swim, instead.'],
  ['Disengage','Your movement does not provoke Opportunity Attacks for the rest of the turn.'],
  ['Dodge','Until your next turn, attacks against you have Disadvantage if you can see the attacker, and you have Advantage on Dexterity saving throws. The benefits end if you are Incapacitated or your Speed is 0.'],
  ['Escape','Make a Strength (Athletics) or Dexterity (Acrobatics) check against the grapple’s Escape DC. On a success, end the Grappled condition on yourself.'],
  ['Help','Assist a nearby ally with an ability check, granting Advantage on their next relevant check, or distract a creature to give an ally Advantage on their next attack against it.'],
  ['Hide','Attempt to conceal yourself. The 2024 quick-reference rule calls for a DC 15 Dexterity (Stealth) check and suitable cover or heavy obscurement, out of enemies’ line of sight.'],
  ['Influence','Try to change a creature’s attitude or persuade it to act. The DM decides whether a check is needed and sets the relevant ability check and DC.'],
  ['Magic','Cast a spell with a casting time of an action, or activate a feature or magic item that requires the Magic action.'],
  ['Ready','Choose a perceivable trigger and an action or movement to take in response. You use your Reaction when the trigger occurs. Readying a spell requires Concentration.'],
  ['Search','Make a Wisdom check to notice or discern something that is not obvious.'],
  ['Study','Make an Intelligence check to recall or understand information from memory, a book, clue or other source.'],
  ['Utilize','Take the Utilize action when using a nonmagical object requires an action.']
 ]},
 {title:'Skills',items:[
  ['Acrobatics','Keep your balance on a slippery deck, squeeze through a narrow gap, or perform a risky stunt.'],
  ['Animal Handling','Calm a panicked horse, judge a beast’s behaviour, or guide an animal through danger.'],
  ['Arcana','Recall lore about a spell or magic item, or recognise a symbol connected to another plane.'],
  ['Athletics','Climb a wall, leap a gap, swim against a strong current, or force something open.'],
  ['Deception','Convince a guard of a false story, maintain a disguise, or conceal your real motives.'],
  ['History','Recall who once ruled a region, what happened at a ruined fortress, or the customs of a culture.'],
  ['Insight','Read a speaker’s mood, notice uncertainty, or judge whether their behaviour seems suspicious.'],
  ['Intimidation','Make a bandit back down, threaten a hostile guard, or pressure someone into cooperating.'],
  ['Investigation','Search a desk for a hidden mechanism, connect clues at a crime scene, or work out how a device operates.'],
  ['Medicine','Diagnose a sickness, assess an injury, or determine the likely cause of someone’s death.'],
  ['Nature','Recall facts about local wildlife, identify an unusual plant, or understand signs of changing weather.'],
  ['Perception','Hear footsteps behind a door, spot movement in the trees, or notice a detail that is easy to miss.'],
  ['Performance','Entertain a crowd, perform a song, act a role, or tell a compelling story.'],
  ['Persuasion','Negotiate a fair price, convince a guard to hear you out, or honestly settle a disagreement.'],
  ['Religion','Recall a deity’s teachings, recognise a holy symbol, or understand a religious rite.'],
  ['Sleight of Hand','Lift a purse unnoticed, conceal a small object, or palm a key.'],
  ['Stealth','Move quietly past a sentry, hide from a patrol, or approach without giving away your position.'],
  ['Survival','Follow tracks, forage for food, navigate the wilderness, or find a safe route through natural hazards.']
 ]},
 {title:'Bonus Actions',items:[
  ['Bonus Action','You can take a Bonus Action only when a feature, spell or other rule allows it. You can take only one on your turn.'],
  ['Off-hand Attack','After attacking with a Light weapon as part of the Attack action, you can make one attack with a different Light weapon as a Bonus Action. Usually, you do not add your ability modifier to its damage.'],
  ['Magic','Some spells, features and magic items can be activated with a Bonus Action when their rules say so.'],
  ['Potion of Healing','You can drink a Potion of Healing or administer it to a creature within 5 feet as a Bonus Action. A standard Potion of Healing restores 2d4 + 2 Hit Points.']
 ]},
 {title:'Reactions',items:[
  ['Reaction','A Reaction is an instant response to a defined trigger. You regain the ability to take one at the start of your next turn.'],
  ['Opportunity Attack','When a creature you can see leaves your reach using movement, an action, a Bonus Action or a Reaction, you can use your Reaction to make one melee attack just before it leaves. Teleportation does not provoke one.'],
  ['Magic','Some spells, features and magic items can be activated as a Reaction when their rules specify a trigger.']
 ]},
 {title:'Conditions',items:[
  ['Blinded','You cannot see and automatically fail checks that require sight. Attack rolls against you have Advantage; your attack rolls have Disadvantage.'],
  ['Charmed','You cannot attack or harm the charmer with damaging effects. The charmer has Advantage on social ability checks to interact with you.'],
  ['Deafened','You cannot hear and automatically fail checks that require hearing.'],
  ['Exhaustion','Exhaustion levels accumulate. Each level reduces D20 Test rolls by 2 and Speed by 5 feet. At level 6, you die. A Long Rest removes one level.'],
  ['Frightened','You have Disadvantage on ability checks and attack rolls while the source of fear is in line of sight, and cannot willingly move closer to it.'],
  ['Grappled','Your Speed is 0. You have Disadvantage on attacks against targets other than the grappler. The grappler may drag you, with extra movement cost in most cases.'],
  ['Incapacitated','You cannot take actions, Bonus Actions or Reactions; your Concentration ends and you cannot speak.'],
  ['Invisible','You are hidden from sight. Attacks against you have Disadvantage and your attacks have Advantage, unless the attacker can see you.'],
  ['Paralyzed','You are Incapacitated, have Speed 0, automatically fail Strength and Dexterity saves, and attacks against you have Advantage. Hits from within 5 feet are Critical Hits.'],
  ['Petrified','You are transformed into an inanimate substance, Incapacitated and unable to move. You have Resistance to all damage and immunity to the Poisoned condition.'],
  ['Poisoned','You have Disadvantage on attack rolls and ability checks.'],
  ['Prone','Your movement options are crawling or spending half your Speed to stand. Your attacks have Disadvantage; attacks from within 5 feet have Advantage against you, while more distant attacks have Disadvantage.'],
  ['Restrained','Your Speed is 0. Attacks against you have Advantage, your attacks have Disadvantage, and you have Disadvantage on Dexterity saves.'],
  ['Stunned','You are Incapacitated, automatically fail Strength and Dexterity saves, and attacks against you have Advantage.'],
  ['Unconscious','You are Incapacitated and Prone, drop what you are holding, have Speed 0 and are unaware. Attacks against you have Advantage; hits from within 5 feet are Critical Hits.']
 ]},
 {title:'Hazards',items:[
  ['Burning','A burning creature or object takes 1d4 Fire damage at the start of each of its turns. You can use an action to extinguish flames on yourself by dropping Prone and rolling.'],
  ['Dehydration','A creature needs water each day according to its size. Drinking less than half the required amount causes one Exhaustion level at day’s end.'],
  ['Falling','A fall deals 1d6 Bludgeoning damage per 10 feet fallen, up to 20d6. You land Prone unless you avoid all damage.'],
  ['Malnutrition','A creature needs food each day according to its size. Eating less than half the required amount calls for a Constitution save or one Exhaustion level; going without food for five days causes Exhaustion automatically.'],
  ['Suffocation','A creature can hold its breath for 1 + its Constitution modifier minutes (minimum 30 seconds). Once it runs out of breath or is choking, it gains one Exhaustion level at the end of each turn until it can breathe again.']
 ]},
 {title:'Circle Magic',items:[
  ['Eligible Spells','A spell can be cast as a Circle spell if it has a casting time of an action or at least 1 minute and is cast using a spell slot. One or more secondary casters must contribute.'],
  ['Primary Caster','The primary caster initiates the spell with a Magic action, chooses one Circle casting option, provides the spell components, expends the spell slot, chooses the targets and other spell choices, and maintains Concentration when required. The spell’s effects originate from the primary caster.'],
  ['Secondary Casters','Each secondary caster must have the Spellcasting or Pact Magic feature. After the spell is initiated, each takes a Magic action to contribute while within 30 feet of the primary caster and before the start of the primary caster’s next turn.'],
  ['Completing the Casting','For a spell with an action casting time, the spell takes effect immediately after the final secondary caster contributes. For a spell with a casting time of 1 minute or longer, every caster must take the Magic action on each of their turns throughout the casting and maintain Concentration. If any caster’s Concentration is broken, the spell fails.'],
  ['Spell Failure','If a Circle spell fails, nothing happens: the primary caster’s spell slot is not expended and Material components are not consumed. The casting must be started over. Spell slots spent by secondary casters for an option are also not expended if the spell fails.'],
  ['Augment','For a spell with a range of at least 5 feet, increase its range by 1,000 feet per secondary caster, up to a maximum increase of 1 mile.'],
  ['Distribute','For a spell that requires Concentration, the primary caster and all secondary casters can maintain Concentration after the casting is complete. The spell remains active as long as at least one contributing caster maintains it.'],
  ['Expand','For a spell that creates an area of effect, increase one dimension of that area by 10 feet per secondary caster. Each secondary caster must expend a spell slot; those slots are not spent if the spell fails.'],
  ['Prolong','For a spell with a duration of at least 1 minute, increase its duration according to the number of secondary casters: 1–3 casters add 1 hour; 4–6 add 8 hours; 7 or more add 24 hours. Each secondary caster expends a spell slot; those slots are not spent if the spell fails.'],
  ['Safeguard','For a spell that creates an area of effect, carve out a safe zone unaffected by the spell. It contains a number of 5-foot Cubes equal to the primary caster’s spellcasting ability modifier plus the number of secondary casters (minimum 1 Cube). The Cubes must form one contiguous area. If the spell’s area can move, the safe zone moves with it.'],
  ['Supplant','For a spell that consumes a Material component with a specified cost, reduce the minimum cost of one such component by 50 GP per secondary caster. Each secondary caster must expend a spell slot of at least the spell’s level; those slots are not spent if the spell fails.'],
  ['Spell-Specific Circle Effects','Some spells include their own “Casting as a Circle Spell” rule. Use that spell-specific effect instead of choosing one of the six standard Circle casting options. Only one standard option can be used for a spell.'],
  ['NPC Secondary Casters','At the DM’s discretion, an NPC spellcaster can meet a required spell-slot contribution by expending limited uses of spells of the same level or higher instead.'],
  ['Using Circle Magic','Characters of any level can use Circle magic, though access to higher-level spells creates more options. It often works best when participants plan ahead; many options are especially useful outside combat.']
 ]}
];

function renderQuickReference(){
 const query=document.getElementById('quickRefSearch').value.trim().toLowerCase();
 let count=0;
 const orderedGroups=[...quickReferenceData].sort((a,b)=>a.title.localeCompare(b.title));
 const categoryClassNames={
  'Actions':'quickref-actions',
  'Bonus Actions':'quickref-bonus-actions',
  'Circle Magic':'quickref-circle-magic',
  'Conditions':'quickref-conditions',
  'Hazards':'quickref-hazards',
  'Movement':'quickref-movement',
  'Reactions':'quickref-reactions',
  'Skills':'quickref-skills'
 };
 const html=orderedGroups.map(group=>{
  const items=group.items.filter(([title,description])=>!query||(group.title+' '+title+' '+description).toLowerCase().includes(query));
  if(!items.length)return '';
  count+=items.length;
  const categoryClass=categoryClassNames[group.title]||'';
  return '<details class="quickref-group '+categoryClass+'"'+(query?' open':'')+'><summary class="dm-expand-trigger">'+esc(group.title)+'</summary><div class="quickref-group-content">'+items.map(([title,description])=>'<article class="quickref-entry"><h4>'+esc(title)+'</h4><p>'+esc(description)+'</p></article>').join('')+'</div></details>';
 }).join('');
 document.getElementById('quickRefGroups').innerHTML=html||'<div class="quickref-empty">No quick-reference entries match that search.</div>';

}
function openQuickReference(){document.getElementById('quickRefSearch').value='';renderQuickReference();showAppScreen('quickReferenceScreen');}
document.getElementById('quickRefSearch').addEventListener('input',renderQuickReference);

// Bring an expanding category to the top of the viewport so its contents
// begin in a predictable reading position on desktop and mobile Safari.
document.getElementById('quickRefGroups').addEventListener('click',event=>{
 const summary=event.target.closest('summary');
 if(!summary)return;
 const group=summary.parentElement;
 if(!(group instanceof HTMLDetailsElement)||group.open)return;
 requestAnimationFrame(()=>{
  if(!group.isConnected||!group.open)return;
  // Keep the expanded group visible beneath the sticky search/header.
  const heading=document.querySelector('#quickReferenceScreen .quickref-heading');
  const headerBottom=heading?heading.getBoundingClientRect().bottom:0;
  const groupTop=group.getBoundingClientRect().top;
  const offset=groupTop-headerBottom-12;
  if(Math.abs(offset)>1)window.scrollBy({top:offset,behavior:'smooth'});
 });
});

