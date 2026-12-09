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
 ]}
];
function renderQuickReference(){
 const query=document.getElementById('quickRefSearch').value.trim().toLowerCase();
 let count=0;
 const html=quickReferenceData.map(group=>{
  const items=group.items.filter(([title,description])=>!query||(group.title+' '+title+' '+description).toLowerCase().includes(query));
  if(!items.length)return '';
  count+=items.length;
  return '<details class="quickref-group"'+(query?' open':'')+'><summary>'+esc(group.title)+'</summary><div class="quickref-group-content">'+items.map(([title,description])=>'<article class="quickref-entry"><h4>'+esc(title)+'</h4><p>'+esc(description)+'</p></article>').join('')+'</div></details>';
 }).join('');
 document.getElementById('quickRefGroups').innerHTML=html||'<div class="quickref-empty">No quick-reference entries match that search.</div>';
 document.getElementById('quickRefCount').textContent=count+' '+(count===1?'entry':'entries');
}
function openQuickReference(){document.getElementById('quickRefSearch').value='';renderQuickReference();showAppScreen('quickReferenceScreen');}
document.getElementById('quickRefSearch').addEventListener('input',renderQuickReference);

