/* Locations world builder — reference discovery, quick creation and campaign library. */
(function(){
'use strict';
const root=document.getElementById('shopsScreen');
if(!root)return;
const references=[
 {id:'faerun',name:'Faerûn',type:'setting',parentId:null,summary:'The continent of Faerûn is home to many distinct regions, realms and cultures.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'north',name:'The North',type:'region',parentId:'faerun',summary:'Harsh weather, Underdark menaces and isolation threaten the people of Icewind Dale and other settlements in this dangerous land.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'sword-coast',name:'Sword Coast',type:'region',parentId:'faerun',summary:'Some of Faerûn’s largest and best-known cities lie along the west coast, connected by trade and shared history.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'heartlands',name:'Heartlands',type:'region',parentId:'faerun',summary:'The rich and powerful realms of Cormyr and Sembia surround the frontier settlements of the Dalelands and a legendary elven ruin.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'lands-intrigue',name:'Lands of Intrigue',type:'region',parentId:'faerun',summary:'Amn, Calimshan and Tethyr have avoided war for centuries, concealing a long history of political schemes.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'vilhon-reach',name:'Vilhon Reach',type:'region',parentId:'faerun',summary:'The Emerald Enclave’s mystic island of Ilighôn lies at the entrance to the Vilhon Reach. Wielding arcane magic is a crime in most of the region.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'anauroch',name:'Anauroch',type:'region',parentId:'faerun',summary:'An inhospitable desert and adjoining glacier crossed by nomads and trade caravans.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'arcane-empires',name:'Arcane Empires',type:'region',parentId:'faerun',summary:'Three eastern realms are ruled by wielders of arcane magic: Rashemen, Aglarond and Thay.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'forgotten-lands',name:'Forgotten Lands',type:'region',parentId:'faerun',summary:'The remote northeast of Faerûn, known for mineral wealth and long-lost magical secrets.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'old-empires',name:'Old Empires',type:'region',parentId:'faerun',summary:'The ancient realms of Chessenta, Mulhorand and Unther are ruled by living gods.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'trackless-sea',name:'Trackless Sea',type:'region',parentId:'faerun',summary:'Island nations isolated from one another but united by their dependence on the sea.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'icewind-dale',name:'Icewind Dale',type:'area',parentId:'north',summary:'A harsh northern region of lakeside settlements, mines, pine forests and snowy plains. Its people contend with the cold and dangers hidden in the wilderness.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'ten-towns',name:'Ten-Towns',type:'area',parentId:'icewind-dale',summary:'A scattering of settlements on the rocky shores of Maer Dualdon, Lac Dinneshere and Redwaters. Not all are large enough to be called towns.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'bremen',name:'Bremen',type:'settlement',parentId:'ten-towns',summary:'A sleepy fishing and trapping village at the mouth of the Shaengarne River. Summer floods draw visitors searching the floodplain for treasure.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'bremen-buried-treasure',name:'Buried Treasure',type:'inn',parentId:'bremen',summary:'Bremen’s single inn caters to treasure hunters during the summer and is nearly empty for the rest of the year. It is run by Cora Mulphoon.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'bremen-ewins-trinkets',name:'Ewin’s Trinkets',type:'shop',parentId:'bremen',summary:'A place where unusual valuables found in the floodplain can turn up for sale as junk.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'bremen-five-tavern',name:'Five-Tavern Center',type:'tavern',parentId:'bremen',summary:'A local venue where unusual valuables from the floodplain might be wagered.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'bremen-shaengarne-street',name:'Shaengarne Street, docks and warehouses',type:'landmark',parentId:'bremen',summary:'The street follows the river from the floodplain past the settlement founder’s statue to the docks and warehouses at the north end of the village.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'caer-dineval',name:'Caer-Dineval',type:'settlement',parentId:'ten-towns',summary:'An embattled village where residents have turned to Auril for protection from fiends and other monsters. Its homes are barred and most businesses are closed.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'dinevs-rest',name:'Dinev’s Rest',type:'inn',parentId:'caer-dineval',summary:'The village’s sole inn and tavern: a drafty old building with a bent weather vane shaped like a rearing dragon. Roark keeps the inn and Karou Salafan cooks.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'frostshrine',name:'Frostshrine',type:'temple',parentId:'caer-dineval',summary:'Once the Uphill Climb tavern, this building is now a shrine to Auril and a guardhouse defending the village against the castle.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'caer-watchtower',name:'The Watchtower',type:'landmark',parentId:'caer-dineval',summary:'The old harbor watchtower became the speaker’s house and now safeguards the village’s food stores and armory.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'caer-konig',name:'Caer-Konig',type:'settlement',parentId:'ten-towns',summary:'A tiny, isolated settlement on the far shore of Lac Dinneshere, built in terraces rising from its docks and natural harbor.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'frozenfar-expeditions',name:'Frozenfar Expeditions',type:'shop',parentId:'caer-konig',summary:'A supplier of adventuring gear, dogsleds and sled dogs, run by the experienced dwarf guide Jarthra Farzassh.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'hook-line-sinker',name:'Hook, Line, and Sinker',type:'tavern',parentId:'caer-konig',summary:'A tavern run by Eglendar “Glen” Korr, known for its free half-pint, generous drink and a drinking contest at last call.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'bryn-shander',name:'Bryn Shander',type:'settlement',parentId:'ten-towns',summary:'The largest of the Ten-Towns and a hub for trade and travel.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'dougans-hole',name:'Dougan’s Hole',type:'settlement',parentId:'ten-towns',summary:'The smallest and most desperate of the Ten-Towns, troubled by a bloody curse.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'easthaven',name:'Easthaven',type:'settlement',parentId:'ten-towns',summary:'A Ten-Towns settlement whose unusual attraction is the remains of a chardalyn dragon that attacked it.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'good-mead',name:'Good Mead',type:'settlement',parentId:'ten-towns',summary:'Bee cultivation and mead production drive trade and travel to this settlement.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'lonelywood',name:'Lonelywood',type:'settlement',parentId:'ten-towns',summary:'A village in which every citizen hides a secret.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'targos',name:'Targos',type:'settlement',parentId:'ten-towns',summary:'A prosperous fishing town taken over by the Zhentarim.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'termalaine',name:'Termalaine',type:'settlement',parentId:'ten-towns',summary:'A settlement where access to the Underdark has revitalised the mining industry.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'shadowdale',name:'Shadowdale Town',type:'settlement',parentId:'heartlands',summary:'A Dalelands town associated with heroes such as Elminster and Storm Silverhand. It has temples, shops, workshops, a mill and farms.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'druids-grove',name:'Druid’s Grove',type:'landmark',parentId:'shadowdale',summary:'A circle of ancient menhirs north of town, once used by druids. Fey dwell nearby and the border with the Feywild is thin.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'house-of-lady',name:'House of the Lady',type:'temple',parentId:'shadowdale',summary:'A temple to Tymora at the west end of town that also serves as a gambling hall and tavern. It is overseen by the halfling priest Marigold Gambol.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'morningdawn-hall',name:'Morningdawn Hall',type:'temple',parentId:'shadowdale',summary:'A replacement for Shadowdale’s original temple to Lathander, with a tall spire, east-facing prayer hall and adjoining clergy buildings.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'elminster-tower',name:'Elminster’s Tower',type:'landmark',parentId:'shadowdale',summary:'A former windmill on the southern edge of the Old Skull, restored after an attack and now locked and abandoned.',source:'Forgotten Realms: Adventures in Faerûn'},
 {id:'baldurs-gate',name:'Baldur’s Gate',type:'city',parentId:'sword-coast',summary:'A major coastal city on the Sword Coast, suited to gritty urban fantasy and intrigue.',source:'Forgotten Realms: Heroes of Faerûn'},
 // Baldur's Gate gazetteer — sourced from Baldur's Gate: Descent into Avernus.
 {id:'bg-upper-city',name:'Upper City',type:'area',parentId:'baldurs-gate',summary:'The wealthy, tightly policed district of patriars, grand manors, temples and exclusive businesses.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-lower-city',name:'Lower City',type:'area',parentId:'baldurs-gate',summary:'The crowded commercial heart around Gray Harbor, full of trades, markets, taverns and competing crews.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-outer-city',name:'Outer City',type:'area',parentId:'baldurs-gate',summary:'A sprawling, poorly policed belt of settlements, markets, caravan businesses and close-knit communities beyond the walls.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-citadel-streets',name:'Citadel Streets',type:'area',parentId:'bg-upper-city',summary:'The Watch Citadel dominates this northern neighbourhood, alongside shops and the homes of the Upper City’s less wealthy residents.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-manorborn',name:'Manorborn',type:'area',parentId:'bg-upper-city',summary:'The Upper City’s most prestigious residential quarter, home to old patriar families and the Parliament of Peers.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-temples',name:'Temples',type:'area',parentId:'bg-upper-city',summary:'A central neighbourhood whose skyline is shaped by grand temples and shrines, including Gond’s High House of Wonders.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-the-wide',name:'The Wide',type:'area',parentId:'bg-upper-city',summary:'The city’s principal market and largest civic space, crowded with stalls by day and used for major celebrations.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-bloomridge',name:'Bloomridge',type:'area',parentId:'bg-lower-city',summary:'A fashionable, relatively affluent neighbourhood of townhouses, boutiques, cafés, rooftop gardens and terraces.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-brampton',name:'Brampton',type:'area',parentId:'bg-lower-city',summary:'A poor eastern neighbourhood with strong links to smuggling and untaxed goods arriving from Rivington.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-eastway',name:'Eastway',type:'area',parentId:'bg-lower-city',summary:'A busy gateway district around Basilisk Gate, with inns, porters, caravan supplies and plentiful opportunities for thieves.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-heapside',name:'Heapside',type:'area',parentId:'bg-lower-city',summary:'A solidly middle-class, largely residential neighbourhood with practical shops and older affordable homes.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-seatower',name:'Seatower',type:'area',parentId:'bg-lower-city',summary:'A lively district around the Seatower of Balduran, known for armourers, weaponsmiths, taverns, dance halls and fighting dens.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-steeps',name:'The Steeps',type:'area',parentId:'bg-lower-city',summary:'The steep commercial route between the harbour and Upper City, lined with successful merchants and busy storefronts.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-blackgate',name:'Blackgate',type:'area',parentId:'bg-outer-city',summary:'A settlement beyond Black Dragon Gate serving Trade Way travellers, with large stables and skilled shield-dwarf ironsmiths.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-little-calimshan',name:'Little Calimshan',type:'area',parentId:'bg-outer-city',summary:'A walled Calishite enclave of family districts, bazaars, shrines, inns, workshops and a fiercely independent community.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-norchapel',name:'Norchapel',type:'area',parentId:'bg-outer-city',summary:'A comparatively quiet Outer City neighbourhood whose residents pay the Guild for protection.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-rivington',name:'Rivington',type:'area',parentId:'bg-outer-city',summary:'A southern village of anglers and river-powered mills, with a reputation for smuggling and the Rivington Rats gang.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-sows-foot',name:'Sow’s Foot',type:'area',parentId:'bg-outer-city',summary:'A diverse, cosmopolitan neighbourhood where expatriates and unusual folk gather around exotic food and animal markets.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-stonyeyes',name:'Stonyeyes',type:'area',parentId:'bg-outer-city',summary:'A stockyard and stable district just outside Basilisk Gate, home to porters and businesses serving the city.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-tumbledown',name:'Tumbledown',type:'area',parentId:'bg-outer-city',summary:'A secluded, perpetually foggy neighbourhood overlooking the river and its old cemetery.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-twin-songs',name:'Twin Songs',type:'area',parentId:'bg-outer-city',summary:'A dense religious quarter filled with shrines, roadside altars and temples devoted to an extraordinary range of faiths.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-whitkeep',name:'Whitkeep',type:'area',parentId:'bg-outer-city',summary:'An artistic gnome neighbourhood known for its radical residents, tanneries and communal hostel.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-wyrms-crossing',name:'Wyrm’s Crossing',type:'landmark',parentId:'bg-outer-city',summary:'A huge bridge across the Chionthar River, lined with homes and shops.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-gray-harbor',name:'Gray Harbor',type:'landmark',parentId:'bg-lower-city',summary:'The busy, often fog-shrouded harbour where customs agents inspect vessels, collect taxes and assign berths.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-dusthawk-hill',name:'Dusthawk Hill',type:'landmark',parentId:'bg-outer-city',summary:'A steep, protected hill east of the city, known for rare dusthawks, disputed hunting rights and rumours of smugglers in its caves.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-seatower-of-balduran',name:'Seatower of Balduran',type:'landmark',parentId:'bg-seatower',summary:'A major fortress overlooking Gray Harbor and the surrounding Lower City district.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-baldurs-gate-gate',name:'Baldur’s Gate (Old Wall Gate)',type:'landmark',parentId:'bg-lower-city',summary:'The oldest gate and historic heart of the city, linking the Lower City with the Upper City and harbour trade.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-basilisk-gate',name:'Basilisk Gate',type:'landmark',parentId:'bg-eastway',summary:'A major eastern gate connecting the Lower City with the Coast Way and Outer City.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-cliffgate',name:'Cliffgate',type:'landmark',parentId:'bg-tumbledown',summary:'A foggy minor gate leading towards Tumbledown and its graveyards, with a local reputation for hauntings.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-black-dragon-gate',name:'Black Dragon Gate',type:'landmark',parentId:'bg-blackgate',summary:'The northern gate facing the road to Waterdeep, marked by a stone dragon head above its arch.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-citadel-gate',name:'Citadel Gate',type:'landmark',parentId:'bg-citadel-streets',summary:'The guarded entrance to the Watch’s fortress and its ceremonial cavalry stable.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-elfsong-tavern',name:'Elfsong Tavern',type:'tavern',parentId:'bg-lower-city',summary:'A popular, rough-edged tavern haunted by the melancholy song of an unseen elven spirit; Alan Alyth is its long-standing proprietor.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-blushing-mermaid',name:'Blushing Mermaid',type:'inn',parentId:'bg-lower-city',summary:'A notorious inn and tavern favoured by sailors, criminals and underworld contacts; brawls and shady dealings are commonplace.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-smilin-boar',name:'Smilin’ Boar',type:'tavern',parentId:'bg-bloomridge',summary:'A Bloomridge tavern whose back alley has become associated with a series of grisly murders.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-helm-and-cloak',name:'Helm and Cloak',type:'inn',parentId:'bg-manorborn',summary:'An elegant but unpretentious two-building inn popular with visiting nobles, bards and ambitious guests; it is an informal base for the Knights of the Unicorn.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-harbreeze-bakery',name:'Harbreeze Bakery',type:'shop',parentId:'bg-manorborn',summary:'A celebrated bakery and tea shop known for colourful cinnamon cookies, sugarbread and imported spices; a useful place to hear Upper City gossip.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-distant-shores',name:'Distant Shores',type:'shop',parentId:'bg-manorborn',summary:'A specialist importer selling Chultan dried meats, spices, cookware and traditional ingredients.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-bormul-house',name:'Bormul House',type:'poi',parentId:'bg-manorborn',summary:'An elegant yellow-granite patriar townhouse with a family crypt beneath it and a troubling collection of forgotten curios.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-eomane-house',name:'Eomane House',type:'poi',parentId:'bg-manorborn',summary:'A patriar manor known for lavish masked gatherings that conceal cruel games and dangerous social intrigue.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-hall-of-wonders',name:'Hall of Wonders',type:'landmark',parentId:'bg-temples',summary:'A museum showcasing completed inventions made in Gond’s name, including remarkable mechanical and nautical devices.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-high-house-wonders',name:'High House of Wonders',type:'temple',parentId:'bg-temples',summary:'The bustling temple and workshop of Gond, where inventors and clergy develop experimental devices and offer limited magical services.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-high-hall',name:'High Hall',type:'landmark',parentId:'bg-upper-city',summary:'The seat of civic government, courts and records, also containing a museum and mausoleum devoted to the city’s history.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-ladys-hall',name:'Lady’s Hall',type:'temple',parentId:'bg-temples',summary:'A temple of Tymora where citizens petition for aid, blessings and intercession against injustice.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-ramaziths-tower',name:'Ramazith’s Tower',type:'landmark',parentId:'bg-upper-city',summary:'A distinctive six-storey red-brick wizard’s tower, now partly occupied by the mage Lorroakan and full of rumours about its former owner.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-rillyn-school',name:'Rillyn School',type:'poi',parentId:'bg-manorborn',summary:'A sword-training school established in a guest house beside the Rillyn family estate and run by veteran instructor Yvandre Rillyn.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-church-last-hope',name:'Church of the Last Hope',type:'temple',parentId:'bg-twin-songs',summary:'A charitable religious institution offering room, board and care to people in distress, overseen by Mother Aramina.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-danthelons-dancing-axe',name:'Danthelon’s Dancing Axe',type:'shop',parentId:'bg-outer-city',summary:'A well-stocked adventuring outfitter selling practical equipment; its proprietor is a source of rumours and unusual jobs.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-garynmor-stables',name:'Garynmor Stables and Menagerie',type:'poi',parentId:'bg-stonyeyes',summary:'A large stable business with branches in Stonyeyes and Blackgate, offering mount hire and an unusual menagerie of rare creatures.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-hamhocks-slaughterhouse',name:'Hamhocks Slaughterhouse',type:'poi',parentId:'bg-stonyeyes',summary:'The city’s largest slaughterhouse and knackery, recently taken over by sinister new management.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-calim-jewel-emporium',name:'Calim Jewel Emporium',type:'shop',parentId:'bg-little-calimshan',summary:'A renowned jeweller in Little Calimshan, also used as a discreet base by the local Guild.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-garden-whispers',name:'Garden of Whispers',type:'poi',parentId:'bg-little-calimshan',summary:'A maze of screens where visitors can anonymously exchange secrets through intermediaries.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-lamp-learning',name:'Lamp of Learning',type:'poi',parentId:'bg-little-calimshan',summary:'A school in Little Calimshan that teaches spellcasting in the traditions of its ancestral homeland.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-verdashir-academy',name:'Verdashir Academy (Dervish Academy)',type:'poi',parentId:'bg-little-calimshan',summary:'An academy in Little Calimshan teaching martial traditions and training warriors, with restricted archives and lessons.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-oasis-theater',name:'Oasis Theater',type:'poi',parentId:'bg-little-calimshan',summary:'A famous theatre known for extravagant, daring productions featuring illusion magic, acrobatics and spectacular performances.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-cliffside-cemetery',name:'Cliffside Cemetery',type:'poi',parentId:'bg-tumbledown',summary:'A cemetery overlooking the river, associated with the Gravemaker crew and stories of ghostly sightings.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-whitkeep-hostel',name:'Whitkeep Hostel',type:'inn',parentId:'bg-whitkeep',summary:'A white-walled former manor now serving as a gnome artists’ commune, with studio apartments, parties, concerts and radical gatherings.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-felogyrs-fireworks',name:'Felogyr’s Fireworks',type:'shop',parentId:'bg-eastway',summary:'A colourful alchemical showroom and fireworks business operated by the Sonshal family.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-garmults-house-mastery',name:'Garmult’s House of Mastery',type:'poi',parentId:'bg-eastway',summary:'A combined martial arts school and alehouse where mercenaries train, socialise and seek contracts.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-counting-house',name:'Counting House',type:'poi',parentId:'bg-steeps',summary:'A fortified banking and currency-exchange institution with deep connections to the city’s moneylenders.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-eastway-expeditions',name:'Eastway Expeditions',type:'shop',parentId:'bg-eastway',summary:'An outfitter for explorers and adventurers, with a reputation for arranging discreet passage out of the city.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'bg-candulhallows-funeral',name:'Candulhallow’s Funeral Arrangements',type:'shop',parentId:'bg-lower-city',summary:'A long-established funeral and corpse-cart business serving the city’s dead and their grieving families.',source:"Baldur's Gate: Descent into Avernus"},
 {id:'waterdeep',name:'Waterdeep',type:'city',parentId:'sword-coast',summary:'One of the Sword Coast’s great coastal cities and a member of the Lords’ Alliance.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'candlekeep',name:'Candlekeep',type:'landmark',parentId:'sword-coast',summary:'The greatest library in Faerûn, located on the Sword Coast.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'elturel',name:'Elturel',type:'city',parentId:'sword-coast',summary:'A named settlement of the Sword Coast region.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'daggerford',name:'Daggerford',type:'settlement',parentId:'sword-coast',summary:'A settlement included among the Lords’ Alliance members.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'amphail',name:'Amphail',type:'settlement',parentId:'sword-coast',summary:'A settlement included among the Lords’ Alliance members.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'neverwinter',name:'Neverwinter',type:'city',parentId:'north',summary:'The City of Skilled Hands is rebuilding under Lord Dagult Neverember after volcanic devastation and the sealing of a great chasm to the Underdark.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'luskan',name:'Luskan',type:'city',parentId:'north',summary:'The City of Sails is a troubled port ruled by five pirate lords known as High Captains. The Hosttower of the Arcane rises above its docks.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'mirabar',name:'Mirabar',type:'city',parentId:'north',summary:'A wealthy city on the Mirar River, with a dwarven undercity of tunnels, forges, foundries and mines.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'silverymoon',name:'Silverymoon',type:'city',parentId:'north',summary:'The Gem of the North is a cosmopolitan haven of learning, music and culture, protected by the Knights in Silver and magical defences.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'arrabar',name:'Arrabar',type:'city',parentId:'vilhon-reach',summary:'The capital of Chondath, ruled from the grand palace called the Generon.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'chondalwood',name:'Chondalwood',type:'landmark',parentId:'vilhon-reach',summary:'A forest associated with rumours of the hidden wood-elf city-state of Rucien-Xan.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'ilighon',name:'Ilighôn',type:'landmark',parentId:'vilhon-reach',summary:'A mystic island at the entrance to the Vilhon Reach.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'calimshan-realm',name:'Calimshan',type:'realm',parentId:'lands-intrigue',summary:'A high-magic realm where desert genies contrast with the sophisticated wonders of Calimport.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'calimport',name:'Calimport',type:'city',parentId:'calimshan-realm',summary:'A city thousands of years old, known for the sophisticated wonders of Calimshan.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'cormyr',name:'Cormyr',type:'realm',parentId:'heartlands',summary:'One of the rich and powerful realms of the Heartlands.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'sembia',name:'Sembia',type:'realm',parentId:'heartlands',summary:'One of the rich and powerful realms of the Heartlands.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'dalelands',name:'Dalelands',type:'area',parentId:'heartlands',summary:'Frontier settlements lie among the powerful Heartlands realms of Cormyr and Sembia.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'amn',name:'Amn',type:'realm',parentId:'lands-intrigue',summary:'A realm of the Lands of Intrigue, whose long political history sits beneath centuries without war between its neighbours.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'tethyr',name:'Tethyr',type:'realm',parentId:'lands-intrigue',summary:'A realm of the Lands of Intrigue, alongside Amn and Calimshan.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'rashemen',name:'Rashemen',type:'realm',parentId:'arcane-empires',summary:'An eastern realm ruled by masked witches.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'aglarond',name:'Aglarond',type:'realm',parentId:'arcane-empires',summary:'An eastern realm ruled by sorcerers.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'thay',name:'Thay',type:'realm',parentId:'arcane-empires',summary:'An eastern realm ruled by the infamous Red Wizards.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'chessenta',name:'Chessenta',type:'realm',parentId:'old-empires',summary:'One of the ancient realms of the Old Empires.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'mulhorand',name:'Mulhorand',type:'realm',parentId:'old-empires',summary:'One of the ancient realms of the Old Empires, ruled by living gods.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'unther',name:'Unther',type:'realm',parentId:'old-empires',summary:'One of the ancient realms of the Old Empires, ruled by living gods.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'menzoberranzan',name:'Menzoberranzan',type:'city',parentId:'north',summary:'A named place associated with the North in the reference library.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'high-moor',name:'High Moor',type:'landmark',parentId:'sword-coast',summary:'A named wilderness landmark associated with the Sword Coast reference.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'undermountain',name:'Undermountain',type:'landmark',parentId:'sword-coast',summary:'A named landmark associated with the Sword Coast reference.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'alaghoon',name:'Alaghôn',type:'city',parentId:'vilhon-reach',summary:'A named place in the Vilhon Reach.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'gulthmere',name:'Gulthmere',type:'landmark',parentId:'vilhon-reach',summary:'A named place in the Vilhon Reach.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'ormpetarr',name:'Ormpetarr',type:'settlement',parentId:'vilhon-reach',summary:'A named place in the Vilhon Reach.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'orsraun-mountains',name:'Orsraun Mountains',type:'landmark',parentId:'vilhon-reach',summary:'A named mountain range in the Vilhon Reach.',source:'Forgotten Realms: Heroes of Faerûn'},
 {id:'moonshea-isles',name:'Moonshae Isles',type:'area',parentId:'trackless-sea',summary:'An island setting for fairy tales and adventure at sea, threatened by a corrupting magical curse.',source:'Forgotten Realms: Heroes of Faerûn'}
];
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let activeTab='discover';
let currentNodeId='faerun';
function activeId(){return typeof activeCampaignIdForLibrary==='function'?activeCampaignIdForLibrary():null;}
function scopeForNew(){return $('locationCampaignScope')?.value||activeId()||'all';}
function visible(item){return typeof isVisibleInActiveCampaign==='function'?isVisibleInActiveCampaign(item):true;}
function setTab(tab){
 activeTab=tab;
 ['discover','create','library'].forEach(name=>{
  const button=root.querySelector('[data-location-tab="'+name+'"]'),view=$('location'+name[0].toUpperCase()+name.slice(1)+'View');
  if(button){button.classList.toggle('active',name===tab);button.setAttribute('aria-selected',String(name===tab));}
  if(view)view.hidden=name!==tab;
 });
 if(tab==='library')renderLibrary();
}
function typeLabel(type){return ({setting:'Setting',region:'Region',realm:'Realm',area:'Area',city:'City',settlement:'Settlement',landmark:'Landmark',shop:'Shop',inn:'Inn / tavern',tavern:'Tavern',temple:'Temple',poi:'Point of interest'})[type]||'Location';}
function locationPathParts(item,seen=new Set()){
 if(!item||seen.has(item.id))return [];
 seen.add(item.id);
 if(Array.isArray(item.referencePath)&&item.referencePath.length)return item.referencePath.slice();
 const parent=item.parentLocationId?savedShops.find(x=>x.id===item.parentLocationId):null;
 return parent?[...locationPathParts(parent,seen),item.title]:[item.title];
}
function locationParentLabel(item){return locationPathParts(item).slice(0,-1).join(' › ');}
function locationParentOptions(selected=''){
 const scope=scopeForNew();
 const available=(Array.isArray(savedShops)?savedShops:[]).filter(item=>scope==='all'||item.campaignId==='all'||item.campaignId===scope);
 available.sort((a,b)=>locationPathParts(a).join(' › ').localeCompare(locationPathParts(b).join(' › ')));
 return '<option value="">No parent · top level</option>'+available.map(item=>'<option value="'+esc(item.id)+'"'+(item.id===selected?' selected':'')+'>'+esc(locationPathParts(item).join(' › ')+' · '+typeLabel(item.locationType==='reference'?(item.referenceType||'landmark'):item.locationType))+'</option>').join('');
}
function refreshLocationParentOptions(){
 const parent=$('locationParent');
 if(parent){const value=parent.value;parent.innerHTML=locationParentOptions(value);}
}
function childrenOf(id){return references.filter(x=>x.parentId===id);}
function nodePath(item){const path=[];let current=item;while(current){path.unshift(current);current=current.parentId?references.find(x=>x.id===current.parentId):null;}return path;}
function regionOf(item){let current=item;while(current&&current.type!=='region')current=current.parentId?references.find(x=>x.id===current.parentId):null;return current?.id||'';}
function renderBreadcrumb(){const node=references.find(x=>x.id===currentNodeId);const path=node?nodePath(node):[];$('locationBreadcrumb').innerHTML=path.map((item,i)=>'<button type="button" data-location-breadcrumb="'+esc(item.id)+'"'+(i===path.length-1?' aria-current="location"':'')+'>'+esc(item.name)+'</button>').join('<span aria-hidden="true">›</span>');}
function renderDiscover(){
 const q=($('locationSearch')?.value||'').trim().toLowerCase(),region=$('locationRegionFilter')?.value||'';
 const searching=!!q;
 const items=searching?references.filter(x=>(x.name+' '+x.summary+' '+x.source+' '+nodePath(x).map(p=>p.name).join(' ')).toLowerCase().includes(q)):childrenOf(currentNodeId).filter(x=>!region||regionOf(x)===region||x.id===region);
 renderBreadcrumb();
 const current=references.find(x=>x.id===currentNodeId);
 $('locationDiscoverHeading').textContent=searching?'Search results':(current?.name||'Explore Faerûn');
 $('locationDiscoverDescription').textContent=searching?'Matching entries from across the reference library. Their full hierarchy is shown beneath each name.':(current?.summary||'Choose a region to begin exploring the Forgotten Realms.');
 $('locationDiscoverList').innerHTML=items.length?items.map(item=>{
  const children=childrenOf(item.id),path=nodePath(item).slice(0,-1).map(p=>p.name).join(' › ');
  return '<article class="location-reference-card'+(item.type==='shop'?' location-reference-card--shop':'')+'"><div class="location-card-meta"><span>'+esc(typeLabel(item.type))+'</span><span>'+esc(item.source||'Reference library')+'</span></div><h4>'+esc(item.name)+'</h4>'+(searching?'<small class="location-hierarchy-path">'+esc(path)+'</small>':'')+'<p>'+esc(item.summary)+'</p><div class="location-reference-actions">'+(children.length?'<button type="button" class="location-explore-button" data-open-location="'+esc(item.id)+'">Explore '+children.length+' '+(children.length===1?'place':'places')+' <span aria-hidden="true">›</span></button>':'')+'<button type="button" class="location-add-button" data-import-location="'+esc(item.id)+'">＋ Add to campaign</button></div></article>';
 }).join(''):'<div class="location-empty">No matching places here. Try another search or go back a level.</div>';
}
function inventoryEligible(item){
 return ['shop','tavern','inn'].includes(item.locationType)||(item.locationType==='reference'&&['shop','tavern','inn'].includes(item.referenceType));
}
function inventoryDatabase(){
 const mundane=(window.PLAYER_MUNDANE_ITEMS||[]).map(item=>({...item,magic:false,description:item.description||window.PLAYER_EQUIPMENT_DATA?.[String(item.name||'').toLowerCase()]||''}));
 const magic=(window.MAGIC_ITEMS||[]).map(item=>({name:item.name,category:'Magic Items',cost:'',weight:'',meta:[item.rarity,item.type,item.attunement?'Attunement':''].filter(Boolean).join(' · '),magic:true,description:item.description||''}));
 return [...mundane,...magic];
}
function inventoryDatabaseMatch(name){const key=String(name||'').trim().toLowerCase();return key?inventoryDatabase().find(item=>String(item.name||'').trim().toLowerCase()===key):null;}
function renderInventoryPicker(form){
 if(!form)return;
 const search=(form.querySelector('[data-inventory-picker-search]')?.value||'').trim().toLowerCase(),category=form.querySelector('[data-inventory-picker-category]')?.value||'All items';
 const all=inventoryDatabase(),filtered=all.filter(item=>(category==='All items'||item.category===category)&&(!search||(item.name+' '+item.category+' '+(item.meta||'')+' '+(item.description||'')).toLowerCase().includes(search)));
 const results=filtered.slice(0,60);form._inventoryPickerResults=results;
 const host=form.querySelector('[data-inventory-picker-results]');
 if(host)host.innerHTML=results.length?results.map((item,index)=>'<button type="button" class="location-inventory-picker-result" data-inventory-pick-index="'+index+'"><span><strong>'+esc(item.name)+'</strong><small>'+esc(item.category)+' · '+esc(item.cost||'No listed price')+(item.weight?' · '+esc(item.weight):'')+(item.meta?' · '+esc(item.meta):'')+'</small></span><b>＋</b></button>').join(''):'<p class="location-inventory-empty">No matching items found.</p>';
 const count=form.querySelector('[data-inventory-picker-count]');if(count)count.textContent=filtered.length+' items';
}
const quickStockProfiles=[
 {id:'variety',label:'Variety shop',sources:['outfitter','alchemist','bowyer','bookseller','tailor','jeweller'],mix:true},
 {id:'weaponsmith',label:'Weapon shop',sources:['weaponsmith']},
 {id:'armourer',label:'Armourer',sources:['armourer']},
 {id:'outfitter',label:'Adventuring supplies',sources:['outfitter']},
 {id:'alchemist',label:'Alchemist',sources:['alchemist']},
 {id:'arcane',label:'Magic shop',sources:['arcane','scrollwright'],special:true},
 {id:'bowyer',label:'Bowyer',sources:['bowyer']},
 {id:'locksmith',label:'Locksmith',sources:['locksmith']}
];
function quickStockSourceCategory(id){return ({armourer:'Armour',weaponsmith:'Weapons',bowyer:'Weapons',outfitter:'Adventuring Gear',alchemist:'Potions & Alchemy',arcane:'Magic Items',scrollwright:'Magic Items',temple:'Religious Goods',locksmith:'Tools & Security',tailor:'Clothing',blackmarket:'Specialist Goods',peddler:'General Goods',stable:'Mounts & Vehicles',bookseller:'Books & Maps',jeweller:'Jewellery',monsterhandler:'Specialist Goods'})[id]||'General Goods';}
function quickStockShuffle(items){const copy=items.slice();for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}return copy;}
function quickStockCandidates(profile){
 const sources=(typeof SHOP_TYPES!=='undefined'?SHOP_TYPES:[]).filter(shop=>profile.sources.includes(shop.id)),items=[];
 sources.forEach(shop=>{
  (shop.stock||[]).forEach(row=>items.push({name:row[0],price:row[1],description:row[2]||'',category:quickStockSourceCategory(shop.id),magicItemName:''}));
  if(profile.special)(shop.special||[]).forEach(row=>items.push({name:row[0],price:row[2],description:row[3]||'',category:'Magic Items · '+row[1],magicItemName:row[0]}));
 });
 if(profile.mix&&sources.length){
  const unusual=sources.flatMap(shop=>(shop.special||[]).map(row=>({name:row[0],price:row[2],description:row[3]||'',category:'Unusual finds',magicItemName:row[0]})));
  items.push(...quickStockShuffle(unusual).slice(0,2));
 }
 const seen=new Set();return quickStockShuffle(items).filter(item=>{const key=item.name.toLowerCase();if(seen.has(key))return false;seen.add(key);return true;});
}
function renderQuickStockPreview(form,items){
 form._quickStockPreview=items;
 const host=form.querySelector('[data-quick-stock-preview]');
 if(!host)return;
 host.innerHTML=items.length?'<div class="location-quick-stock-preview-heading"><strong>'+items.length+' suggested items</strong><span>Untick anything you do not want.</span></div>'+items.map((item,index)=>'<label class="location-quick-stock-option"><input type="checkbox" checked data-quick-stock-item="'+index+'"><span><strong>'+esc(item.name)+'</strong><small>'+esc(item.category)+' · '+esc(item.price||'Price on request')+'</small></span></label>').join('')+'<button type="button" class="location-inventory-add" data-quick-stock-add>Add selected items to inventory</button>':'<p class="location-inventory-empty">No new items available for this selection. They may already be in stock.</p>';
}
function generateQuickStock(form){
 const profile=quickStockProfiles.find(x=>x.id===form.dataset.quickStockProfile)||quickStockProfiles[0],size=form.querySelector('[data-quick-stock-size]')?.value||'standard',count=({small:8,standard:14,large:20})[size]||14;
 const existing=new Set((form._quickStockLocation?.inventory||[]).map(x=>String(x.name||'').trim().toLowerCase()));
 const candidates=quickStockCandidates(profile).filter(item=>!existing.has(item.name.toLowerCase()));
 renderQuickStockPreview(form,candidates.slice(0,count));
}
function renderInventory(item){
 const inventory=Array.isArray(item.inventory)?item.inventory:[];
 const rows=inventory.length?inventory.map(entry=>'<div class="location-inventory-item"><div class="location-inventory-item-main"><strong>'+esc(entry.name)+'</strong><small>'+esc([entry.category,entry.price?entry.price:null].filter(Boolean).join(' · '))+'</small>'+(entry.description?'<p>'+esc(entry.description)+'</p>':'')+'</div><label class="location-inventory-quantity">Qty<input type="number" min="0" step="1" value="'+esc(entry.quantity??1)+'" data-inventory-quantity-location="'+esc(item.id)+'" data-inventory-quantity-id="'+esc(entry.id)+'" aria-label="Quantity of '+esc(entry.name)+'"></label><button type="button" class="location-inventory-remove" data-inventory-remove-location="'+esc(item.id)+'" data-inventory-remove-id="'+esc(entry.id)+'" aria-label="Remove '+esc(entry.name)+'">Remove</button></div>').join(''):'<p class="location-inventory-empty">Nothing in stock yet. Add the first item below.</p>';
 const categories=['All items',...new Set(inventoryDatabase().map(entry=>entry.category))];
 const categoryOptions=categories.map(value=>'<option value="'+esc(value)+'">'+esc(value)+'</option>').join('');
 return '<details class="location-inventory"><summary>Inventory <span>'+inventory.length+'</span></summary><div class="location-inventory-content"><div class="location-inventory-list">'+rows+'</div><form class="location-inventory-form" data-inventory-form="'+esc(item.id)+'" data-quick-stock-profile="variety"><div class="location-inventory-form-heading">Add items</div><details class="location-quick-stock"><summary>Quick stock generator <small>Build a starter inventory in seconds</small></summary><div class="location-quick-stock-content"><div class="location-quick-stock-profiles"><button type="button" data-quick-stock-profile="variety" class="active">Variety shop</button><button type="button" data-quick-stock-profile="weaponsmith">Weapon shop</button><button type="button" data-quick-stock-profile="armourer">Armourer</button><button type="button" data-quick-stock-profile="outfitter">Adventuring supplies</button><button type="button" data-quick-stock-profile="alchemist">Alchemist</button><button type="button" data-quick-stock-profile="arcane">Magic shop</button><button type="button" data-quick-stock-profile="bowyer">Bowyer</button><button type="button" data-quick-stock-profile="locksmith">Locksmith</button></div><div class="location-quick-stock-controls"><label>Inventory size<select data-quick-stock-size><option value="small">Small · 8 items</option><option value="standard" selected>Standard · 14 items</option><option value="large">Large · 20 items</option></select></label><button type="button" class="location-inventory-add" data-quick-stock-generate>Generate preview</button></div><div data-quick-stock-preview class="location-quick-stock-preview"><p class="location-inventory-empty">Choose a shop style and generate a preview. Nothing is added until you confirm.</p></div></div></details><details class="location-inventory-picker"><summary>Browse item database <small data-inventory-picker-count>Open to search</small></summary><input type="search" data-inventory-picker-search placeholder="Search weapons, gear, tools and magic items…"><select data-inventory-picker-category aria-label="Filter item category">'+categoryOptions+'</select><div class="location-inventory-picker-results" data-inventory-picker-results></div></details><label>Item name<input type="text" maxlength="100" required data-inventory-name placeholder="Choose from the database or enter a custom item"></label><div class="location-inventory-form-row"><label>Category<input type="text" maxlength="60" data-inventory-category placeholder="e.g. Potion"></label><label>Price<input type="text" maxlength="40" data-inventory-price placeholder="e.g. 50 gp"></label><label>Quantity<input type="number" min="0" max="9999" step="1" value="1" data-inventory-new-quantity></label></div><label>Description<textarea rows="2" maxlength="800" data-inventory-description placeholder="Optional details, properties or notes"></textarea></label><button type="submit" class="location-inventory-add">＋ Add to inventory</button></form></div></details>';
}
function associatedNpcHtml(item){const records=(window.npcState?.saved||[]).filter(n=>n.locationId===item.id||((n.locationReferenceId||n.referenceLocationId)&&(n.locationReferenceId||n.referenceLocationId)===(item.referenceKey||item.referenceId))||(n.locationName&&n.locationName===item.title));if(!records.length)return '';return '<div class="location-associated-npcs"><strong>People here</strong><div>'+records.map(n=>'<button type="button" data-location-open-npc="'+esc(n.id)+'">'+esc(n.name)+'</button>').join('')+'</div></div>';}
function renderLibrary(){
 const q=($('locationLibrarySearch')?.value||'').trim().toLowerCase(),scope=$('locationLibraryScope')?.value||'current';
 const records=(Array.isArray(savedShops)?savedShops:[]).filter(x=>(scope==='all'||visible(x))&&(!q||(x.title+' '+(x.area||'')+' '+locationPathParts(x).join(' ')+' '+(x.summary||'')+' '+(x.notes||'')+' '+(Array.isArray(x.inventory)?x.inventory.map(i=>i.name).join(' '):'')).toLowerCase().includes(q)));
 $('locationLibraryCount').textContent=records.length;
 const cards=records.map(item=>'<article class="location-saved-card" data-location-card="'+esc(item.id)+'"><div class="location-card-meta"><span>'+esc(typeLabel(item.locationType==='shop'?'shop':item.locationType==='tavern'?'tavern':item.locationType==='settlement'?'settlement':item.locationType==='reference'?(item.referenceType||'landmark'):item.locationType==='poi'?'poi':item.locationType))+'</span><span>'+esc(item.area||'')+'</span></div><h4>'+esc(item.title)+'</h4>'+(locationParentLabel(item)?'<small class="location-hierarchy-path">'+esc(locationParentLabel(item))+'</small>':'')+'<p>'+esc(item.summary||'No description yet.')+'</p>'+associatedNpcHtml(item)+(item.source?'<small class="location-source-label">From '+esc(item.source)+'</small>':'')+(inventoryEligible(item)?renderInventory(item):'')+'<details class="location-notes"><summary>Campaign notes</summary><textarea data-location-note="'+esc(item.id)+'" rows="2" placeholder="Add a note…">'+esc(item.notes||'')+'</textarea></details><div class="location-card-actions"><select data-location-scope="'+esc(item.id)+'" aria-label="Location campaign assignment">'+campaignOptions(item.campaignId||'all')+'</select><button type="button" data-delete-location="'+esc(item.id)+'" aria-label="Delete '+esc(item.title)+'">Delete</button></div></article>').join('');
 $('locationLibraryList').innerHTML=cards||'<div class="location-empty">No locations here yet. Discover a place from the reference library or create your own.</div>';
}
function campaignOptions(selected){
 let data=DMStorage.read('dm-companion-campaign-journal-v1',null),campaigns=Array.isArray(data?.campaigns)?data.campaigns:(data?.id?[data]:[]);
 return '<option value="all"'+(selected==='all'?' selected':'')+'>All campaigns</option>'+campaigns.map(c=>'<option value="'+esc(c.id)+'"'+(selected===c.id?' selected':'')+'>'+esc(c.name||'Untitled Campaign')+'</option>').join('');
}
function addRecord(record){
 if(typeof saveShop!=='function'){alert('Location storage is unavailable.');return null;}
 saveShop({...record,campaignId:record.campaignId||scopeForNew()});
 if(typeof refreshHomeBadges==='function')refreshHomeBadges();
 refreshLocationParentOptions();
 return Array.isArray(savedShops)?savedShops[0]||null:null;
}
function importReference(id){
 const item=references.find(x=>x.id===id);if(!item)return;
 const existing=savedShops.find(x=>x.referenceKey===item.id&&x.campaignId===scopeForNew());
 if(existing){alert('This reference is already in your location library.');return;}
 const path=nodePath(item),parentPath=path.slice(0,-1).map(x=>x.name).join(' › ');
 addRecord({title:item.name,summary:item.summary,area:parentPath,locationType:'reference',referenceType:item.type,source:item.source||'Forgotten Realms reference',sourceDetail:item.sourceDetail||'',referenceKey:item.id,referenceId:item.id,referenceParentId:item.parentId||'',referencePath:path.map(x=>x.name),notes:'',campaignId:scopeForNew()});
 setTab('library');
}
function createLocation(event){
 event.preventDefault();
 const title=$('locationName').value.trim();if(!title)return;
 let parentLocationId=$('locationParent')?.value||'';
 const newParentName=$('locationParentName')?.value.trim()||'';
 if(newParentName){
  const parent=addRecord({title:newParentName,locationType:$('locationParentType').value,area:'',summary:'',campaignId:scopeForNew(),notes:'',parentLocationId});
  parentLocationId=parent?.id||'';
 }
 addRecord({title,locationType:$('locationType').value,area:$('locationArea').value.trim(),summary:$('locationDescription').value.trim(),campaignId:scopeForNew(),notes:'',parentLocationId});
 $('locationCreateForm').reset();
 const scope=$('locationCampaignScope');if(scope)scope.value=activeId()||'all';
 refreshLocationParentOptions();
 setTab('library');
}
function openShopScreen(){if(typeof populateShopSelects==='function')populateShopSelects();if(typeof renderShopCatalogue==='function')renderShopCatalogue();if(typeof populateCampaignVisibilitySelects==='function')populateCampaignVisibilitySelects();setTab('discover');renderDiscover();renderLibrary();showAppScreen('shopsScreen');}
function openSavedLocationById(id){openShopScreen();setTab('library');requestAnimationFrame(()=>{const card=root.querySelector('[data-location-card="'+CSS.escape(id)+'"]');if(card){card.scrollIntoView({behavior:'smooth',block:'center'});card.classList.add('campaign-link-highlight');setTimeout(()=>card.classList.remove('campaign-link-highlight'),1600);}});}
window.openShopScreen=openShopScreen;window.openSavedLocationById=openSavedLocationById;
root.addEventListener('click',event=>{const b=event.target.closest('[data-location-open-npc]');if(b&&typeof window.openSavedNpcById==='function')window.openSavedNpcById(b.dataset.locationOpenNpc);});
root.querySelectorAll('[data-location-tab]').forEach(b=>b.addEventListener('click',()=>setTab(b.dataset.locationTab)));
$('locationSearch').addEventListener('input',renderDiscover);
$('locationRegionFilter').innerHTML='<option value="">All regions</option>'+references.filter(x=>x.type==='region').map(x=>'<option value="'+esc(x.id)+'">'+esc(x.name)+'</option>').join('');
$('locationRegionFilter').addEventListener('change',renderDiscover);
$('locationBreadcrumb').addEventListener('click',e=>{const b=e.target.closest('[data-location-breadcrumb]');if(b){currentNodeId=b.dataset.locationBreadcrumb;$('locationSearch').value='';renderDiscover();}});
$('locationCreateForm').addEventListener('submit',createLocation);
$('locationCampaignScope').addEventListener('change',refreshLocationParentOptions);
$('locationLibrarySearch').addEventListener('input',renderLibrary);
$('locationLibraryScope').addEventListener('change',renderLibrary);
$('locationDiscoverList').addEventListener('click',e=>{const open=e.target.closest('[data-open-location]');if(open){currentNodeId=open.dataset.openLocation;$('locationSearch').value='';$('locationRegionFilter').value='';renderDiscover();return;}const b=e.target.closest('[data-import-location]');if(b)importReference(b.dataset.importLocation);});
$('locationLibraryList').addEventListener('change',e=>{const s=e.target.closest('[data-location-scope]');if(!s)return;const item=savedShops.find(x=>x.id===s.dataset.locationScope);if(item){item.campaignId=s.value;DMStorage.write('dm-companion-saved-shops-v1',savedShops);renderLibrary();if(typeof refreshHomeBadges==='function')refreshHomeBadges();}});
$('locationLibraryList').addEventListener('input',e=>{const search=e.target.closest('[data-inventory-picker-search]');if(search){renderInventoryPicker(search.closest('form'));return;}const t=e.target.closest('[data-location-note]');if(!t)return;const item=savedShops.find(x=>x.id===t.dataset.locationNote);if(item){item.notes=t.value;DMStorage.write('dm-companion-saved-shops-v1',savedShops);}});
$('locationLibraryList').addEventListener('change',e=>{const filter=e.target.closest('[data-inventory-picker-category]');if(filter)renderInventoryPicker(filter.closest('form'));});
$('locationLibraryList').addEventListener('toggle',e=>{const picker=e.target.closest('.location-inventory-picker');if(picker?.open)renderInventoryPicker(picker.closest('form'));},true);
$('locationLibraryList').addEventListener('change',e=>{
 const quantity=e.target.closest('[data-inventory-quantity-location]');
 if(!quantity)return;
 const location=savedShops.find(x=>x.id===quantity.dataset.inventoryQuantityLocation),entry=location?.inventory?.find(x=>x.id===quantity.dataset.inventoryQuantityId);
 if(!entry)return;
 const previous=entry.quantity;entry.quantity=Math.max(0,Math.min(9999,parseInt(quantity.value,10)||0));
 if(!DMStorage.write('dm-companion-saved-shops-v1',savedShops)){entry.quantity=previous;quantity.value=previous;alert('Unable to save inventory in this browser. Check available storage.');}
});
$('locationLibraryList').addEventListener('change',e=>{
 const name=e.target.closest('[data-inventory-name]');if(!name)return;
 const match=inventoryDatabaseMatch(name.value);if(!match)return;
 const form=name.closest('form');if(!form)return;
 const category=form.querySelector('[data-inventory-category]'),price=form.querySelector('[data-inventory-price]'),description=form.querySelector('[data-inventory-description]');
 if(category&&!category.value)category.value=match.magic?[match.meta].filter(Boolean).join(' · '):match.category;
 if(price&&!price.value&&match.cost&&match.cost!=='—')price.value=match.cost;
 if(description&&!description.value)description.value=match.description||'';
});
$('locationLibraryList').addEventListener('submit',e=>{
 const form=e.target.closest('[data-inventory-form]');if(!form)return;
 e.preventDefault();
 const name=form.querySelector('[data-inventory-name]').value.trim();if(!name)return;
 const location=savedShops.find(x=>x.id===form.dataset.inventoryForm);if(!location)return;
 const selectedItem=inventoryDatabaseMatch(name);
 const entry={id:Date.now()+'-'+Math.random().toString(36).slice(2,8),name,category:form.querySelector('[data-inventory-category]').value.trim()||(selectedItem?(selectedItem.magic?selectedItem.meta:selectedItem.category):''),price:form.querySelector('[data-inventory-price]').value.trim()||(selectedItem?.cost&&selectedItem.cost!=='—'?selectedItem.cost:''),quantity:Math.max(0,Math.min(9999,parseInt(form.querySelector('[data-inventory-new-quantity]').value,10)||0)),description:form.querySelector('[data-inventory-description]').value.trim()||(selectedItem?.description||''),magicItemName:selectedItem?.magic?selectedItem.name:''};
 const previous=Array.isArray(location.inventory)?location.inventory:null;
 location.inventory=[...(previous||[]),entry];
 if(!DMStorage.write('dm-companion-saved-shops-v1',savedShops)){if(previous)location.inventory=previous;else delete location.inventory;alert('Unable to save inventory in this browser. Check available storage.');return;}
 renderLibrary();
});
$('locationLibraryList').addEventListener('click',e=>{
 const profileButton=e.target.closest('[data-quick-stock-profile]');
 if(profileButton){const form=profileButton.closest('form');if(!form)return;form.dataset.quickStockProfile=profileButton.dataset.quickStockProfile;form.querySelectorAll('[data-quick-stock-profile]').forEach(button=>button.classList.toggle('active',button===profileButton));const preview=form.querySelector('[data-quick-stock-preview]');if(preview)preview.innerHTML='<p class="location-inventory-empty">Generate a preview to see the suggested stock.</p>';form._quickStockPreview=[];return;}
 const generate=e.target.closest('[data-quick-stock-generate]');
 if(generate){const form=generate.closest('form');if(form){form._quickStockLocation=savedShops.find(x=>x.id===form.dataset.inventoryForm);generateQuickStock(form);}return;}
 const addQuick=e.target.closest('[data-quick-stock-add]');
 if(addQuick){const form=addQuick.closest('form'),location=form&&savedShops.find(x=>x.id===form.dataset.inventoryForm);if(!form||!location)return;const chosen=[...form.querySelectorAll('[data-quick-stock-item]:checked')].map(input=>form._quickStockPreview?.[Number(input.dataset.quickStockItem)]).filter(Boolean);if(!chosen.length)return;const previous=Array.isArray(location.inventory)?location.inventory:null,existing=new Set((previous||[]).map(x=>String(x.name||'').trim().toLowerCase()));const additions=chosen.filter(item=>!existing.has(item.name.toLowerCase())).map(item=>({id:Date.now()+'-'+Math.random().toString(36).slice(2,8),name:item.name,category:item.category,price:item.price,quantity:1,description:item.description,magicItemName:item.magicItemName||''}));if(!additions.length){alert('Those items are already in this inventory.');return;}location.inventory=[...(previous||[]),...additions];if(!DMStorage.write('dm-companion-saved-shops-v1',savedShops)){if(previous)location.inventory=previous;else delete location.inventory;alert('Unable to save inventory in this browser. Check available storage.');return;}renderLibrary();return;}
 const picked=e.target.closest('[data-inventory-pick-index]');
 if(picked){const form=picked.closest('form'),item=form?._inventoryPickerResults?.[Number(picked.dataset.inventoryPickIndex)];if(!form||!item)return;form.querySelector('[data-inventory-name]').value=item.name;form.querySelector('[data-inventory-category]').value=item.magic?(item.meta||'Magic Items'):item.category;form.querySelector('[data-inventory-price]').value=item.cost&&item.cost!=='—'?item.cost:'';form.querySelector('[data-inventory-description]').value=item.description||'';const picker=picked.closest('.location-inventory-picker');if(picker)picker.open=false;return;}
 const button=e.target.closest('[data-inventory-remove-location]');if(!button)return;
 const location=savedShops.find(x=>x.id===button.dataset.inventoryRemoveLocation);if(!location)return;
 const previous=Array.isArray(location.inventory)?location.inventory:[];
 location.inventory=previous.filter(x=>x.id!==button.dataset.inventoryRemoveId);
 if(!DMStorage.write('dm-companion-saved-shops-v1',savedShops)){location.inventory=previous;alert('Unable to save inventory in this browser. Check available storage.');return;}
 renderLibrary();
});
$('locationLibraryList').addEventListener('click',e=>{const b=e.target.closest('[data-delete-location]');if(!b)return;if(!confirm('Delete this location?'))return;savedShops=savedShops.filter(x=>x.id!==b.dataset.deleteLocation);DMStorage.write('dm-companion-saved-shops-v1',savedShops);renderLibrary();if(typeof refreshHomeBadges==='function')refreshHomeBadges();});

function mountSpecialistTools(){
 const mount=$('locationSpecialistTools');
 if(!mount)return;
 const tools=[
  ['shopCatalogue','Shop catalogue & stock','Browse standard stock, search items and save a shop to this campaign.'],
  ['shopGenerator','Generate a shop','Create a shop with a business type, proprietor, local lore, featured stock and unusual finds.'],
  ['shopTavernPanel','Create a tavern or inn','Generate an atmosphere, proprietor, food, drink and a memorable feature.']

 

 ];
 tools.forEach(([id,title,description])=>{
  const panel=$(id);if(!panel)return;
  panel.hidden=false;
  const details=document.createElement('details');
  details.className='location-specialist-card';
  const summary=document.createElement('summary');
  summary.textContent=title;
  const intro=document.createElement('p');
  intro.className='location-specialist-description';
  intro.textContent=description;
  details.append(summary,intro,panel);
  mount.appendChild(details);
 });
 const legacy=$('locationLegacyTools');
 if(legacy)legacy.hidden=true;
 mount.addEventListener('click',event=>{
  const button=event.target.closest('#saveCatalogueShop,#saveGeneratedShop,#saveTavern');
  if(!button)return;
  const scope=$('locationCampaignScope')?.value||activeId()||'all';
  ['catalogueCampaignVisibility','tavernCampaignVisibility','generatedShopCampaignVisibility'].forEach(id=>{
   const select=$(id);if(select)select.value=scope;
  });
 },true);
 mount.addEventListener('click',event=>{
  if(event.target.closest('#saveCatalogueShop,#saveGeneratedShop,#saveTavern')){
   renderLibrary();
   if(typeof refreshHomeBadges==='function')refreshHomeBadges();
  }
 });
}

$('locationCampaignScope').innerHTML=campaignOptions(activeId()||'all');
refreshLocationParentOptions();
mountSpecialistTools();
renderDiscover();renderLibrary();
window.refreshPlannerLocations=function(){renderDiscover();renderLibrary();};
})();
