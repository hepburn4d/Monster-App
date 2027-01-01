## Quick Reference expansion stays below sticky search — 1 January 2027

- Corrected category auto-scroll so an expanded reference group is positioned immediately below the sticky search/header rather than scrolling underneath it.
- The scroll offset is measured from the visible bottom edge of the sticky header at the moment the group expands, with a small 12px breathing gap. This adapts to the header's actual rendered height on desktop and mobile.
- Keeps the existing delegated click handling, smooth motion and no-scroll-on-collapse behaviour. No reference content, saved data, storage keys or backup formats changed. Updated the Quick Reference script cache token.
- Static JavaScript syntax check, GitHub Pages deployment and owner verification on mobile Safari remain required.

## Quick Reference category auto-scroll — 1 January 2027

- When a user opens a collapsed Quick Reference category, the category smoothly scrolls to the top of the viewport after the native details element expands. This gives the expanded content a consistent reading position instead of leaving the heading wherever it happened to be in the page.
- The scroll is delegated from the existing Quick Reference groups container, so it continues to work after search results re-render the category markup. Collapsing a category does not trigger a scroll.
- Uses native `requestAnimationFrame` and `scrollIntoView`; no dependencies or timers added. Updated the Quick Reference script cache token. No reference content, saved data, storage keys or backup formats changed.
- Static JavaScript syntax check and GitHub Pages deployment are required; owner verification on mobile Safari remains outstanding.

## Landing card height and Fate alignment — 1 January 2027

- Matched the mobile Adventurers card height to the standard compact landing cards (94px, or 88px on very narrow screens).
- Reduced the Fate card wrapper and inner card to the same heights, removing the extra vertical space that made the Fate tile taller than its neighbours.
- Vertically centred the Fate title and description to match the other landing cards, while keeping the quick D20 top-right at its existing reduced size.
- CSS-only presentation change; no JavaScript, navigation, saved data, storage keys or backup formats changed. Updated the stylesheet cache token.
- Static source review completed; GitHub Pages deployment and owner verification on mobile Safari remain required.

## Fate quick D20 top alignment — 1 January 2027

- Moved the compact Fate quick D20 from the bottom-right to the top-right of its card on mobile. The 70px / 65px sizes and proportional number sizing are retained.
- Updated the small-screen positioning explicitly so the die aligns to the top edge at both supported mobile breakpoints. The Fate card's reserved right-side text space remains in place.
- CSS-only presentation change; no JavaScript, navigation, saved data, storage keys or backup formats changed. Refreshed the stylesheet cache token.
- Static source review completed; GitHub Pages deployment and owner verification, particularly on mobile Safari, remain required.

## Fate quick D20 size correction — 1 January 2027

- Reduced the mobile Fate quick D20 by 40% from the previous oversized treatment: 116px to 70px on screens up to 520px, and 108px to 65px on screens up to 360px.
- Reduced the displayed die number proportionally and tightened the reserved right-side card padding so the Fate title retains usable space. The die remains anchored at the bottom-right.
- CSS-only presentation change. No JavaScript, navigation, saved data, storage keys or backup formats changed. Updated the stylesheet cache token in `index.html`.
- Static source review completed; GitHub Pages deployment and owner verification on mobile Safari remain required. Do not consider the visual adjustment tested until confirmed in the live app.

## Compact landing cards and larger Fate die — 1 January 2027

- Reduced the vertical padding and minimum height of the mobile section cards to make the two-column landing grid feel flatter and more deliberate.
- Enlarged the Fate quick D20 to approximately twice its previous mobile size and anchored it to the bottom-right of its card. The Fate title area reserves space so the die does not obscure the label.
- Kept the two-column layout, card artwork, badges, section navigation and full-width Settings panel. The adjustment is CSS-only; no JavaScript, saved data, storage keys or backup formats changed.
- Updated the stylesheet cache token in `index.html`. Static CSS inspection completed; live deployment and owner testing on mobile Safari remain outstanding.
 
## Mobile landing page: two-column navigation — 1 January 2027

- Changed the mobile home-screen section navigation from a single column of wide rows to a two-column grid, retaining all existing section buttons, artwork, colour accents, badges and click targets.
- Compact card sizing and two-line description clamping keep the grid readable on narrow phones. The Fate card's quick D20 remains independently tappable and has been reduced to fit its narrower card.
- Settings remains a separate full-width panel below the section grid; its expand/collapse behaviour, toolkit-mode controls, import/export and clear-data actions are unchanged.
- CSS-only layout change. No navigation handlers, section visibility rules, campaign or character data, storage keys or backup formats changed. Updated the stylesheet cache token in `index.html`.
- Static layout inspection completed; no JavaScript was changed. GitHub Pages deployment and owner verification on desktop and mobile Safari remain required. Do not consider the change tested until the owner checks the live landing page, all section buttons, quick D20 and Settings panel.

## Campaign location connectors: soften route bends — 1 January 2027

- Replaced the sharp multi-segment zig-zag between consecutive location groups with a single cubic Bézier curve and a restrained alternating sideways bow (7–14px based on available width).
- Simplified the dash pattern to evenly spaced dashes and reduced stroke width slightly, so the connector reads as one quiet, gently curving route rather than a series of hard direction changes.
- Preserved the rule that connectors appear only between immediately adjacent location groups; no route crosses standalone entries. Location-group outlines, the one open corner, event ordering and responsive positioning are unchanged.
- No saved campaign data, event IDs, storage keys or backup formats changed. Updated Campaign JavaScript cache token. Static checks and Pages deployment must pass; owner visual verification on desktop and iOS Safari remains required.

## Campaign location sketch: sharpened right-angle joins — 1 January 2027

- Refined the three joined corners of each location-group ink outline into crisp near-90-degree turns using short axis-aligned segments instead of diagonal corner cuts.
- Kept the top-right corner as the one intentional opening. The uneven line rhythm, pressure gradients, echo marks, outward side-stroke spacing, route connector and responsive SVG sizing remain unchanged.
- No campaign grouping/rendering behaviour, event data, saved records, IDs, storage keys or backup formats changed. Updated the Campaign JavaScript cache token. Static checks and Pages deployment must pass; owner visual verification on desktop and iOS Safari remains required.

## Campaign location sketch: three connected corners and one open corner — 1 January 2027

- Corrected the hand-drawn location-group SVG so its top-left, bottom-left and bottom-right corners meet continuously. The top-right corner is the only intentionally open corner.
- Removed the remaining straight separator beneath location headers. The earlier cleanup rule had been overridden by a later location-cluster rule that reintroduced the 1px bottom border; the final scoped override now comes after that styling.
- Kept the pressure-varied ink gradients, retrace marks, responsive SVG sizing, dashed route between adjacent location groups and session outer frame.
- No campaign event rendering, grouping, saved data, IDs, storage keys or backup formats changed. Updated Campaign CSS/JavaScript cache tokens. GitHub Actions and Pages deployment checks must pass; owner visual verification on desktop and iOS Safari remains required.

## Campaign map legacy entry-border cleanup — 1 January 2027

- Removed the legacy thin bottom separator from each location route and any remaining left/right border, outline, pseudo-element or box-shadow edge from journal entries inside the session map, including quest entries.
- Kept the intentional hand-drawn location-group SVG outlines and the dashed map route between adjacent location groups. The parchment session's outer frame and expanded detail-panel styling are unchanged.
- CSS-only presentation change; no campaign event data, location grouping, IDs, storage keys or backup formats changed. Updated stylesheet cache token. Static regression and Pages deployment checks are required; owner still needs to verify live appearance on desktop and iOS Safari.

## Campaign location side-stroke alignment refinement — 1 January 2027

- Refined the horizontal spacing so only the left and right vertical ink strokes move outward by approximately 20px. The top and bottom strokes retain their previous positions; the small offset echo marks on the side strokes move with them.
- Kept the SVG canvas at its original width to avoid shifting or stretching the horizontal strokes. The side translations use inline SVG transforms and remain responsive with the group width.
- Corrected SVG string concatenation in the split echo marks after the regression check identified a JavaScript parse error; the script cache token was advanced again for the correction.
- No location grouping, dashed route connectors, session event rendering, saved data, event IDs, storage keys or backup formats changed. Updated Campaign asset cache tokens. Regression checks, Pages deployment and owner verification on desktop/iOS Safari remain required.

## Campaign location outlines and map-style route connectors — 1 January 2027

- Moved the left and right hand-ink outline strokes outward by approximately 20px each. The top and bottom strokes, pressure variation, open corners and no-fill parchment treatment are unchanged.
- Replaced the old connector between standalone journal event icons with a subtle, dashed, angular route that runs only between consecutive location-group outlines. It alternates direction slightly to suggest a hand-drawn map route and does not cross intervening standalone entries.
- Standalone notes, time passages, rests and encounters no longer generate route lines around the session area. A route is drawn only where two location groups are direct neighbours in the journal.
- The connector is a pointer-transparent inline SVG layer behind the location groups. No map asset, timer, animation loop, external dependency or new storage field is used.
- No campaign grouping, event data, event IDs, order, linked records, storage keys or backup formats changed. Updated Campaign JavaScript and stylesheet cache tokens. Static regression and Pages deployment checks are required; live desktop and iOS Safari presentation remains for owner verification.

## Campaign location outline — open, pressure-varied pen strokes — 1 January 2027

- Removed the faint parchment background fill from each location group; the existing paper surface now shows through unchanged.
- Replaced the closed, wavy rectangular outline with four independent, mostly straight strokes. Each side has small hand-drawn deviations, sharper directional changes and visible gaps at the corners so the ends do not quite meet.
- Added subtle, irregular opacity variation along each stroke using inline SVG gradients, suggesting changing pen pressure. A few short, faint retraced marks add natural ink variation without making the long edges overly wavy.
- The SVG remains decorative and pointer-transparent. Its gradient IDs are unique per group. No timers, animation loops, external assets or dependencies were added.
- No session grouping, event rendering, saved records, IDs, storage keys or backup formats changed. Updated Campaign CSS/JavaScript cache tokens. Static regression checks and Pages deployment are required; live appearance and iOS Safari verification remain with the app owner.

## Campaign location grouping quill-ink refinement — 1 January 2027

- Removed the redundant LOCATION caption above the existing location name; the engraved icon, name and in-world date/time remain in the group header.
- Replaced the neat CSS rounded double-border with two hand-drawn SVG ink strokes. The primary line now has an uneven, subtly wavering path with varied bends and spacing; a lighter, slightly offset echo gives the impression of quill marks and small re-traces on parchment rather than a perfect UI outline.
- The outline remains a decorative, pointer-transparent layer behind the grouped entries and scales with the container. Its stroke width is kept consistent when scaled. The SVG is inline, so no external image, network dependency or additional asset is required.
- No grouping logic, session/event records, IDs, event ordering, location links, storage keys or backup formats changed. Updated Campaign CSS/JavaScript cache tokens.
- Static regression checks and GitHub Pages deployment must pass. Owner visual verification in the live app, especially iOS Safari, remains required; do not consider the new outline tested until confirmed.

## Campaign session location groups — 1 January 2027

- Changed session-journal rendering so each location begins a visual group. Entries added after that location are placed inside its group until the next location is added; entries before the first location remain standalone. Because session events are stored newest-first, grouping is reconstructed from a reversed display copy and then rendered with the journal's existing newest-first presentation.
- The group header retains the existing engraved location illustration and name, adds a small LOCATION label and in-world date/time, and keeps the existing expandable location details and linked-location action.
- Added a restrained, irregular double-stroke ink outline around the location and its associated entries. The box scales with its contents, including on narrow screens. The session-wide dotted route connector is kept for entries outside location groups and does not run through the grouped contents.
- All grouping is derived at render time. No session/event records, event IDs, timestamps, ordering in storage, linked records, clock data, storage keys or backup formats were changed. Existing add, edit, delete and location-link handlers remain in place.
- Updated Campaign JavaScript and stylesheet cache tokens. Automated static regression checks and GitHub Pages deployment must pass; the owner must verify the appearance, multiple-location grouping, add/edit/delete behaviour and iOS Safari layout in the live app before the change is considered tested.

## Solo story guided scroll navigation — 1 January 2027

- Changed Solo story transitions so choosing a route, hub lead, story option or encounter outcome scrolls smoothly to the next scene heading after the runner has rendered it. The Previous step action uses the same navigation behaviour.
- Added guided scrolling when an optional LOOK CLOSER action opens its check form, when its result is revealed, when a player cancels back to the observation list, and when a main skill-check result appears.
- Added a restrained, brief warm-gold arrival outline to the section being brought into view. The scroll uses the nearest scrollable ancestor, includes a small top margin and respects the device's `prefers-reduced-motion` setting; a fallback is retained for browsers without `scrollIntoView`.
- No story text, story-step IDs, branching, progress records, character data, storage keys or backup formats changed. Updated the Stories asset cache tokens in `index.html`.
- Static syntax and regression checks, GitHub Pages deployment, and owner verification on the live app (especially iOS Safari) remain required. The experience is not considered tested until the owner checks route choices, hubs, check outcomes, optional discovery and backward navigation in the live app.

## Quick Reference skills and category ordering — 1 January 2027

- Removed the introductory **Using Skills** entry from the Skills category; the list now begins directly with Acrobatics.
- Removed the ability labels from all 18 skill headings (for example, **Arcana — Intelligence** is now **Arcana**). The example-use descriptions remain unchanged.
- Quick Reference categories are now sorted alphabetically at render time: Actions, Bonus Actions, Circle Magic, Conditions, Hazards, Movement, Reactions and Skills. The source data order is left intact; sorting a display copy avoids mutating the data.
- Replaced positional nth-child colour rules with category-specific classes, keeping each category’s established accent colour attached to its title after sorting.
- Refreshed Quick Reference JavaScript and stylesheet cache tokens. No other reference content, campaign data, character records, storage keys or backup formats were changed.
- GitHub Actions **Static regression checks** passed for code revision 043e7d7 (run #610). Live appearance, search behaviour, alphabetical presentation and mobile Safari interaction still require owner verification.

## Quick Reference skills checks — 1 January 2027

- Added a searchable, collapsible **Skills** category to the Quick Reference section, covering all 18 skills in the 2024 *Player’s Handbook*.
- Each skill is labelled with its usual associated ability and includes a short example of when the DM might call for that check. A note explains that the DM can pair a skill with a different ability when the character’s approach makes that appropriate.
- The new category reuses the existing Quick Reference renderer, search filtering, disclosure behaviour and responsive layout. Added a dedicated muted-blue category accent and refreshed the JavaScript and stylesheet cache tokens.
- No character records, campaign data, storage keys, backup formats or other saved user data were changed.
- GitHub Actions **Static regression checks** passed for code revision 25a7470 (run #606). Live appearance, search behaviour and mobile Safari interaction remain for owner verification; do not treat the change as live-tested until confirmed in the app.

## Solo scene discovery and NPC roleplay — 31 December 2026

- Added optional LOOK CLOSER checks to the Solo runner. Story scenes can offer Perception, Investigation, Insight, Nature, History, Arcana and other appropriate approaches without sending the player to a separate mandatory check scene.
- Players choose an authored, deliberately non-spoiling action (for example, watching the ridge, reading someone's manner, searching the water or examining the area), then select the relevant skill and enter the character's bonus. Automatic and manual D20 modes both work, as does the existing Natural 20 rule and concealed-outcome setting.
- Discovery checks are optional and do not move the story forward. Results are saved in the current Solo progress record under the scene ID; each authored observation can be attempted once per scene. Returning to an earlier scene retains the result, while restarting the adventure resets it with the rest of that run. The story's existing check result, history and player progress fields remain unchanged.
- Added 74 authored observation and social-read prompts across 65 Forbidden Vale scenes. These include Insight opportunities during major NPC conversations and Perception checks before certain threats can be identified. A failed observation can simply mean that the character sees nothing clearly.
- Added deliberately inconclusive searches at the shoreline and in the star passage. In these cases even a successful check can fairly report that nothing useful is there. This makes the presence of a check less of a promise that a clue or reward must exist.
- Rewrote the caldera and star-passage options so they no longer announce a hidden tunnel or secret door. The lake search now reveals the passage only after the player investigates it successfully. The Well, fireline, ruined market, Menagerie and other threat scenes have been adjusted so that an enemy's presence or identity can be discovered through observation or by entering the encounter, rather than being named too early.
- Revised the second-tier hub and the grove's first description so the disguised figures are not identified as hags before the player has reason to recognise them. The mirror no longer announces the captives' exact cells before the player studies it or earns the information from the figures.
- Added distinct speech patterns and motives: Catacus is careful and reflective; Ginder is polished and transactional; Javek is blunt while Vara is measured; Kh’krai is bitter and sardonic; Suthket is exacting; the three disguised figures speak in contrasting voices; Eblus is curious and brisk; Serev is raw and angry; Gree is dry and direct; Zumzn is slow and rooted in the garden; Duban is theatrical; and Xabazhut is proud but uncertain beneath the threats.
- Added responsive, mobile-first styling for observation actions, the roll form, results and cancel action. The discovery UI reuses the app's existing dice settings, character bonus entry and persistence model.
- The Forbidden Vale keeps its existing story step IDs and adds two no-clue search scenes. Story-graph validation is being rerun after the full authoring pass. The template seed version is advanced to 3 so the updated default story refreshes without overwriting the separate Solo progress object or unrelated app data.
- Static JavaScript regression passed, and GitHub Pages build and deployment both succeeded for revision d1a80ef. The live iOS Safari presentation and a full playthrough remain for owner testing; the owner must confirm the discovery panel, saved once-per-scene results, optional checks, concealed outcomes, manual dice, NPC dialogue and hidden-information handling in the live app.

## Solo story reset, progress and weather guide — 31 December 2026

- Added a red **RESET STORY** action to the bottom footer of every Solo story scene, including ending scenes. It uses the existing restart confirmation and resets the current run to its opening step. The former ending-only "Play again" action was removed to keep reset placement consistent.
- Removed the visible step/chapter progress marker from the runner header. The player is no longer shown a fraction such as "1 / 8" or chapter-step count while playing.
- Added a **STORY PROGRESS** control inside the Guide. It reveals the percentage of unique story steps visited (using the saved history plus current step) only when requested. It is not displayed by default.
- Removed Time and Light from the Guide. Weather is now a button which rolls from the same condition names used by the Campaign weather composer: Clear, Partly cloudy, Overcast, Showers, Foggy, Rain, Windy, Storm, plus Dust storm, Blizzard, Tornado, Flood, Hurricane, Heat wave, Blinding fog, Wildfire, Earthquake, Hailstorm, Thunder storm and Eruption.
- Weather uses a weighted distribution: standard conditions account for 97% of rolls, with a 3% chance of an extreme condition. Standard weather weights favour Clear / Partly cloudy / Overcast and make Storm uncommon. Each scene's rolled weather is saved in that Solo run under its step ID; players can tap the weather again to reroll. After a roll, the Guide stays open to show the result.
- Removed the plus/minus decoration from the Guide button. The Guide remains an explicit accessible button with its existing `aria-expanded` state.
- Updated Play style summary to a flex row with vertically centred contents, including the global plus/minus disclosure indicator, so the plus is no longer bottom-aligned.
- Added mobile-first styling for the reset action, progress reveal, weather roll button and Guide layout. Existing saved progress fields are retained; the new per-scene weather object is additive and cleared naturally when a story is reset.
- Refreshed Stories asset cache tokens. Static regression and Pages deployment results for this revision are pending. Owner testing is still required, particularly weather reroll persistence, progress display, reset confirmation and mobile Safari layout.

## Solo exit navigation and Guide interaction fix — 31 December 2026

- Centralised Solo runner visibility into `setSoloRunnerVisible(active)`. Entering a story hides the mode tabs and Solo library while showing the runner; exiting clears the active story and restores the library and mode tabs together. The runner render also reasserts the active state, avoiding split visibility flags across render and exit paths.
- Added explicit CSS handling for hidden mode tabs/library/runner and a root `solo-story-active` state, so the two mode tabs are restored when returning to the Solo library even where the tabs' grid display rule would otherwise override the browser's default `hidden` styling.
- Replaced the Guide's native `<details>` disclosure and absolutely positioned pop-out with an accessible button (`aria-expanded` / `aria-controls`) and an in-flow panel. Its delegated click handler explicitly toggles the panel's `hidden` state and plus/minus indicator. This avoids relying on native disclosure behaviour and prevents the Guide content being clipped or hidden by the runner header on mobile Safari.
- Guide panel contents remain the same time, weather, light and rest-status tiles; opening it does not change story progress or step state.
- Refreshed Stories CSS and JavaScript cache tokens. Static regression checks passed and GitHub Pages deployment succeeded for application revision 2f8443f. Live testing on iOS Safari remains required.

## Stories masthead and mobile Solo runner polish — 31 December 2026

- Simplified the shared Stories header to a single **Stories** title. Removed the star icon and descriptive subtitle while preserving the existing typography and spacing. This applies to the Story Library and Solo Adventures entry point.
- Added a stable ID to the Adventure Library / Solo Adventures mode tabs. The tabs are hidden whenever a Solo story is active and restored by the Solo runner's exit action, so players return to the Solo library with the mode switch available. The tabs remain available while browsing either library.
- Simplified the manual-dice critical checkbox to **NAT 20**, with no explanatory paragraph. The checkbox remains connected to the existing Natural 20 handling and the existing manual roll validation.
- Rebalanced the check form into consistent two-column fields. The NAT 20 tile now has the same compact 44px minimum control height as the D20 input instead of expanding to fit explanatory copy. Labels, controls and gaps have explicit sizing; mobile uses equal-width columns and prevents field overflow.
- Added explicit 16px input/select text sizing and touch-friendly 44px control heights for the manual skill check fields to avoid iOS Safari auto-zoom on focus and improve tap targets.
- Tightened the runner header alignment for the back button, chapter/step progress and Guide control. The Guide remains a single compact pop-out.
- CSS changes are scoped to the Stories experience and existing runner selectors. DM reader tools, adventure data, character dice settings, progress and backup formats are unchanged.
- Refreshed the Stories CSS/JavaScript cache tokens. Static regression checks passed and GitHub Pages deployment succeeded for application revision 68c532e. Live visual testing and iOS Safari interactions remain for owner confirmation.

## Solo story presentation — theatre of the mind and scene guide — 31 December 2026

- Changed the Solo Adventures presentation so **theatre of the mind is the default** for exploration, travel, roleplay, investigation, checks and ordinary encounters. Removed the general map/miniature setup prompt from Solo adventure cards and the runner. Per-scene setup notes are no longer printed into every scene.
- A tactical map suggestion can now appear **only inside a combat encounter card** and only where the geometry matters. It is optional for the Redwood wyrmling lair, Candy Cottage hag confrontation, Forbidden Vale guardian terraces, Cobblehook dragon lair and Shivering Death dragon lair; it is recommended for the multi-level Forbidden Vale dragon finale and the Haskasori dragon ritual chamber. Simple adjacent threats, the fountain elemental, Pierre's kitchen guard, the graveyard/temple skirmishes, the axe beak, and non-combat escape/hazard scenes do not prompt a map.
- Removed the permanently visible Short Rest / Long Rest panels. Their location-specific data is retained, but now appears only when the player opens the compact **Guide** pop-out in the runner header.
- The Guide uses icon-and-word tiles for **Time**, **Weather**, **Light**, **Short Rest** and **Long Rest**. It displays authored context when the adventure states it and says **Not set** when the source does not establish a value. Rest states remain Available / Conditional / Unavailable, with the explanation truncated to a short note.
- The Solo library now labels the theatre-of-the-mind approach instead of previewing a map setup. The runner no longer has a global "Table setup" button or "Map and miniature setup" accordion. DM-led Story Reader and its own preparation/setup tools are unchanged.
- Mobile CSS positions the Guide as a compact pop-out attached to the runner header and keeps the pop-out inside the available viewport width. The map prompt is visually distinct and is only rendered from encounter data carrying an explicit `mapGuide` flag.
- Wyrmward Road remains **185 steps / 16 hubs**, with all steps reachable and existing step IDs preserved. Standalone Forbidden Vale remains **43 steps**. Static graph validation confirms no broken targets, no unreferenced steps, no missing rest metadata and no map metadata outside encounter nodes.
- Both seeded Solo templates are now at **seed version 6**. The migration refreshes the built-in template data without changing the separate saved-progress object or reseeding deleted templates.
- Static regression checks passed, and the GitHub Pages deployment succeeded for code revision 002a894. Live interaction and mobile Safari behaviour remain for owner testing.

## Solo story flow, optional exploration and rest guidance — 31 December 2026

- Completed a sourcebook-grounded flow audit of **The Wyrmward Road** (all ten *Dragon Delves* chapters) and the standalone **The Ember Oath of the Forbidden Vale**, using the uploaded *Dragon Delves* chapters and 2024 *Player's Handbook*.
- Expanded Wyrmward Road to **185 story steps across 16 hubs**. All 185 steps are reachable; validation reports no missing targets, duplicate IDs, or steps without rest metadata. All 41 skill-check steps have explicit success and failure destinations. Every one of the 170 step IDs present immediately before this pass was preserved.
- Added repeatable hub loops so the player can talk to people, gather clues, investigate optional areas, prepare, return to the hub and choose when to move on. Hubs include Redwood Watch, Hubbleton, the Deathsbane Tavern, Starglass Waypoint, Najkir Monastery and its investigation, Arborean Springs, Elysian Springs, Respite and Cobblehook Cove, Grahlista's home and safe cabin, the frost-giant caves, the Listening Post and Haskasori.
- Added optional, sourcebook-based content and distinct approaches: Gwenhumara's bark-sample request; Hubbleton's witness and bakery leads; the Deathsbane map and lodging; Starglass library, fountain court, Glyph Card and secured supplies; Najkir's survivors, monks, bodyguards and Ronnom's quarters; the Astral Garden; Pierre's kitchen rescue or abandonment; Brandle's information if the character can use *Speak with Dead*; frost-giant diplomacy or stealth; the Listening Post's individual NPC conversations; and different routes through Haskasori.
- Added Elysian Springs from *The Forbidden Vale* as an optional rest detour in both solo variants. The sourcebook's staff interaction is represented as a DC 14 Charisma (Persuasion) check: success permits a stay as long as needed; failure permits only a Short Rest.
- Expanded the Starglass fountain court and secured-supplies route, the frost-giant diplomacy/stealth options, Pierre's rescued/left-behind outcome, and distinct processional-road/lower-aqueduct routes through Haskasori. Lightning crystal guidance includes the sourcebook's 30-foot Emanation, DC 14 Dexterity save and 14 (4d6) Lightning damage (half on a success).
- Grahlista's dwelling is no longer treated as a guaranteed overnight refuge; the abandoned cabin is the sourcebook-confirmed safe camp. - Added per-location Short Rest and Long Rest availability to every Wyrmward and standalone Forbidden Vale story step. These statuses are now presented on demand in the Guide pop-out, rather than as a permanent panel. Each distinguishes **Available**, **Conditional** and **Unavailable**, with a concise reason. This is guidance only; it does not automatically grant rest benefits.
- The expandable rest rules reflect the 2024 *Player's Handbook*: a Short Rest takes 1 hour; a Long Rest takes at least 8 hours (including at least 6 hours of sleep and no more than 2 hours of light activity); a character needs at least 1 HP to begin; and there is a 16-hour interval before starting another Long Rest. The panel also explains interruption and resuming a Long Rest.
- Sourcebook-confirmed or clearly supported havens are called out: Redwood Watch's guest room, Oriann's offered lodging at the Deathsbane Tavern, Najkir's guest cells, the abandoned cabin near Challidax's lair, the Astral Garden's special rest effect, Elysian Springs (DC 14 Persuasion for an overnight stay; failure still permits a Short Rest), and Respite after the Storm's Eye Weather Vane is restored. Grahlista's home is now conditional because overnight lodging is not promised in the text. Other locations are conditional or unavailable as appropriate. The Astral Garden effect is stated only for a rest spent entirely in that chamber.
- The standalone Forbidden Vale receives the same returnable Arborean Springs hub, optional Astral Garden and Elysian Springs rest check. It now contains **43 steps**, all reachable with rest metadata and no broken targets. Wyrmward Road and standalone Forbidden Vale previously used **seed version 5**; presentation updates advance them to **seed version 6**. The versioned migration refreshes only the default template records; story progress remains in the separate progress store, existing step IDs are preserved, and previously deleted templates are not resurrected.
- Added mobile-first styling for hub options and visited markers. The later theatre-of-the-mind pass moves rest guidance into a compact pop-out and refreshes both story-runner assets.
- Static graph validation and the GitHub static regression workflow have passed. The current GitHub Pages deployment and live iOS Safari interactions still need confirmation. Do not treat the feature as verified until the owner has tested it in the live app, including manual/automatic dice, concealed outcomes, hub backtracking, optional branches, rest guidance and saved-progress migration.

## Sourcebook-based starter adventures — 31 December 2026

- Added a DM-led starter story, **The Serpent Tomb's Test**, as an original quick-run adaptation inspired by the level 1 *Tomb of the Shadow Serpents* appendix adventure in *Arcana Unleashed*. It includes a mobile-sized scene sequence, investigation, puzzle, reduced encounter notes, rewards and a future patron hook. It is not a verbatim transcription.
- Added **The Ember Oath of the Forbidden Vale** as a substantial level 9, one-character solo conversion inspired by *Dragon Delves: The Forbidden Vale*. It follows the chapter's core situation: wildfires, Arborean Springs' competing factions, three magical garden tiers, a missing druid, ingredients for a sleeping mixture and a final decision about the red dragon.
- The *Forbidden Vale* chapter is written for a party of four to six. The *Dragon Delves* introduction separately identifies three other anthology adventures as particularly suited to one-character play and presents the Blessing of the Lone Champion. The new solo conversion states this distinction explicitly and uses a clearly labelled homebrew solo adaptation of the blessing and encounter balance.
- The solo story includes optional level 9 Lone Champion support, one-major-enemy-at-a-time guidance, a non-combat supporting role for Eblus (clues and route guidance, not unsupported dice bonuses), alternative routes after failed checks and a clearly labelled homebrew final-dragon objective. It does not reuse the published group encounter numbers unchanged.
- Added tabletop setup instructions referencing the sourcebook's overland and garden maps, plus real-world topographic/satellite map inspiration, terrain, miniatures, props and grid scale.
- Added independent one-time seed markers for these two new sourcebook-based defaults. Existing saved stories and solo progress are preserved; user deletions are not reseeded.
- Added a collapsible solo-guidance panel showing the solo rules, balance notes, supporting ally and source attribution during play. Existing backup defaults, validation and restore already cover stories, solo adventures and progress, so no backup schema change was needed.
- Source files verified from the current Project uploads: *Arcana Unleashed*, *Dragon Delves: The Forbidden Vale*, the 2024 *Dungeon Master's Guide*, the 2024 *Player's Handbook* and the 2025 *Monster Manual*. Live display and mobile Safari use still require owner verification.

## Stories redesign — Adventure Library and Solo Adventures — 31 December 2026

- Replaced the Stories screen experience with two primary modes: **Adventure Library** for DM-led campaign material and **Solo Adventures** for guided, decision-based play. The legacy Campaign Planner module remains loaded for compatibility; the new experience takes over its existing screen and preserves the existing Stories menu entry point.
- Added two temporary DM-led starter adventures: *The Lanterns of Brackenford* and *The Bell Beneath the Barrow*. Each provides an opening, scene progression, read-aloud text, DM notes, checks, clues, encounter guidance, characters, locations, secrets, rewards and tabletop setup notes.
- Added two temporary solo adventures: *Ashes at the Wayside Shrine* and *The Clockwork Orchard*. Their scenes support decisions, D20 skill checks with success/failure branches, encounter objectives and outcomes, endings, previous-step navigation and local saved progress.
- Included real-table guidance for each adventure: suggested real-world map layouts, encounter-map footprints, terrain, model/miniature counts, props and practical grid scale. The details are optional guidance, not required equipment.
- Existing planner storage keys remain unchanged. Existing chapters, events, imported private sourcebooks, Locations, Denizens and saved encounter links remain available in the DM area's supporting panels. Legacy chapter and event fields are retained; seed content is added only once and is not reseeded over user edits/deletions.
- Extended backup defaults, validation and restore messaging to include Adventure Library stories, Solo Adventure definitions and player progress. Older backups that contain only legacy chapters/events remain valid. The existing sourcebook library remains separately backed up.
- Story records use a versioned structured shape (formatVersion: 1) so a later AI-assisted story-template export/import can be added without reworking the saved campaign format. This first pass imports ordinary .txt and .md stories with a review step; AI prompt-template export and structured template import are future work.
- Updated CSS/script cache tokens and added stories-experience.js plus stories-redesign.css. Shops and Denizens navigation now use their public screen-opening functions, matching the repository's navigation regression contract. Static JavaScript syntax checks, fake-DOM initialisation, seed/branch-target checks, legacy-data migration checks and old/new backup validation passed locally.
- The supplied story attachment was not available as readable story content in this turn (the text upload contained only a file reference); the four starter adventures are original temporary examples, not claimed adaptations of that attachment.
- Live rendering, real campaign backup/restore and mobile Safari behaviour still require owner verification. Do not consider the change tested until it has been exercised in the live app.

## Quest Board parchment finish — 25 December 2026

- Removed the timber image and wood-grain styling from the Campaign Quest Board, its heading plaque and Add quest control.
- Replaced the board with a warm parchment-paper colour and a very subtle paper grain. Updated heading and button colours for readable contrast while retaining the existing layout, quest cards and interactions.
- Presentation-only change: quest records, statuses, campaign data and browser storage are unchanged. Updated stylesheet cache token.
- Static stylesheet and cache-token checks passed; live rendering and mobile Safari verification remain for owner testing.

## Monster source moved into Challenge rating card — 25 December 2026

- Removed the monster source label from the title hero and placed it as a small footer at the bottom of the Challenge rating metric card, beneath the CR value.
- The source footer uses the existing muted source typography and the Challenge card's existing visual treatment. Its top margin is automatic so it remains bottom-aligned within the metric card; the monster title now has the full header width.
- Kept each monster's existing source value and the Monster Manual (2024) fallback. No monster records, encounter state, browser storage keys or saved user data changed.
- Updated encounters/style cache tokens. Static JavaScript syntax and rendered-markup checks passed; live layout and mobile Safari verification remain for owner testing.

## Scroll of Titan Summoning table layout — 25 December 2026

- Corrected the magic-item description table layout: explicitly render the table as a table, use a fixed two-column layout with a reserved width for the d100 range, and allow long titan names/notes to wrap within the second column. The table remains horizontally scrollable as a fallback on narrow screens.
- This is a presentation-only change to item descriptions; no item records, source attribution, browser storage keys, favourites or saved user data are changed.
- Updated the stylesheet and item-script cache tokens. Static checks and live-app/mobile Safari verification remain outstanding until owner testing.

## Source footnote layout refinement — 25 December 2026

- Removed the redundant "Source:" prefix from monster, spell, magic-item and equipment source labels.
- Moved the monster source onto the top line of the title panel, aligned to the right opposite the creature type. Reduced title-panel vertical padding to make the header more compact.
- Kept spell and item source names at the bottom of their expanded details.
- No source metadata, browser storage keys, saved campaign data, encounter state, spell favourites/collections or item favourites were changed. Updated asset cache tokens.
- Live layout and mobile Safari rendering remain unverified until owner testing.

## Source footnotes for monsters, spells and items — 25 December 2026

- Added small source footnotes to monster title panels (bottom-right), expanded spell details (at the bottom), and expanded magic-item details (at the bottom). Equipment already displayed its source at the end of its expanded details and retains that behaviour.
- Monster source labels use each record's `source` field; entries without one display `Monster Manual (2024)`. The 19 Arcana Unleashed monsters retain their explicit attribution.
- Added source metadata to all 424 spell records: the 33 previously imported Arcana Unleashed spells are explicitly tagged `Arcana Unleashed`; the existing 391-spell base collection is tagged `Player's Handbook (2024)`.
- No browser storage keys, saved campaign data, encounter state, spell favourites/collections or item favourites were changed. Updated asset cache tokens.
- JavaScript syntax checks passed for `encounters.js`, `spells.js`, `magic-items.js` and `spells-data.js`; source-template and 424-record attribution checks passed. Live rendering, expansion layout and mobile Safari remain unverified until owner testing.

## Arcana Unleashed monsters added — 25 December 2026

- Imported all 19 creature stat blocks from the user's Arcana Unleashed source library into the existing embedded `monster-data` JSON in `index.html`: eight specialised archmages, Baelnorn, Darkenbeast, three Groundlings, three Living Spells, Spellguard, Taisus and Venger.
- Preserved each creature's challenge rating, AC, hit points, speed, initiative, ability scores, saving throws, skills, resistances/immunities, senses, languages, proficiency bonus, traits, actions, bonus actions, reactions, legendary actions and regional effects where present. Included available habitat, treasure and lore introductions, and tagged each record with source attribution `Arcana Unleashed`.
- Appended records without modifying existing monsters or encounter/campaign storage. Monster repository count increases from 503 to 522. No changes to spells or magic items.
- Validated all 19 records for unique names, required stat fields, six ability scores and an Actions section; checked that following-section headings were not accidentally captured. Live-app rendering, search/filtering, encounter loading and mobile Safari remain unverified until owner testing.

## Stories private sourcebook library — 23 December 2026

- Added a Sources tab to Stories. DMs can import their own Markdown (.md) or plain-text (.txt) sourcebook files directly in the browser, with each imported book kept as a separate library record.
- The browser lists sourcebooks independently and parses their top-level Markdown headings as adventure/chapter choices, with second-level headings presented as selectable sections. A DM can copy a complete selected adventure/chapter or an individual section into the active campaign's Story chapters.
- Imported campaign content is a separate, campaign-scoped copy with sourcebook/adventure/section provenance. Editing or deleting a campaign copy does not change the sourcebook; removing a sourcebook does not delete copies already imported into campaigns.
- Sourcebook content is stored in the browser under `dm-companion-story-sourcebooks-v1`; no sourcebook text or extracted book content has been added to the public repository. Included the private source library in backup export, validation, restore and Clear All handling.
- Updated sourcebook UI styling and JavaScript/backup cache tokens. JavaScript syntax checks passed for `campaign-planner.js` and `backup.js`. Live sourcebook import, heading parsing, campaign-copy isolation, backup/restore and mobile Safari behaviour remain to be verified by the app owner.
- Current scope imports whole adventures or selected Markdown sections as Story chapters. It does not yet automatically turn book content into native Location, Denizen or prepared Encounter records; that is the next structured-element import phase and should use a review step before creating campaign records.

## Adventurers home-menu position — 23 December 2026

- Moved the Adventurers card to immediately after Spells on the main menu, retaining its existing card content, badge, navigation and character-management behaviour.
- The Stories card remains immediately after Journal. No saved data, storage keys or feature behaviour changed.
- Updated the application script cache token. Static JavaScript syntax checks and owner verification in the live app, including mobile Safari, remain required; do not consider the ordering change tested until confirmed by the app owner.

## Reference label and square floating Home control — 23 December 2026

- Renamed the Quick reference home-menu card to “Reference”; its existing destination, content and navigation are unchanged.
- Changed the persistent floating Home control from a circular shape to a softly rounded square on workspace screens. Preserved its dimensions, placement, icon, colour treatment, hover/active/focus states and safe-area positioning, with a matching corner radius on narrow screens.
- Updated stylesheet and application asset cache tokens. No saved data, storage keys or feature behaviour changed.
- Static source checks and owner verification in the live app, including mobile Safari touch targets and safe-area spacing, remain required. Do not consider the visual change tested until confirmed by the app owner.

## Home menu naming and Stories placement — 23 December 2026

- Renamed the main-menu entries: Combat encounters to Monsters, Campaign journal to Journal, Campaign Planner to Stories, and Roll engine to Fate. The Stories workspace heading and accessible tab label now use the new name as well.
- Moved the Stories card to immediately follow Journal on the home menu. It retains the former Locations card's artwork, styling and navigation; the underlying screen IDs, routes, storage keys, saved records and feature behaviour are unchanged.
- Updated JavaScript and Stories asset cache tokens. No saved user data or storage formats changed.
- Static JavaScript checks and owner verification in the live app, including menu order and mobile Safari, remain required. Do not consider the change tested until confirmed by the app owner.

## Campaign Planner unifies Locations and Denizens — 23 December 2026

- Replaced the separate Locations and Denizens home-menu entry points with one Campaign Planner card. The card retains the existing Locations icon/artwork and opens a five-tab workspace: Story, Locations, Denizens, Encounters and Events.
- Reused the existing Locations and Denizens screens inside the new tabs rather than rewriting their feature modules or moving their saved records. Existing location and denizen storage keys, records, generators, reference discovery, profile editing, campaign visibility and relationship links are retained. The Denizens tab refreshes its library and campaign/location selectors when entered. Legacy navigation to either screen is routed into the relevant Campaign Planner tab.
- Added campaign-scoped Story chapters with create, edit and delete actions. Added a reviewed story-import flow for plain-text (.txt) and Markdown (.md) files; imported text is previewed and editable and is only saved after explicit approval. PDF and DOCX extraction are not yet included.
- Added campaign-scoped Story events with chapter assignment, delete and copy-to-clipboard actions. Journal transfer is deliberately manual: copying an event provides its title and details for the DM to add to a Campaign Journal entry.
- Reused the existing Combat Encounters saved-encounter library as the prepared encounter repository. Campaign Planner lists those saved templates and can load a copy into the live Combat Encounters workspace without changing the saved template.
- Added a new planner storage key, `dm-companion-campaign-planner-v1`, for chapters and story events. Included it in backup export, restore validation/restoration and clear-app-data handling. Older backups without planner data remain restorable and receive an empty planner library. Existing Location, Denizen, Combat Encounter and Campaign Journal storage keys and record formats are not migrated or rewritten.
- Updated script/style cache tokens and added mobile-friendly horizontally scrollable planner tabs. Static JavaScript syntax checks passed for the modified application modules; owner verification in the live app remains outstanding, especially navigation between all five tabs, saved Location/Denizen workflows, story import review, encounter copy loading, campaign switching and mobile Safari.
- Next roadmap: (1) owner verification and bug fixes; (2) richer chapter-to-asset linking and story navigation; (3) structured extraction of locations, denizens, encounters and events from imported story text, with a review/approval step; (4) PDF/DOCX import with extraction and review. Journal transfer remains manual, as selected. Do not treat the feature as tested until the app owner confirms it in the live app.

## Combat encounters home badge shows repository monster total — 23 December 2026

- Corrected the Combat Encounters home-menu badge to show the total number of monster records available in the encounter repository (`monsters.length`), not the number of monsters currently added to the active encounter. Duplicate repository records, if present, remain counted as separate available entries.
- The value is independent of encounter tabs, saved encounters and current encounter state. It is refreshed after the encounter repository is initialised. No saved encounter records, storage keys, data formats or user data are changed.
- Updated app and encounters script cache tokens. Static syntax/regression checks and owner verification in the live app, especially mobile Safari, remain required. This change is not considered tested until confirmed by the app owner.

## Campaign selector full-width adjustment — 21 December 2026

- Changed the campaign heading and selector host to full-width block layout, removing flex sizing constraints that could leave the dropdown narrower than the available page content.
- Forced the native campaign select to 100% width with border-box sizing and no maximum-width restriction, including on mobile.
- No campaign switching, creation, persistence or saved data behaviour changed. Updated stylesheet cache token.
- Awaiting automated regression workflow and owner visual confirmation in the live app.

## Campaign selector cleanup — 21 December 2026

- Removed the redundant “CURRENT CAMPAIGN” label and separate “CURRENT” indicator; the selected campaign name in the selector now identifies the active campaign without repeated wording.
- Removed the standalone plus button from the campaign header. “＋ Create new campaign…” is now the final option in the native campaign dropdown.
- Selecting the create option invokes the existing createCampaign flow; the selector is re-rendered afterward so cancelling the prompt returns it to the currently active campaign. Existing campaign switching, campaign creation, data structures and persistence are preserved.
- Removed the detached button click listener and updated asset cache tokens. CSS hides any redundant selector labels and keeps the selector sized for mobile Safari.
- Automated regression checks and owner verification in the live app are still required. In particular, verify choosing an existing campaign, creating a campaign, and cancelling campaign creation on iOS Safari.

## Campaign journal header visual refresh — 21 December 2026

- Replaced the horizontally competing campaign banner tabs with a compact, labelled campaign selector. Switching campaigns remains available through a native select control, and the create-campaign action remains alongside it.
- Standardised the top-level hierarchy: compact dark-navy selector with antique-gold accent, reduced Quest Board noticeboard height, a muted gold New session primary action, and a quieter navy Edit secondary action.
- Tightened the vertical spacing between the campaign selector, Quest Board and session controls, with dedicated narrow-screen sizing for mobile Safari. The existing parchment session timeline and campaign content remain unchanged.
- Preserved campaign IDs, active-campaign state, campaign visibility selectors, quest/session records, storage keys and all existing action handlers. No saved user data migration or rewrite was introduced.
- Updated Campaign JavaScript, shared stylesheet and asset cache tokens. Static JavaScript syntax and regression checks plus owner visual verification in the live app, especially campaign switching and mobile Safari, remain required. Do not treat the change as tested until confirmed by the owner.

## Campaign journal popup consistency — 21 December 2026

- Standardised the four route-style journal entry types (locations, encounters, rests and time passage) to open the same editable parchment popup used by the other journal entries. Each popup now has editable Title and Details fields plus a Delete entry button.
- Removed the standalone × controls from the journal route rows. Entries are deleted only from within their popup, keeping the paper trail visually clean and the deletion action in one consistent place.
- Preserved linked-location navigation and its reference information, the existing event IDs and payload fields, campaign storage key, clock advancement/rest calculations, quest linkage and saved campaign data. No migration or record rewrite was introduced.
- Updated Campaign JavaScript and shared popup styling, then refreshed both asset cache tokens. Static regression checks and owner verification in the live app, especially all four entry types and mobile Safari, remain required; do not treat the change as tested until confirmed by the owner.

## Workspace build footer removed and bottom spacing compacted — 20 December 2026

- Hid the global bottom-centred build identifier on workspace screens. The home-screen build/version label beside “A D&D 5.5e toolkit” remains the only visible build identifier.
- Reduced the shared body bottom reservation from 76px to 66px (plus the iOS safe-area inset), matching the 50px fixed Home control and its 16px bottom offset. This removes the extra 10px of unused scroll space while retaining clearance for the floating Home button.
- No section content, feature behaviour, navigation, saved records, storage keys or user data changed. Updated the stylesheet cache token. Static regression checks and owner verification in the live app, especially iOS Safari scrolling and the final controls in each section, remain required; do not treat the layout as tested until confirmed by the owner.

## Campaign journal winding dotted route — 20 December 2026

- Added a decorative SVG trail behind the journal entries, connecting the centre of each entry icon in chronological display order with a gently alternating curved path.
- The route uses small sepia dots with rounded ends and is non-interactive, so it does not interfere with entry taps, expansion, deletion or editing. It connects the existing journal event types (notes, time passage, rests, encounters and locations) without changing their saved records.
- The route is recalculated after Campaign renders, when an entry is expanded/collapsed, and when the viewport changes orientation or size. It uses live element positions so it follows the existing responsive icon column and changing entry heights.
- Updated Campaign JavaScript, CSS and cache tokens. No storage keys, event data, IDs or user data changed. Static regression checks and owner visual verification in the live app, especially iOS Safari and mixed entry types, remain required; the feature is not considered tested until confirmed by the owner.

## Campaign active banner tab widened — 20 December 2026

- Increased the active campaign banner tab's minimum width by approximately 30%: from 148px to 193px on wider layouts, and from 126px to 164px on narrow/mobile layouts.
- Inactive campaign tabs, horizontal swipe/scroll behaviour, paging controls, add-campaign action and campaign data remain unchanged.
- CSS-only change with stylesheet cache-token refresh. No JavaScript, campaign records, storage keys or saved user data changed. Static regression checks and owner verification in the live app, especially mobile Safari and long campaign names, remain required.

## Adventurer tab area compacted — 20 December 2026

- Removed the empty toolbar header row above the swipeable character tabs. The row previously contained only the legacy per-section Home control, which is hidden in favour of the persistent floating Home button.
- Removed the inherited top margin above the Adventurer toolbar so the character tabs begin higher on the screen.
- CSS-only layout adjustment plus stylesheet cache-token refresh. No Players JavaScript, character records, campaign assignments, storage keys or saved user data changed. Static regression checks and owner verification in the live app, including iOS Safari, remain required; do not treat this as tested until confirmed by the owner.

## Adventurer character tabs switched to swipe navigation — 20 December 2026

- Removed the separate previous/next player arrow controls from the Adventurer toolbar.
- Moved the Add player (+) control into the horizontal character-tab strip, after the final character tab. The button now scrolls with the tabs, so the whole row can be swiped horizontally on touch devices and the add action remains at the far end.
- Preserved character selection, close/delete confirmation, active-tab visibility, campaign filtering and existing player records. No storage keys or character data formats changed.
- Updated Players script and stylesheet cache tokens. Static regression checks and owner verification in the live app, particularly iOS Safari swipe behaviour and adding a player at the end of the strip, remain required; this change is not considered tested until confirmed by the owner.

## Home build label alignment restored — 20 December 2026

- Restored the home-screen build identifier beside “A D&D 5.5e toolkit”, with the tagline left-aligned and build number right-aligned on the same horizontal row.
- Removed the navigation startup code that deleted the home-footer build label. The global build footer remains available on other app screens and is hidden on the home screen to prevent a duplicate.
- Refreshed stylesheet and navigation cache tokens. No feature behaviour, saved records, storage keys or user data changed. Static regression checks and owner verification in the live app, including mobile Safari, remain required.

## Combat encounter toolbar and spacing refinement — 20 December 2026

- Removed the inherited 140px maximum width from the CR summary control so it fills the available toolbar space up to the fixed monster paging/add controls.
- Reduced the vertical gap between the toolbar, monster tabs and creature title panel by tightening workspace row spacing, tab-strip padding and the monster panel top margin.
- CSS-only changes. No JavaScript, encounter/monster data, saved records or storage keys changed. Stylesheet cache token refreshed. Static regression checks and owner verification in the live app, especially iOS Safari, remain outstanding; do not treat the layout as verified until tested by the owner.

## Campaign tab width and encounter CR control sizing — 20 December 2026

- Expanded the Campaign journal's campaign-tab horizontal scroll area to occupy the full available workspace width.
- Allowed the Combat Encounters challenge-rating calculator button to take the available space before the monster navigation controls and stretch to the same row height as those buttons.
- CSS-only layout changes; no JavaScript, campaign data, encounter data, storage keys or saved user records changed. Refreshed the stylesheet cache token. Static checks and owner verification in the live app, including mobile Safari, remain required; this change is not considered tested until confirmed by the app owner.

## Floating Home layout refinements — 20 December 2026

- Hid the floating Home button while the main dashboard is active, where it is redundant, and removed the legacy top-left Home control from Combat Encounters. The persistent floating control remains available throughout other workspaces.
- Expanded the Items and Spells search grid columns to use all available space up to the Filter button. Their search inputs retain a zero minimum width to prevent overflow on narrow mobile screens.
- Removed the now-empty Locations topbar wrapper so the Locations tabs begin at the top of the section without a blank header gap.
- Refreshed the stylesheet cache token. No JavaScript, navigation dispatch, saved records, storage keys or user data changed. Static regression checks and owner verification in the live app, including mobile Safari, remain required; this change is not considered tested until confirmed by the app owner.

## Floating global Home button — 20 December 2026

- Added one persistent circular Home control fixed to the bottom-right of the viewport, using the existing delegated `data-back-home` navigation handler. It returns to the main menu from every section without adding new navigation logic.
- Hid the former per-section header Home buttons so the control has one consistent location. Styled the new control to match the dark navy and antique-gold palette, with hover, pressed and keyboard-focus states.
- Added bottom safe-area-aware spacing for iPhone/iPad layouts so page content can scroll clear of the floating control; positioned the control above the iOS safe area. No application data, storage keys, record formats or feature behaviour changed.
- Refreshed stylesheet and navigation script cache tokens. Static regression checks and owner verification in the live app, including mobile Safari, remain required; this change is not considered tested until confirmed by the app owner.

## Single build indicator — 20 December 2026

- Removed the duplicate build label from the centred home-screen footer. The global bottom-right build indicator remains as the single build number across the app.
- The home-footer label is removed at application startup; no navigation, application data, storage keys or user records are changed. Refreshed the navigation script cache token.
- Static regression checks and owner verification in the live app, including mobile Safari, remain required; this change is not considered tested until confirmed by the app owner.

## My denizens delete control — 20 December 2026

- Added a clearly visible Delete button to each saved card in My denizens. The control is separate from the card's Open action and remains touch-friendly on mobile.
- Deletion asks for confirmation before removing the selected saved Denizen. It removes only that Denizen record and cleans up relationship references to its ID in other saved Denizens; unrelated records and campaign data remain unchanged.
- Refactored the card's open control into its own button to avoid nesting interactive buttons and preserve keyboard accessibility. Updated the Denizens script and stylesheet cache tokens.
- Static JavaScript syntax and regression checks plus owner verification in the live app, including mobile Safari, remain required. This change is not considered tested until confirmed by the app owner.

## Equipment favourite star colour correction — 12 December 2026

- Corrected the equipment favourite-star colour targeting. The star button is a sibling of the equipment details element, so selectors nested under the details element did not reach it.
- Added an equipment marker class to the equipment card shell and scoped the neutral silver star styling to that shell. Both unselected and selected equipment stars now follow the grey/silver equipment palette; magical-item stars retain the purple palette.
- No item data, favourite state, storage keys, search, filters or interactions changed. Refreshed the Items script and stylesheet cache tokens. Static regression checks and owner verification in the live app, including mobile Safari, remain required; this change is not considered tested until confirmed in the live app.

## Item attunement tag simplification — 12 December 2026

- Removed the “No attunement” tag from magical-item cards. Items that require attunement now show the concise label “Attunement” instead of “Requires attunement”.
- Items with no attunement requirement display no attunement tag. Rarity and item-type tags, search matching, item data, favourites, saved preferences and storage formats remain unchanged.
- Updated the Items script cache token. Static regression checks and owner verification in the live app, including mobile Safari, remain required; this change is not considered tested until confirmed in the live app.

## Adventurer coin fields on one row — 12 December 2026

- Kept CP, SP, GP and PP in a single four-column row at all viewport widths, including mobile. Tightened the inter-field gap and input padding/font sizing so the four fields fit within narrow screens while remaining touch-friendly.
- Preserved the copper, silver, gold and platinum denomination colours. No JavaScript, character data, storage keys or record formats changed.
- Refreshed the stylesheet cache token. Static regression checks and owner verification in the live app, including narrow mobile Safari, remain required; this change is not considered tested until confirmed in the live app.

## Adventurer coins-only panel — 12 December 2026

- Renamed the Adventurer wealth panel to “Coins” and reduced its visible fields to CP, SP, GP and PP. Electrum (EP) and carried weight are no longer displayed.
- Applied copper, silver, gold and platinum text colours to the respective denomination labels and entered values, with a four-column desktop layout and two-column mobile layout.
- Preserved existing `ep` and `weight` properties and their data bindings in the character model; hiding those controls does not erase or rewrite saved character data. No storage keys or record formats changed.
- Updated stylesheet and player-script cache tokens. Static syntax/regression checks and owner verification in the live app, including mobile Safari, remain required; this change is not considered tested until confirmed in the live app.

## Adventurer short and long rest controls — 12 December 2026

- Added Short Rest and Long Rest buttons beneath the existing combat overview controls, using the Adventurer section's established button styling.
- Short Rest follows the 2024 Player's Handbook: requires at least 1 HP, opens an interactive one-Hit-Die-at-a-time healing panel, rolls the character's Hit Die and adds the Constitution modifier (minimum 1 HP regained per die), caps healing at maximum HP, and lets the player choose whether to spend another die after each roll. A Short Rest refreshes Pact Magic slots for Warlocks.
- Added persistent spent-Hit-Dice tracking against the character sheet's Hit Dice pool (for example, 5d10); when no valid pool is entered, character level supplies the fallback total. The pool's dice count and die size are read from that existing field, so short rests use the character's configured Hit Die. Long Rest restores all lost HP, all spent Hit Dice and tracked spell slots, and clears temporary HP. Existing character records are normalised with zero spent Hit Dice; no existing saved fields, IDs or storage keys are removed.
- Added responsive, touch-friendly rest controls and refreshed player script and stylesheet cache tokens. Static JavaScript syntax and project regression checks plus live desktop/mobile Safari verification remain required; this change is not considered tested until confirmed in the live app.

## Live monster condition header refresh — 12 December 2026

- Fixed the condition-toggle click path: after updating the active encounter instance and refreshing its tab badge, the monster stat block is now rerendered so the active condition names appear immediately in the hero header.
- Removed the “Conditions:” generated CSS prefix; the header displays only the selected condition names, separated by centred dots, and remains hidden when none are active.
- Existing condition state, encounter tabs, saved encounter data, storage keys and user data are preserved. Updated the encounters script and stylesheet cache tokens. Static JavaScript syntax and regression checks plus live desktop/mobile Safari verification remain required; this change is not considered tested until confirmed in the live app.

## Corrected condition summary placement — 12 December 2026

- Corrected the previous implementation after clarification: active condition names now appear in small text beneath the monster name inside the monster stat-block hero/header banner, not on the encounter tab.
- Multiple active conditions are separated by a centred dot and the line is hidden when no conditions are active. It updates whenever a condition is toggled and follows the active monster instance.
- Reverted the unintended condition-name addition to encounter tabs; the existing numeric condition badge remains unchanged. Existing saved encounter data, condition state, IDs and storage keys are preserved.
- Added scoped responsive header styling and refreshed the stylesheet cache token. JavaScript syntax and static regression checks are required; live desktop and mobile Safari verification remains with the owner.

## Encounter tab condition names — 12 December 2026

- Kept the existing numeric active-condition badge and added the actual condition names in a compact second line beneath each monster name in the combat encounter tabs. Multiple conditions are separated by a centred dot; the line is omitted when no conditions are active.
- The condition summary updates immediately when conditions are toggled and is also available in the tab's accessible label and title. Existing condition state, saved encounter format, IDs, storage keys and user data are unchanged.
- Added responsive, narrowly scoped styling for desktop and mobile widths and refreshed the stylesheet cache token. Static JavaScript syntax and project regression checks are required; live desktop and mobile Safari verification remains with the owner. This change is not considered tested until confirmed in the live app.

## Denizen character template removal — 12 December 2026

- Removed the non-functional character-template selector and Apply template button from the Denizen creator, along with their unused template data and click handler.
- Kept Quick generate, Guided creation and Start from scratch unchanged. Existing saved Denizens, creator fields, storage keys and record formats are preserved.
- Updated the Denizens script cache token. Static regression checks and owner verification in the live app, including mobile Safari, remain required; this change is not considered tested until confirmed by the app owner.

## Denizen creator reset, library refresh and monogram removal — 12 December 2026

- Removed the initial-letter circles from saved Denizen library cards and from the Denizen dossier overview. Denizen names and all other card/profile details remain unchanged.
- After saving a Denizen from the creator, the form now resets, the saved record is refreshed in the library, and the creator returns to its three starting options with the detail panel hidden. Choosing Quick generate, Guided creation or Start from scratch opens the form again.
- Saving edits in a Denizen dossier now refreshes the My denizens overview immediately, so changed names and other overview fields appear without leaving the section or returning to the main menu.
- Preserved existing Denizen records, IDs, relationships, campaign links, storage keys and data formats. Updated the Denizens script and stylesheet cache tokens. Static regression checks and owner verification in the live app, including mobile Safari, remain required; this change is not considered tested until confirmed by the app owner.

## Adventurer faction reputation feature removed — 12 December 2026

- Removed the Faction reputation panel from the Adventurer Edit section, including its faction selector, add action and per-faction score controls.
- Removed the associated rendering logic, event handling and scoped CSS. No other Adventurer sections or character-sheet behaviours were changed.
- Existing character records are preserved. Any previously stored `reputation` property is left untouched in the saved record but is no longer read, displayed or modified by the Adventurer interface; new characters no longer initialise that property.
- Updated the Players script cache token. Static regression checks and owner verification in the live app, including mobile Safari, remain required; this change is not considered tested until confirmed by the app owner.

## Denizen species dropdown — 12 December 2026

- Replaced the free-text Species field in Denizen creation with a dropdown populated from the species list already used by the Denizen generator: Human, Elf, Dwarf, Halfling, Dragonborn, Gnome, Tiefling, Orc, Goblin, Tabaxi, Goliath, Aasimar, Firbolg, Triton, Genasi and Kenku.
- The same dropdown is used when editing an existing Denizen. Existing reference entries marked “Not specified” and any previously saved species outside the standard list remain visible and preserved as selectable values; no existing records are rewritten.
- The generator now uses the shared species list. No storage keys or record formats changed. Updated the Denizens script cache token. Static regression checks and owner verification in the live app, including mobile Safari, remain required; this change is not considered tested until confirmed by the owner.

## Campaign Adventurer name synchronisation — 12 December 2026

- Campaign journal entries linked to an Adventurer now resolve the latest name from the Adventurer library using the saved character ID whenever the Campaign screen renders.
- Renaming an Adventurer therefore updates their title in every linked session entry across the campaign, including historical entries, while preserving each entry's notes, details, timestamps, IDs and links.
- Added a read-only character-name lookup to the existing Players API. No storage keys, record formats or saved user data changed.
- Updated Players and Campaign script cache tokens. Static regression checks and owner verification in the live app, including mobile Safari, remain required; this change is not considered tested until confirmed by the app owner.

## Campaign Quest Board title editing — 12 December 2026

- Replaced the rounded quest-status badge in each collapsed Quest Board notice with a compact Edit button.
- The Edit action opens that quest's notice and reveals an inline title editor with Save and Cancel. Blank titles are rejected; saving updates the quest record and the corresponding original session journal entry title.
- Kept the existing status selector inside the expanded quest notice, alongside its details and remove action. Existing quest IDs, status values, details, source links, campaign storage keys and other saved data remain unchanged.
- Added responsive, parchment-themed styling and refreshed the Campaign script cache token. Static regression checks and owner verification in the live app, including mobile Safari, remain required; the change is not considered tested until confirmed by the owner.

## Campaign quick custom location types — 12 December 2026

- Added a Location type selector to the Campaign session “Location visited” composer when the user enters a quick custom location title. Options use the existing location taxonomy: Point of interest, Building, Landmark, Settlement, City, Area / district, Region, Realm, Shop, Tavern, Inn, Temple and Setting.
- Selecting a saved location continues to use its stored type and hides the custom type selector; clearing the saved-location selection reveals the selector again.
- Stored the selected type on the session event itself, without creating a Locations library record or changing existing saved locations, campaigns, sessions, event IDs or storage keys. The journal now uses the event type for its expanded type label and matching location illustration.
- Updated the Campaign script cache token. Static checks and live desktop/mobile Safari verification remain required; this change is not considered tested until confirmed in the live app.

## Items expansion now matches Spells — 12 December 2026

- Changed item-card expansion to use the same explicit state-driven interaction as the Spells catalogue. Selecting an item now updates the expanded item ID and rerenders its outer shell with the `expanded` class, allowing the existing full-row grid styling to take effect instead of relying on native `details` expansion alone.
- Kept single-card expansion, random-item auto-expansion, favourites, filters, item descriptions, storage keys and saved item preferences intact. No item records or user data changed.
- Refreshed the Items JavaScript cache token. Static source checks completed; live desktop and mobile Safari verification remains with the owner. This change is not considered tested until confirmed in the live app.

## Legacy iPad home-screen icon support — 12 December 2026

- Added dedicated PNG Apple touch icons at 180×180, 152×152 and 76×76, matching the existing dark navy, antique-gold and “DM 5.5e” identity. These sizes cover modern iPad/iPhone and older non-Retina iPad home-screen icon selection.
- Replaced the Apple touch icon's SVG reference with explicit PNG links. Kept the existing SVG favicon and SVG web-app manifest icon for browsers/platforms that support them; added the PNG variants to the manifest as well.
- No application JavaScript, screen behaviour, storage keys, saved records or user data changed. This is an icon metadata/asset change. Existing home-screen shortcuts may need to be removed and re-added after deployment to refresh the saved icon; owner verification on the target iPad is required.

## Expanded item cards use full catalogue width — 12 December 2026

- Corrected the Items catalogue grid so an expanded equipment or magical-item card explicitly spans the full row, matching the expanded Spell card layout on desktop and mobile.
- Scoped the width rule to expanded item shells and their details panel. Collapsed items retain the existing two-column desktop grid and single-column mobile layout; favourites, expansion behaviour, filters, saved preferences and item data are unchanged.
- CSS-only presentation change; refreshed the stylesheet cache token in index.html. Static regression checks and live desktop/mobile Safari verification remain required. This change is not considered tested until confirmed by the owner in the live app.

## Character faction reputation controls — 12 December 2026

- Added the eight factions listed in *Forgotten Realms: Heroes of Faerûn* to a faction selector in the character Edit section. Factions can be added to an individual character's reputation tracker.
- Added compact, touch-friendly plus/minus controls for each tracked faction. Values are clamped between −5 and +5, and the relevant button disables at either limit.
- Reputation values are stored with the character record and normalised when loading existing character data. Existing characters and other saved fields are preserved.
- Added scoped responsive styling and refreshed the player-script and stylesheet cache tokens. Static syntax and GitHub Actions checks should be run after commit; live mobile Safari verification remains with the app owner.

## Quick Reference single-column full-width layout — 12 December 2026

- Changed the Quick Reference rule-group grid from two columns to one column at all viewport widths, so each expandable section spans the available content width on larger screens as well as mobile.
- Removed the wide-screen centred 1080px-style horizontal inset from this screen and retained consistent 14px side gutters, allowing the panels to use the full available width.
- Scoped changes to `#quickReferenceScreen`; no rule content, search behaviour, expand/collapse interactions, other screens or saved data changed.
- Refreshed the stylesheet cache token. Static CSS/markup and GitHub Actions checks should be checked after commit. Live desktop and mobile Safari verification remain with the owner; this change is not considered tested until confirmed in the live app.

## Roll Engine antique-gold panel unification — 12 December 2026

- Applied the Wild Magic Surge panel's dark parchment, warm antique-gold border, gold heading and chevron treatment consistently to every collapsible Roll Engine panel: Dice values, Encounter loot, Random loot, Random encounters, Rumours and secrets, Traps and dungeon features, and Puzzles and complications. Wild Magic Surge retains its existing appearance.
- Removed the small descriptive subheadings from all Roll Engine panel summaries and removed the two redundant introductory helper paragraphs above the encounter-loot and random-loot controls. Functional controls, labels, result areas, dice behaviour, generators and accessibility labels remain unchanged.
- Added narrowly scoped Roll Engine CSS overrides and refreshed the stylesheet cache token. No JavaScript, storage keys, generated content, saved records or user data changed.
- Static markup/CSS checks and GitHub Actions should be checked after commit. Live desktop/mobile Safari appearance and interaction verification remain with the owner; this change is not considered tested until confirmed in the live app.

## Coin of Life & Death magical item — 12 December 2026

- Added the gifted *Coin of Life & Death* to `magic-items-data.js`, so it appears in the existing magical-item library, search, filters, favourites and random selection without changing the item renderer or saved-item preferences.
- Recorded it as a Legendary Wondrous Item. Attunement is recommended because it is a powerful, repeatable magical effect, although the supplied print does not specify attunement; this is a balancing recommendation rather than a printed rule.
- Condensed the lore and mechanics for the app's item-detail layout while retaining both coin faces, the Life healing and Charisma bonus, the Death necrotic resistance/advantage/extra damage, the 1d4-day recharge and the optional Death Saving Throw rule.
- Source credited to Gametee (2024), art and content by AJ Hateley. Refreshed the item-data, item-script and stylesheet cache tokens. No existing item records, favourites, storage keys or user data were changed.
- Static syntax/data checks and GitHub Actions should be checked after commit. Live app and mobile Safari verification remain with the owner; this addition is not considered tested until confirmed in the live app.

## Wild Magic Surge panel refinement — 12 December 2026

- Converted the Wild Magic Surge d100 roller into the same native collapsible panel pattern used elsewhere in the Roll Engine. It is collapsed by default on launch and uses the existing plus-to-cross expansion indicator.
- Removed the dice emoji and standardised the action label to “Roll D100”.
- Removed the “Result number” label and placed the number-entry field immediately to the right of the “Look up” button.
- Removed the duplicate number badge above the effect description; the selected/rolled number remains visible in the lookup field.
- Preserved all 100 effect entries, random rolling, physical-die lookup, validation and the existing result live region. No saved data, storage keys or other Roll Engine controls changed.
- Updated index.html, loot.js, scoped styles.css and the stylesheet cache token. Static syntax, markup and project regression checks plus live desktop/mobile Safari verification remain required. This change is not considered tested until confirmed by the app owner.



## Wild Magic Surge d100 roller — 12 December 2026

- Added a Wild Magic Surge block to the Roll Engine using all 100 effects transcribed from the two supplied reference images.
- Added a Roll d100 action and a separate number-entry lookup (1–100), both displaying the numbered effect in an accessible live-result area. The lookup does not roll dice or alter existing dice results/history.
- Kept the feature self-contained in the existing Roll Engine module, with scoped responsive styling and no new storage keys or saved data changes.
- Updated Roll Engine and stylesheet cache tokens. Static JavaScript syntax, data-count and project regression checks are required; live desktop/mobile Safari verification remains with the app owner. This change is not considered tested until confirmed in the live app.

## Home-screen scroll behaviour — 12 December 2026

- Removed the generic bottom padding from the home screen so the menu no longer creates an artificial scroll area on larger displays.
- Added a measured home-only scroll lock: when the visible home content fits within the viewport, document scrolling is disabled; when content exceeds the viewport (including expanded Settings, narrower screens or resized windows), normal scrolling remains available.
- The check is refreshed after viewport/orientation changes, page restoration, visibility changes and home-menu content/visibility updates. Other app sections retain their existing scrolling behaviour. No saved data or storage formats changed.
- Static JavaScript syntax and project regression checks, plus live verification on iPadOS 15 and current browsers, remain required.

## iPadOS 15 Safari colour fallback pass — 12 December 2026

- Added explicit fallback styling for home-menu card outlines and numeric badges, plus monster-tab borders and health fill. These declarations avoid relying solely on CSS `color-mix()`, which is unsupported by Safari 15.8; newer browsers continue to use the existing richer colour-mix declarations where supported.
- Encounter-tab health fill continues to use the existing `--tab-hp-percent` width and per-monster `--tab-group-color`; only its fallback paint is changed. No encounter JavaScript, tab state, calculations, storage keys or saved user data changed.
- Updated the stylesheet cache token. This is a targeted compatibility improvement, not confirmation of iPadOS 15 support: live testing on the iPad mini 4 and regression testing on current browsers remain required.

## Denizen creation panel header and template button layout — 12 December 2026

- Simplified the Create a Denizen panel heading to “Your Denizen”; hid the redundant mode eyebrow, decorative seal symbol and introductory sentence while retaining their underlying DOM hooks so the existing creation flow can continue updating them without JavaScript errors.
- Reworked the template selector and Apply template button into a constrained grid row. The button now has explicit box sizing, no inherited offset/transform/pseudo-element protrusion, and stacks cleanly on narrow mobile screens.
- No JavaScript, creation behaviour, templates, saved Denizens or storage data changed. Updated scoped CSS and stylesheet cache token. Static checks and owner verification in the live app, including mobile Safari, remain required.

## Denizen editor tab layout and footer save workflow — 12 December 2026

- Kept the dossier header and tab navigation in fixed flex rows above the scrollable edit form, with explicit stacking, sizing and overflow rules so form fields cannot cover or push over the tab labels.
- Removed the duplicate Save/Cancel controls from inside the edit form. The footer's “Edit character” action now changes to “Save changes” while editing; saving persists the current fields and returns the dossier to its read-only profile view with the updated values. The footer Close action remains available.
- Tab switching is disabled while editing so unsaved form values are not discarded accidentally. Existing relationship form submission and other profile actions remain unchanged.
- No saved Denizen records, storage keys or data formats changed. Updated Denizens JavaScript, scoped CSS and cache tokens. Static source checks and owner verification in the live app, including mobile Safari, remain required; this change is not considered tested until confirmed.

## Denizen library card click target and single close action — 12 December 2026

- Removed the trailing chevron button from saved Denizen cards. The complete card is now the open target, with pointer and keyboard (Enter/Space) activation and a visible focus treatment.
- Removed the duplicate X control from the Denizen dossier header. The existing footer Close action remains, as does backdrop dismissal.
- Preserved the saved-card content, profile actions, all event delegation for other Denizens controls, and every saved record/storage key. Updated the Denizens script and stylesheet cache tokens.
- No saved Denizen data or profile fields changed. Static source checks and owner verification in the live app, including mobile Safari, remain required; this change is not considered tested until confirmed.

## Denizen dossier top alignment and close-button placement — 12 December 2026

- Anchored the dossier modal to the top of the viewport on mobile instead of bottom-aligning it. Switching between tabs with different content heights now keeps the dialog's top edge in a stable position; the body remains the scrollable content area within the viewport.
- Explicitly placed the compact close button at the far right of the full-width dossier header, independent of the title block.
- Added mobile safe-area-aware spacing and a dynamic viewport-height cap for Safari. No Denizen JavaScript, saved profiles, relationships, storage keys or user data changed.
- CSS-only presentation update with a refreshed stylesheet cache token. Static CSS checks completed; live desktop and mobile Safari verification remains with the app owner.

## Campaign session paper icon artwork and alignment correction — 12 December 2026

- Restored the detailed illustrated sprite artwork for Notes, Denizens, Adventurers, Weather and Treasure instead of the simplified outline SVG substitutes. Existing sprite-sheet positions and the other category illustrations are retained.
- Standardised all session-paper entry rows (including time passage, rests, encounters and locations) onto one fixed icon / title / action column layout. Icon boxes share a common left edge and title text begins after the same consistent gap on desktop and mobile.
- Kept the parchment background, handwritten labels, category-specific artwork, expansion controls, delete controls and entry interactions. No session event records, IDs, storage keys or saved user data changed.
- Updated Campaign icon rendering, scoped session CSS and cache tokens. Static JavaScript/CSS checks and live desktop/mobile Safari verification remain required; this change is not considered tested until confirmed in the live app.

## Denizens overview and profile control layout — 12 December 2026

- Removed the repeated introductory overview panels from Discover denizens, Create a denizen and My denizens. The workspace tabs and all section content remain in place.
- Corrected the Denizen dossier close control so it stays a compact square button rather than inheriting full-width button sizing.
- Constrained dossier navigation tabs to their natural content width with horizontal scrolling when needed. Kept profile action buttons and relationship remove controls compact, and added min-width/overflow protections to the dossier content for narrow screens.
- Updated scoped Denizens CSS and the stylesheet cache token only. No Denizen JavaScript, profile fields, saved records, relationships, storage keys or user data changed.
- Static CSS brace-balance check passed. Live desktop-browser and mobile Safari verification remain required; this change is not considered tested until confirmed in the live app.

## Campaign journal icon alignment and desktop hover correction — 12 December 2026

- Retained the five self-contained vector illustrations for Notes, Denizens, Adventurers, Weather and Treasure; no icon artwork or rendering logic was reverted.
- Standardised desktop journal rows into a fixed icon/text/chevron column layout. Icons now share a common left edge and titles begin after the same consistent gap.
- Corrected the desktop browser hover/focus layout without changing its row content or controls. Restored the previous narrow-screen CSS exactly, so the mobile layout and sizing are unchanged.
- No Campaign JavaScript, event handlers, session/event records, storage keys or saved user data changed. Updated the stylesheet and cache tokens only.
- Static CSS brace-balance check passed. Live desktop-browser and mobile Safari visual/interaction verification remain required; this change is not considered tested until confirmed in the live app.

## Campaign journal entry artwork and hover layout stability — 12 December 2026

- Replaced the missing image-sprite crops for Loot, Notes, Adventurers, Denizens and Weather with self-contained inline vector illustrations. These no longer depend on sprite-sheet cell positioning or external image decoding; the other entry categories continue using the existing sprite asset.
- Fixed journal entry button geometry across hover, focus, active and expanded states, including fixed row heights, consistent padding and disabled transform/transition effects. This prevents hover styling from changing layout and shifting subsequent entries. Narrow-screen sizing is retained.
- No campaign event data, IDs, saved sessions, storage keys or entry handlers changed. Updated Campaign JavaScript, scoped stylesheet and cache tokens. Live desktop/mobile Safari verification remains required; this change is not considered tested until confirmed.

## Campaign Quest Board overall status indicator removed — 12 December 2026

- Hid the overall “X active” count beside the Quest Board heading to reduce duplicate status information.
- Kept each quest's individual status dropdown, status label and coloured pin treatment unchanged. Quest creation, editing, filtering-independent counts and saved campaign data remain intact; the existing count element and renderer are retained for compatibility.
- Updated the stylesheet cache token. Requires owner verification in the live app, including mobile Safari; not considered tested until confirmed.

## Campaign Add quest hover texture — 12 December 2026

- Removed the visual texture shift on the Add quest button by keeping its timber background image, overlay, position and sizing identical across normal, hover, focus and active states.
- Button functionality and the existing timber appearance are unchanged. Updated the stylesheet cache token. Static and live-browser verification remain required; not considered tested until confirmed in the live app.

## Campaign journal entry icons, title-only previews and consistent parchment popups — 12 December 2026

- Replaced the CSS/SVG glyphs used by structured session entries (notes, Denizens, Adventurers, treasure, weather, magical items, quests and shops) with a shared transparent fantasy illustration sprite, displayed as individual image icons.
- Removed the generic entry's left-side vertical rule and any outer/active/focus highlight treatment. Clicking still opens the entry, but does not change its visual emphasis or position.
- Simplified collapsed entries to show only the title beside the icon; preview text, quest status and timestamps are no longer shown in the collapsed row. Full details and editing remain available in the expanded panel.
- Restyled the expanded information panel to match the existing Time passed parchment slip, retaining title/details editing, quest status, linked-record actions and deletion.
- No campaign event objects, IDs, storage keys, saved sessions or user data changed. Added one compact image asset and updated Campaign JavaScript, scoped CSS and cache tokens. Static checks and live desktop/mobile Safari verification remain required; this change is not considered tested until confirmed in the live app.

## Campaign journal structured entries converted to parchment notes — 12 December 2026

- Replaced the remaining dark expandable Campaign event cards with a shared handwritten parchment-journal entry pattern. This includes notes, treasure/loot, weather, Denizens (formerly NPCs), Adventurers (formerly characters), and the other generic event types such as quests, magical items and shop visits. Existing location, encounter, rest and time-passage entries keep their established bespoke journal treatments.
- Added matching line-art icons for treasure chest, pen, person and dynamic weather conditions; other event types retain category-appropriate symbols. Entry titles, previews and in-world timestamps use the same Caveat handwritten font family as the surrounding journal annotations.
- Each entry now opens a parchment information slip from its marker, with its existing title/details editing, quest status, linked-record action and delete behaviour retained. Existing campaign event objects, IDs, storage keys and saved records are unchanged.
- Renamed Campaign entry labels from NPC/Character to Denizen/Adventurer, including the Add entry menu, composer fields and linked-record actions. The saved event kinds and linked record types remain the original values for backward compatibility.
- Added one shared, scoped CSS pattern with narrow-screen/mobile Safari adjustments. Updated Campaign and stylesheet cache tokens. Static syntax and interaction-contract checks are required; live desktop/mobile Safari verification remains with the app owner. This change is not considered tested until confirmed in the live app.

## Campaign time-passage destination controls — 12 December 2026

- Reworked the Campaign “Time passed” composer to show the current in-world date/time and a separate destination date/time.
- Added four adjustment controls: −1 hour, −10 minutes, +10 minutes and +1 hour. Decrementing is clamped to the current campaign clock, so the destination cannot move time backwards.
- The destination display updates immediately, including when adjustments cross midnight or an in-world date boundary. “Advance clock” stays disabled until the destination is later than the current time.
- Saving advances by the exact selected minute difference and retains the optional event-details field. Existing time-passage records, event format, clock calculations and campaign storage are unchanged.
- Updated Campaign JavaScript, scoped composer styling and cache tokens only. Static source checks passed, including JavaScript brace balance and checks for all four adjustment steps, lower-bound protection and exact-difference saving. GitHub Actions and owner verification in the live app, including mobile Safari, remain required; this change is not considered tested until confirmed.

## Campaign Rest menu with short and long rest options — 12 December 2026

- Renamed the Campaign session journal's “Long rest” add-entry action to “Rest”. Choosing it now opens a simple choice between Long rest and Short rest.
- Long rest continues to use the existing 6/7/8-hour duration and optional wake-up-time workflow, with its existing minimum-six-hour validation.
- Short rest immediately records a distinct “Short rest” journal entry and advances the campaign clock by exactly 10 minutes. The journal marker identifies it as a short rest and displays its elapsed duration and wake time.
- Existing rest events remain compatible and continue to display as Long rest. The event kind, campaign storage key and saved campaign/session data shape are unchanged; no existing records are migrated or overwritten.
- Updated only Campaign JavaScript and its script cache token. Static source checks (including brace balance and preservation of the long-rest form) completed. GitHub Actions and owner verification in the live app, including mobile Safari, remain required; this change is not considered tested until confirmed.

## Campaign session landscape artwork softened to 50% — 12 December 2026

- Reduced the opacity of the repeating trees-and-mountains fantasy-cartography artwork on session journal cards to 50% on both desktop and mobile. This replaces the previous desktop 78% and mobile 58% treatments, making the illustration less prominent while preserving its position, scale, repeat behaviour and underlying parchment.
- Presentation-only CSS and stylesheet cache-token change. No session content, campaign records, JavaScript, storage keys or user data changed.
- Static source checks completed; live desktop and mobile Safari visual verification remains required. Do not consider the visual change tested until confirmed in the live app.

## Campaign Quest Board timber texture and tighter spacing — 12 December 2026

- Tightened the vertical gap between the Quest Board heading and Add quest control. Reduced the heading's bottom margin, removed the body's extra top padding, and removed the toolbar's top margin while retaining a small consistent breathing space beneath the action.
- Replaced the simulated CSS plank/grain backgrounds on the board, title plaque and Add quest action with a generated 320 × 320 WebP timber texture at assets/quest-board-wood.webp. Kept subtle dark overlays for readable text, plus the existing inset frame and shadow treatment.
- Kept the parchment quest notices, pins/status styling, collapse behaviour, quest count, Add quest button ID/handler, campaign data, storage keys and saved records unchanged. No JavaScript changes.
- Updated the stylesheet cache token. Static source checks completed; GitHub Actions and live desktop/mobile Safari visual and interaction verification remain required. This build is not considered tested until confirmed in the live app.

## Combat encounter CR indicator returned to the top control row — 12 December 2026

- Replaced the oversized three-column grid and mobile second-row treatment with a single non-wrapping flex row. The CR indicator remains between the Home button and monster-tab arrows on desktop and mobile.
- Narrowed the CR indicator to a 140px preferred width (82px minimum), reduced its height and text size to the original compact control scale, and retained flexible shrinking for narrow screens. Home and tab controls keep their existing intrinsic sizes and remain anchored to opposite sides.
- Presentation-only CSS and stylesheet cache-token change. No encounter calculations, button IDs/handlers, monster tabs, saved encounters, storage keys or user data changed.
- Static source checks completed; live GitHub Pages and mobile Safari visual/tap verification remain with the app owner. The change is not considered tested until confirmed in the live app.

## Combat encounter CR indicator widened and centred — 12 December 2026

- Removed the previous 104px width cap on the encounter CR/difficulty button. On desktop and wider screens it now sits in a dedicated centre column, with the Home control anchored left and monster-tab controls anchored right.
- Increased the indicator's height, padding and text size, and widened it up to 240px so longer difficulty labels have more room.
- On narrow mobile screens, the Home and tab controls remain on the first row while the wider CR indicator sits centred beneath them (up to 260px). This avoids crowding or pushing the existing controls off-screen and keeps the rating easy to tap.
- Presentation-only CSS and stylesheet cache-token change. No encounter calculations, button IDs/handlers, monster tabs, saved encounters, storage keys or user data changed.
- Static source checks completed; live GitHub Pages and mobile Safari visual/tap verification remain with the app owner. The change is not considered tested until confirmed in the live app.

## Fix visible escaped newlines at page top — 12 December 2026

- Replaced the three literal backslash-n sequences between the document head's font/resource link elements with real HTML line breaks. These escaped characters were being interpreted as stray text by the browser and could appear at the top of the page.
- Kept the manifest, Google Fonts preconnects, Caveat stylesheet, resource order and all page content unchanged. No JavaScript, navigation, storage keys or user data changed.
- Static source check confirms the document head no longer contains the malformed sequences. Live GitHub Pages and mobile Safari verification remains with the app owner.

## Roll Engine moved to the final home-menu position — 12 December 2026

- Moved the complete Roll Engine menu card and its attached quick D20 roll control to the end of the main-menu grid, immediately below Denizens.
- All other menu cards retain their existing order. The quick-roll button, feedback/effect elements, card IDs, navigation attributes and handlers are unchanged; this is an HTML ordering change only.
- No feature logic, storage keys, campaign records or user data changed. Static source/order checks completed; live desktop and mobile Safari verification remains with the app owner.

## Campaign journal consistent handwriting and mobile map proportions — 12 December 2026

- Standardised the free-standing handwritten session-journal annotations (time, long rest, encounter, location and day transition) on the Caveat web font. The font is loaded from Google Fonts so desktop and mobile use the same typeface rather than OS-specific cursive fallbacks.
- Reduced the mobile parchment map illustration container from 60% to the same 48.6% width used on desktop, keeping it anchored to the right edge. This brings the map art closer to the desktop proportions while leaving its artwork, repeat spacing and vertical scale unchanged.
- CSS/HTML presentation-only change. No campaign rendering logic, journal entries, event handlers, storage keys or user data changed. Updated stylesheet cache token.
- Static source checks completed; requires owner verification in the live desktop browser and mobile Safari. Not considered tested until confirmed.

## Campaign parchment repeat image loading fix — 11 December 2026

- Corrected the repeat-tile asset so the original map PNG is embedded directly inside the SVG as a data URI, rather than relying on a nested relative image reference. This avoids browsers failing to resolve the PNG when the SVG is loaded as a CSS background.
- Kept the complete 1040×1791 illustration and the transparent 271px tile buffer; desktop/mobile display sizes, artwork width, spacing, and parchment treatment are unchanged.
- Added an asset query token and refreshed the stylesheet cache token. No campaign logic, session records, storage keys or user data changed.
- Requires owner verification in live desktop and mobile Safari; not considered tested until confirmed.

## Campaign parchment repeat keeps full illustration — 11 December 2026

- Corrected the repeat treatment after the CSS mask visibly clipped the bottom of each map illustration.
- Replaced the mask with a dedicated SVG repeat tile that displays the complete original 1040×1791 PNG artwork, followed by a transparent buffer. The transparent area reveals the existing parchment texture; no yellow overlay or mask is used.
- Desktop tile renders the full map at approximately 660px tall with a 100px transparent gap. Mobile tile renders it at approximately 392px tall with a 58px gap. Artwork widths remain at the requested 48.6% desktop / 60% mobile.
- Added a small same-folder SVG wrapper asset referencing the original PNG. No source artwork, campaign logic, event handlers, saved sessions, storage keys or user data changed. Refreshed stylesheet cache token. Requires owner verification in live desktop/mobile Safari.

## Campaign parchment repeat seam and spacing refinement — 11 December 2026

- Fixed the visible yellow rectangular seam between repeated map illustrations. The previous buffer was a semi-transparent parchment-coloured gradient; it appeared as a flat yellow box against the textured paper.
- Replaced the painted strip with a repeating CSS mask, allowing the actual session parchment background and grain to show through in each gap. Added Safari-prefixed mask properties for mobile Safari compatibility.
- Increased the vertical gap between repeats: desktop artwork shows 560px followed by a 100px transparent gap; mobile shows 390px followed by a 50px gap.
- Narrowed the artwork another 10%: desktop width is now 48.6%; mobile is now 60%.
- CSS-only presentation change. No campaign logic, event handlers, saved sessions, storage keys or user data changed. Refreshed the stylesheet cache token. Static checks and owner verification in live desktop/mobile Safari remain required; the change is not considered tested until confirmed.

## Campaign journal hourglass alignment — 11 December 2026

- Shifted only the time-passage hourglass glyph to the right (26px, 22px on narrow screens) to align its visual centre with the other journal event icons.
- Kept the time-passage label and row layout in their existing positions; no event logic, controls, or campaign data changed.
- CSS-only change with refreshed stylesheet cache token. Needs owner verification in live app, including mobile Safari.

## Campaign journal quill-engraving map art and route-line removal — 11 December 2026

- Removed the dashed connector trail beneath location icons in the session journal; location markers and labels remain interactive and unchanged.
- Replaced the simple geometric margin doodles with more detailed quill/engraving-style line illustrations: layered conifer forest, mountain ridges with hatch marks, an architectural walled settlement/keep with masonry and roof detail, winding river/path, terrain marks and compass.
- Illustrations remain separate inline SVG background layers pinned to paper margins, behind content and independent of session height. Dark sepia ink is stronger; mobile uses proportionally smaller drawings.
- Presentation-only CSS change. No campaign data, location entries, journal event handlers, or storage changed. Refreshed stylesheet cache token. Needs owner live verification on mobile Safari and long sessions; not considered tested until confirmed.

## Campaign journal darker right-margin cartography and date-label contrast — 11 December 2026

- Increased visibility of the decorative map artwork, especially on the open right margin: denser pine forest, stronger mountain ridgeline, a small settlement/ruin, winding river/path and terrain marks. The artwork uses dark brown ink and remains behind journal content, edge-anchored and independent of session height.
- Retained a quieter treatment on the left and reduced the right-margin art opacity slightly on narrow mobile screens to protect content readability.
- Changed in-world time-of-day (e.g. Dawn) and tenday/weekday labels (e.g. Fifthday) from pale muted lettering to the same dark brown ink family as the other parchment text, with heavier weight and subtle light edge for legibility.
- CSS-only presentation change; no campaign data, event logic, or controls altered. Updated stylesheet cache token. Needs live visual verification on desktop and mobile Safari; not considered tested until owner confirms.

## Campaign journal expanded map-margin illustrations — 11 December 2026

- Expanded the session-paper cartography with more visible hand-drawn pine clusters, mountain ridgelines, a winding river/path, a small ruined settlement/keep, low rolling terrain and a compass mark.
- Decorations are lightweight inline SVG background layers on the existing session-card pseudo-element, pinned to varied positions around the margins and layered behind all journal content. They are not a fixed-size background image, so they stay at the edges as session content expands.
- Added a quieter/smaller mobile Safari treatment. Existing parchment grain, square border, event cards, controls, session data and campaign storage are unchanged.
- Refreshed stylesheet cache token. Requires owner visual verification in live app at different session lengths and on mobile Safari; not considered tested until confirmed.

## Campaign journal handwritten ink contrast refinement — 11 December 2026

- Increased contrast and weight for journal annotations rendered directly on parchment: location names, long-rest labels and sublabels, time-passage labels, encounter labels, date-transition text and their associated map/route symbols.
- Darkened and strengthened location SVG strokes, route dashes and delete marks. Kept each event category's distinct ink hue (sepia/brown for locations and rests/time, deep red for encounters).
- Left the pale event cards (NPC, character, weather and other structured cards), their text, controls, layout, paper texture, border illustrations and saved campaign data unchanged.
- CSS-only presentation refinement; refreshed stylesheet cache token. Requires owner verification in live app, including mobile Safari contrast and tap targets.

## Campaign session journal mapmaker parchment treatment — 11 December 2026

- Introduced a first visual pass inspired by the supplied antique fantasy map: warm mottled parchment grain, subtle edge darkening and dirt variation, a crisp square ink border and fine inset frame.
- Added low-contrast hand-drawn mountain/path, pine-tree and compass illustrations anchored to the session card margins. Decorations are CSS/SVG overlays rather than one fixed-size background image, so they remain pinned to the card edges as journal content grows. Central reading area stays clear.
- Used a small repeating WebP paper-grain tile with layered CSS colour washes; no single stretched background or fixed-height map canvas. Mobile Safari receives smaller, quieter margin illustrations.
- Presentation-only change to Campaign session cards. No journal rendering data, event handlers, campaign storage, saved sessions or records changed. Existing location icon work remains intact.
- Refreshed stylesheet cache token. Needs owner visual verification on live GitHub Pages, especially long/expanding sessions and mobile Safari; not considered tested until confirmed.

## Campaign journal location map-ink icons — 11 December 2026

- Replaced the plain circular location marker in Campaign session journal routes with four small hand-drawn cartographic SVG marks: terrain/mountains for Region, clustered buildings for Settlement, a simple roofline for Building, and a standing-stone landmark for Point of interest.
- Category selection uses the linked location's existing locationType/referenceType. Region/realm/area, settlement/city, and building/shop/tavern/inn/temple values are grouped into the matching icon; other types use the point-of-interest mark. Unlinked/manual journal locations use the point-of-interest mark.
- SVGs are inline, lightweight, resolution-independent and inherit the journal's dark sepia ink colour. The existing location title, expansion/tap targets, route trail, linked-location action, delete control, campaign records and storage schema are unchanged.
- Updated Campaign JavaScript and stylesheet cache tokens. Static JavaScript/markup regression checks and owner verification in the live app, especially mobile Safari and all four location categories, remain required. The change is not considered live-tested until the app owner verifies it.

## Campaign location labels remain static on interaction — 11 December 2026

- Removed hover, focus, active and expanded-state movement, scaling, font growth, animation and transition from Campaign location labels. The parchment-style label retains its existing typography and appearance; only the unwanted interaction animation is suppressed.
- Kept location entry structure, click/tap expansion, linked-location actions, delete controls, route trail and saved campaign data unchanged. Refreshed the stylesheet cache token.
- Static regression checks and owner verification in the live app, including mobile Safari, remain required.

## Campaign Time passes left alignment and natural duration wording — 11 December 2026

- Aligned the Time passes hourglass marker with the left edge of the other Campaign journal entries; removed its previous centre indentation.
- Moved the expanded Time passes detail panel directly beneath the marker and aligned its left edge with the journal content, matching the other expandable entries on desktop and mobile.
- Replaced the compact duration label with natural wording such as “8 hours and 15 mins pass”, with singular/plural grammar for shorter or exact-hour durations. The expanded panel repeats the same passage wording and shows the in-world date/time beneath it.
- Preserved the existing time advancement, event data, optional notes, delete action and keyboard activation. Refreshed Campaign script and stylesheet cache tokens.
- Removed an obsolete duplicate renderer fragment identified by the first static syntax check; the final JavaScript file contains one complete Time passes renderer.
- Static regression checks and owner verification in the live app, including mobile Safari, remain required.

## Campaign time and weather panel uses standard styling — 11 December 2026

- Removed the time-of-day colour interpolation and its dynamic text-colour selection from the Campaign session atmosphere panel.
- The Time and Weather panel now uses the standard dark Campaign surface and its normal text colours, regardless of in-world time. Removed time-of-day colour classes from session cards so the card background no longer changes between dawn, day, dusk and night.
- Kept the displayed period, clock, date, weekday, weather label and weather icon, along with all session/event data and clock calculations. Weather-specific icon accents and journal category colours remain intact.
- Refreshed Campaign script and stylesheet cache tokens. Static regression checks and owner verification in the live app, including mobile Safari, remain required.

## Campaign Time passes hourglass journal entries — 11 December 2026

- Replaced the generic expandable Time passes row with a parchment-style journal marker matching the existing ink-and-icon entries. The marker shows an hourglass and a compact elapsed duration (hours and/or minutes).
- The hourglass and duration text both expand the entry to show its in-world date/time, duration and optional note. Added keyboard activation and retained the existing delete control.
- Duration is derived from the event's existing advanceMinutes value (with a fallback for older hour-based records). Campaign clock advancement, event ordering, existing session data and storage schema remain unchanged.
- Removed default generated prose from newly created Time passes entries so the expanded note area stays clean when no optional details are supplied. Existing event notes remain visible.
- Refreshed campaign.js and styles.css cache tokens. Static regression checks and owner verification in the live app, especially mobile Safari tap/keyboard behaviour and campaign clock progression, remain required.

## Remove reference-source notes from Locations and Denizens — 11 December 2026

- Removed the explanatory source-attribution paragraph beneath the reference location list in Locations.
- Removed the explanatory source-attribution paragraph beneath the reference denizens list in Denizens.
- Removed only the two visible note elements; reference entries, source metadata, attribution within individual records, search, filtering and all saved data remain unchanged.
- HTML-only presentation change. GitHub Actions static regression checks and owner verification in the live app, including mobile Safari, remain required.

## Items favourite stars match card colours — 11 December 2026

- Updated the active favourite-star treatment so mundane equipment uses a silver/steel star and magical items use a purple star, matching their respective card identities.
- Kept inactive favourite controls, favourite toggling, the existing storage key and saved favourite records unchanged. CSS-only presentation change; refreshed the stylesheet cache token in index.html.
- Static regression checks and owner verification in the live app, including desktop and mobile Safari, remain required. The appearance is not considered confirmed until the app owner tests it.

## Alphabetical Items catalogue — 11 December 2026

- Sorts the visible Items results alphabetically by item name, case-insensitively, with numeric-aware comparison. Sorting applies consistently to All items, Equipment, Magic items and Favourites, and remains in effect after search and filter changes.
- Sorting is applied to the newly constructed filtered result array, not the underlying equipment/magic catalogues or stored records. Random item selection continues to use its independent weighted random pool.
- Refreshed the magic-items.js cache token. No catalogue data, favourite records, inventories, campaign records, storage keys or user data changed.
- GitHub Actions static regression checks and owner verification in the live app, including mobile Safari, remain required.

## Silver equipment styling; preserve purple magical items — 11 December 2026

- Added a restrained silver/steel treatment to mundane equipment cards: cool grey-blue surface tint, silver border, title, expand marker and category tags. Expanded equipment cards receive a slightly clearer silver outline.
- Scoped the treatment to the existing `.equipment-item` class emitted by the Items renderer. Magical-item cards retain their existing purple surfaces, borders, titles and accents.
- Kept the overall Items workspace theme and filter/collection controls unchanged. Favourite state remains gold when active.
- CSS-only presentation change; no JavaScript, catalogues, storage keys, favourites, inventories, campaign records or user data changed. Refreshed the stylesheet cache token.
- Static regression checks and owner verification in the live app, including desktop and mobile Safari, remain required. The appearance is not considered confirmed until the app owner tests it.

## Items collection controls inside filters; restore blue Spells filter — 11 December 2026

- Moved the Items collection buttons (All items, Equipment, Magic items, Favourites and Random item) into the expandable Filter panel, matching the existing Spells layout. The collection controls are now hidden whenever the filter panel is collapsed.
- Kept the existing collection navigation, random-item action, filter state, search behaviour and event delegation intact; the collection container retains its existing class and IDs.
- Split the shared filter-button styling: Items retains its purple accent, while the Spells Filter button now uses the section's blue accent.
- Updated stylesheet cache token. No JavaScript, storage keys, catalogues, saved favourites, campaign records or user data changed.
- Static checks and owner verification in the live app, including desktop and mobile Safari, remain required. The change is not considered live-tested until the app owner verifies it.

## Compact Items and Spells search headers; remove Denizens sticky bar — 11 December 2026

- Reworked Items and Spells into a shared compact sticky search row with the Home control, search field and Filter toggle aligned on one line. Removed the redundant section titles; Items also no longer shows its explanatory subtitle.
- Filter controls remain expandable beneath the search row. The Filter control keeps a stable accessible label and uses a plus icon that rotates into an × when expanded.
- Kept the Items collection chips, item count, search, category/rarity filters, random weighting, favourites and random-item behaviour intact. Kept Spells level/class/school filters and collection management intact.
- Extended both sticky header backgrounds across the available workspace width and reduced their vertical footprint on mobile.
- Removed sticky positioning and the opaque gradient background from the Denizens Home heading so it scrolls naturally and no longer overlays denizen cards.
- Presentation and small filter-toggle accessibility updates only. No storage keys, saved records, campaign data, item/spell catalogues or user data were changed. Updated stylesheet and script cache tokens.
- Static regression checks and owner verification in the live app, especially mobile Safari scrolling, search, filters, collections and Denizens cards, remain required. The change is not considered live-tested until the app owner verifies it.

## Class-coloured Adventurers tabs — 11 December 2026

- Added restrained class-specific accents to Adventurers character tabs for all 13 standard classes, with a neutral fallback when a character has no class assigned.
- Separated health from class identity: removed the full-tab green/red health fill and added a slim bottom health bar. Health remains green above 50%, amber at 26–50%, and crimson at 25% or below.
- The active tab uses a slightly stronger class-tinted surface and border. Character names, close controls, tab selection, horizontal scrolling, HP values and saved character records are unchanged. No new storage fields or data migrations.
- Updated the stylesheet cache token. Static checks and owner verification in the live app, including mobile Safari, remain required.

## Consistent full-page section backgrounds — 11 December 2026

- Moved the workspace atmosphere from individual, content-sized section backgrounds to a shared full-page body gradient. This fills the viewport horizontally and continues vertically with the page content.
- Applied one consistent gradient structure to Campaign, Quick Reference, Encounters, Loot, Spells, Items, NPCs, Locations and Adventurers, tinting it with each section's existing menu colour family. The Home screen retains the neutral blue-grey atmosphere.
- Made workspace containers transparent so their bounded dimensions no longer clip the page-wide colour treatment. No content panels, feature logic, navigation, storage keys or saved user data were changed.
- Updated the stylesheet cache token. Static regression checks and live desktop/mobile Safari visual verification remain required; the appearance is not considered confirmed until tested in the live app.

## Shared screen visibility regression — 11 December 2026

- Fixed a malformed opening tag immediately before the Items screen in index.html: `<sec<section` is now the valid `<section`.
- The malformed tag caused the browser to treat the Items screen as an ancestor of the subsequent screens. Since navigation hides Items when switching sections, this also hid Combat Encounters, Adventurers, Spells and Locations, including their back-to-home controls.
- Corrected only the HTML section boundary. No feature scripts, CSS, storage keys, data formats or saved user data were changed.
- GitHub Actions static regression checks and Pages deployment must be checked for the resulting commit. Owner verification in the live app and mobile Safari is still required; do not consider the issue fully resolved until tested.

### Spells and Locations screen cache refresh — 11 December 2026

- Investigated the reported blank Spells and Locations screens. The current source files and screen IDs are present and pass JavaScript syntax checks; the issue is consistent with stale browser-cached section entrypoint scripts after recent workspace changes.
- Forced fresh browser requests for the Shops support script, Locations workspace script and Spells workspace script by refreshing their versioned script URLs in index.html. This also refreshes the legacy shop catalogue dependency used by the Locations workspace.
- No feature logic, navigation contracts, saved data, storage keys or user records were changed.
- Static regression checks and owner verification in the live app, including opening Spells and Locations on mobile Safari, remain required.

### Spell and Location navigation recovery — 11 December 2026

- Made the Spell screen launcher an explicit window.openSpellScreen entry point for the central delegated navigation handler.
- Made the legacy Shops launcher an explicit window.openShopScreen fallback; the Locations workspace continues to replace it with its own campaign-aware launcher when that module loads successfully.
- Refreshed cache tokens for spells.js, shops.js and locations.js so browsers fetch the current launchers and workspace code rather than retaining stale script copies.
- No spell favourites, collections, saved locations, shops, campaign links or user data were modified.
- JavaScript syntax checks and GitHub Actions static regression checks are required; owner verification in the live app, including mobile Safari, remains outstanding.

### Unified Items count and random selection — 11 December 2026

- Updated the Items home-menu badge to count the unique combined set of mundane equipment and magical items, using the same name-based de-duplication principle as the Items compendium.
- Renamed the Items workspace action from “Random magic item” to “Random item”.
- Random selection now draws from the full combined catalogue, not just magical items. Existing search and category/type filters remain active; a selected rarity naturally limits the pool to magical items because equipment has no rarity.
- Preserved rarity-weighted selection for magical items and treat mundane equipment as the common baseline. The selected result opens in the appropriate Equipment or Magic items collection.
- Refreshed the app and Items script cache tokens. No storage keys, saved favourites, inventories, campaign records or user data were changed.
- Static regression checks and owner verification in the live app, including both item types, filters, random rarity weighting and mobile Safari, remain required.

### Unified Items compendium — 11 December 2026

- Renamed the home-menu Magical items destination to Items and updated its descriptor to cover equipment, supplies and magical treasures.
- Rebuilt the Items workspace as one searchable compendium using the existing `PLAYER_MUNDANE_ITEMS` equipment catalogue and `MAGIC_ITEMS` reference dataset. Added collection views for All items, Equipment, Magic items and Favourites.
- Added contextual category/type and rarity filters, item counts, equipment cost/weight metadata, equipment rules notes from the existing Player's Handbook equipment data, and the existing source-attributed magical-item descriptions with rarity, type and attunement metadata.
- Retained the existing Random magic item action and rarity-weighting choices, and retained the `dm-companion-magic-item-library-v1` storage key and `{favourites:[...]}` payload. Existing magical-item favourites remain valid; the favourites view can also include mundane equipment.
- Kept the existing `itemsScreen`, `openItemScreen`, navigation data-screen ID, item picker sources and all Location/Player inventory integrations. No saved inventory, character, location, campaign or user records were rewritten.
- Added the Items section's purple accent treatment to match the home-menu card and refreshed the stylesheet/script cache tokens.
- Static regression checks and owner verification in the live app, including search, collection switching, filters, expansion, favourites, random rarity weighting, inventory integrations and mobile Safari, remain required.

### Adventurers and Denizens naming refinement — 11 December 2026

- Renamed the main-menu Characters destination to Adventurers, with a descriptor focused on managing the party's characters, abilities and progress.
- Renamed the main-menu NPCs destination to Denizens, with a descriptor explaining that it manages the people who inhabit the campaign world.
- Updated the NPC workspace navigation to Discover, Create a denizen and My denizens. Reworded the Discover, Create and library headings and descriptions to consistently use denizen/world language.
- Updated related search placeholders, reference/result labels, empty states and the dynamic Discover result count. Refreshed the NPC script cache token.
- Presentation and terminology only: screen IDs, navigation contracts, NPC data structures, storage keys, campaign/location relationships, saved records and user data remain unchanged.
- Static regression checks and owner verification in the live app, including mobile Safari, remain required.

### Campaign location expansion alignment — 11 December 2026

- Fixed the Campaign journal location marker layout so the dot, handwritten title and remove control remain anchored in the header row when location details are expanded.
- The location route now grows downward and the details panel appears beneath the stable header, rather than vertically centring the header within the expanded combined height.
- CSS-only change; campaign location records, event handlers, expand/collapse behaviour, storage keys and user data are unchanged. Refreshed the stylesheet cache token.
- Static regression checks and owner verification in the live app, including mobile Safari and long wrapped location names, remain required.

### NPC workspace visual refinement — 11 December 2026

- Aligned the NPC workspace accent palette with the forest-green NPC home-menu card, replacing the inherited warm Locations/brown accents across the NPC tabs, Discover cards, creation panels, saved-character details and related controls.
- Removed the redundant “THE CHARACTER LIBRARY” eyebrow, “Characters & Personalities” title and explanatory paragraph from the workspace header; the Home control remains.
- Simplified Quick generate, Guided creation and Start from scratch into compact text-only actions by removing their decorative symbols and descriptions.
- Changed the Create workspace tab marker to a plus sign. Creation handlers, tab navigation, saved NPC data, campaign/location links and storage contracts are unchanged.
- Refreshed the stylesheet cache token. Static regression checks and owner verification in the live app, including mobile Safari, remain required.

### Campaign banner centring — 11 December 2026

- Reworked the Campaign header into a three-track layout with equal left and right space around the horizontally scrolling campaign tabs. The active campaign banner now centres against the full workspace content width rather than the remaining width after the Home control.
- Restored responsive scroll-padding at the ends of the tab strip so the first and last campaign banners can centre as well as campaigns in the middle. The layout remains swipeable on mobile Safari.
- CSS-only presentation change; campaign selection, navigation, add-campaign behaviour, saved campaign records and storage formats are unchanged. Refreshed the stylesheet cache token.
- Static regression checks and owner verification in the live app, including narrow mobile Safari widths and multiple campaigns, remain required.

### NPC Character Library redesign — 11 December 2026

- Replaced the legacy NPC Generator / Saved NPCs screen with a three-part workspace: Discover, Create and My NPCs.
- Added a source-attributed D&D character atlas populated only with named characters and roles supported by existing imported location references: Cora Mulphoon, Roark, Karou Salafan, Jarthra Farzassh, Eglendar “Glen” Korr, Marigold Gambol, Alan Alyth, Lorroakan, Yvandre Rillyn and Mother Aramina. Unsupported biography and personality details are intentionally left unspecified.
- Added Quick Generate, Guided Creation and Manual Creation, ten role templates, and independently rerollable personality, ideal, bond, flaw, goal, fear, secret, appearance, voice, first encounter and dialogue fields.
- Added an At the table dossier tab and Prepare for encounter action, covering what an NPC knows, what they reveal, what they hide, how they react under pressure and conversation starters.
- Added a searchable, campaign-aware NPC library and character dossiers for overview, personality, relationships, history, private notes and optional combat/stat-block references. The tab badge and filtered-result count use distinct element IDs.
- Added campaign-copy imports for lore characters, editable campaign assignment, status, faction, location and quest connections.
- Connected saved NPCs to Locations in both directions. Saved location cards list associated characters; NPC dossiers can open a linked saved location. Existing Campaign-linked NPC actions continue to use npcState.saved, openNpcScreen and openSavedNpcById.
- Retained dm-companion-npc-library-v1 with the {saved: [...]} payload contract. Existing records are loaded with defaults for new optional fields; the app home badge and Campaign continue to consume npcState.saved.
- Added npc-data.js, replaced npcs.js and the NPC screen markup, added responsive styling and refreshed cache tokens. No framework or dependency changes.
- Static regression checks and GitHub Actions must pass. The app owner must verify Discover, all creation modes, rerolls, saves, campaign isolation, relationships, Campaign links, Location links and mobile Safari in the live app before the build is considered tested.

### Location hierarchy creation and shared workspace gutters — 11 December 2026

- Replaced the Create form's free-text “Where is it?” placement field with a structured “Place within” selector populated from existing saved locations in the selected campaign scope.
- Added an optional “Create a new parent place” flow. Saving a child with a new parent creates both records and links them with parentLocationId, allowing multi-level breadcrumbs such as Region → City → District → Tavern.
- Kept “Nearby / directions” as a separate optional free-text field. Existing area, referencePath, reference import records, campaign assignments, inventory and storage key remain compatible; no migration or rewriting of existing records is performed.
- Added hierarchy paths to saved-location cards and search matching. Parent options include existing campaign-visible locations and imported reference entries.
- Standardised the workspace outer frame across Campaign, Quick Reference, Encounters, Roll Engine, Characters, Magical Items, Spells, Locations and NPCs. The app shell now supplies one responsive horizontal gutter and each workspace uses the same 1080px frame; section colours and internal panel spacing remain intact.
- Refreshed the stylesheet cache token. Static syntax/regression checks and owner testing in the live app, including mobile Safari, remain required. Existing data and feature behaviour have not yet been owner-verified after deployment.

### Shared section header and Home button alignment — 11 December 2026

- Completed a CSS-only consistency pass across Campaign, Quick Reference, Encounters, Roll Engine, NPCs, Magical Items, Spells, Characters and Locations.
- Standardised the section header row to a 42px alignment rhythm with a fixed 40px Home control, vertically centred in each header. This specifically overrides mobile rules that had pushed some Home controls towards the top edge.
- Normalised the top starting position of the section headers to 12px while retaining each section's existing colour theme, sticky search behaviour, campaign/player tabs, encounter CR control and location navigation.
- No HTML structure, JavaScript, event handlers, storage keys, saved records or user data changed. Updated the stylesheet cache token.
- Static regression checks and owner verification in the live app, including mobile Safari and navigation from every section, remain required.

### Campaign shop quick stock generator — 11 December 2026

- Added a Quick stock generator to each eligible saved shop/tavern/inn inventory, alongside the existing manual item form and searchable item database.
- Reuses the existing `SHOP_TYPES` catalogue from `shops-data.js`; it does not create a second stock database. Presets include Variety shop, Weapon shop, Armourer, Adventuring supplies, Alchemist, Magic shop, Bowyer and Locksmith.
- Variety stock draws from several existing catalogue businesses; specialist presets use their matching business catalogue. The Magic shop preset can include the catalogue's special stock. Small, Standard and Large sizes generate up to 8, 14 or 20 suggestions.
- Generation is preview-only. The user can untick unwanted entries and explicitly add selected items. Existing inventory items are excluded to avoid duplicate stock; new entries start at quantity 1 and retain catalogue prices/descriptions where available.
- Existing saved inventory schema, campaign scoping, storage key, manual entry, item picker, quantity editing and removal remain unchanged. Added mobile-friendly styling and refreshed the Locations script cache token.
- Static regression checks and owner verification in the live app, including mobile Safari, remain required.

### Shop inventory item database picker — 11 December 2026

- Reused the Player sheet's existing mundane equipment catalogue (weapons, armour, adventuring gear, tools, mounts and vehicles) alongside the existing Magic Items database in each eligible campaign location's Inventory form.
- Added a compact, searchable and category-filtered database browser. Selecting an entry prefills its name, category, listed cost and available rules description; all fields remain editable and custom items can still be entered manually. Magic item selection remains supported.
- Exposed the existing Player mundane-item catalogue for reuse rather than maintaining a second copy. Existing inventory records, campaign scoping, quantity editing, remove behaviour and storage schema are unchanged.
- Updated mobile-friendly picker styling and cache tokens for Players and Locations. Static checks and owner verification in the live app, including mobile Safari and existing saved inventory, remain required.

### Shop Discover gold outline — 11 December 2026

- Gave Discover reference cards whose type is `shop` a warm gold/yellow border, left accent and subtle background tint, with a matching gold type label. Other location types retain the existing brown outline.
- Scoped the treatment to Discover shop cards only; saved-location cards, campaign data, storage keys, inventory and navigation behaviour are unchanged. Refreshed the Locations script and stylesheet cache tokens.
- Static checks and owner verification in the live app, including mobile Safari, remain required.

### Campaign selector page-centering refinement — 11 December 2026

- Adjusted active campaign tab auto-centering to use the centre of the full Campaign header, rather than the narrower scroll strip to the right of the Home control. This removes the small rightward visual offset while retaining the existing swipeable tab strip, paging controls and add-campaign behaviour.
- Updated the campaign script cache token. No campaign records, session data, storage keys or selector markup changed.
- JavaScript syntax/static regression checks and owner verification in the live app, including mobile Safari, remain required.

### Campaign location inventories — 11 December 2026

- Added an optional Inventory accordion to saved campaign locations that are shops, taverns or inns, including reference entries imported from Discover with those types.
- Each campaign's saved location record owns its own optional `inventory` array within the existing `dm-companion-saved-shops-v1` store. Discover reference data and other campaigns are not modified.
- Inventory entries support item name, category, price, quantity and description; quantities can be adjusted in place and entries removed. Existing Magical Items can be selected through name suggestions, which prefill their category and description while leaving shop price and stock quantity campaign-specific.
- Existing saved records are read without migration; inventory is added only when the user adds the first item. Search also includes inventory item names.
- Added mobile-first inventory styling and refreshed the Locations script cache token. Static checks and owner testing in the live app, including mobile Safari and campaign isolation, remain required.

### Locations Discover label cleanup — 11 December 2026

- Removed the redundant “Reference Atlas” eyebrow above the current Discover heading.
- Removed the “End of reference entry” label from leaf cards; the Add to campaign action remains visible and unchanged.
- Updated the Locations JavaScript cache token so browsers load the cleaned-up card markup.
- Presentation-only change: hierarchy navigation, search, source attribution, import actions, saved locations, campaigns and storage formats are unchanged. Awaiting static checks and owner testing in the live app.

### Baldur's Gate gazetteer syntax correction — 11 December 2026

- Corrected the placement of the new Baldur's Gate gazetteer records: they now belong to the Locations Discover reference array rather than the specialist-tools configuration.
- Restored the specialist-tools array to its original three entries and retained the existing gazetteer IDs, hierarchy, descriptions and source attribution.
- The failed static regression run identified a JavaScript parse error at the first gazetteer record. The correction is committed as `c68ad15`; the Pages deployment for the preceding commit had succeeded, but the corrected build still requires a passing static check and owner testing in the live app.
- No saved-location records, campaign data, storage keys or user data were changed.

### Baldur's Gate deployment cache refresh — 11 December 2026

- Updated the Locations script cache token in the application shell so browsers request the new Baldur's Gate reference data rather than a cached copy.
- No other application shell behaviour changed.

### Baldur's Gate Discover gazetteer — 11 December 2026

- Expanded the existing Baldur’s Gate city reference into a drill-down hierarchy for the Upper City, Lower City and Outer City, with their named neighbourhoods, gates and major landmarks.
- Added source-supported taverns, inns, shops, temples, civic sites, schools, theatres, stables and other points of interest from the uploaded *Baldur's Gate: Descent into Avernus* material. Entries are concise paraphrases and retain the sourcebook attribution.
- All entries use the existing Discover reference model and import action, so they can be added to the active campaign through the existing saved-location store. No storage keys, saved user locations, campaign records or generator behaviour were changed.
- Static syntax and regression checks plus live desktop/mobile Safari testing remain to be completed; the owner must verify the deployed build in the live app.

### Locations Discover hierarchy explorer — 11 December 2026

- Replaced the flat reference-card browser with a source-attributed, drill-down atlas. The initial hierarchy starts at Faerûn and branches into the ten regional groupings described in *Forgotten Realms: Heroes of Faerûn*, then into supported realms, areas, settlements and named places.
- Added a first expanded tranche from *Forgotten Realms: Adventures in Faerûn*: Icewind Dale and the Ten-Towns, including settlement-level entries and noteworthy places such as Dinev’s Rest, Frostshrine, the Watchtower, Buried Treasure, Ewin’s Trinkets, Frozenfar Expeditions and Hook, Line, and Sinker; also added Shadowdale Town and its named landmarks/temples.
- Added breadcrumb navigation, child counts, cross-hierarchy search and Add to campaign actions at every reference level. Search results show their parent path.
- Imported reference records retain their sourcebook, stable reference ID, parent ID and full hierarchy path in additional fields while continuing to use the existing `dm-companion-saved-shops-v1` record store. Existing saved locations and shop/generator behaviour are unchanged.
- Reference summaries are concise paraphrases, not replacements for the sourcebooks. Entries are only included where the source material supports the name or description; further source extraction can extend the hierarchy.
- Updated Discover markup, scoped mobile-first styling, stylesheet cache token and documentation. GitHub Actions static regression checks passed on the implementation (`d058d9e`, run 48827649118). Live desktop/mobile Safari testing remains to be confirmed.

### Locations header and tab badge refinement — 11 December 2026

- Removed the redundant Locations title and subtitle from the Locations screen header while retaining the back-to-home control.
- Adjusted the three-tab proportions and prevented the My Locations count badge from shrinking, including narrow mobile widths.
- CSS-only presentation change plus cache-busting stylesheet reference; no JavaScript, storage keys, saved records or application behaviour changed.
- Static checks and live owner testing remain to be confirmed.

### Locations creation tools consolidation — 11 December 2026

- Removed the visible legacy “Shop stock & location generators” toggle and nested old navigation from the Create workflow.
- Moved the existing shop catalogue/stock browser, shop generator and tavern/inn creator into separate, optional accordions beneath the simple location form. This reuses the established generation and stock principles rather than duplicating generator logic.
- Preserved the original shop generator, tavern generator, catalogue stock data, save handlers and storage payloads. Saves now inherit the campaign selected in the main Create form at the moment of saving.
- The old specialist container remains hidden as a compatibility host for the remaining legacy controls; it is not visible in the Locations UI. The separate My Locations view remains the only saved-location browser.
- GitHub Actions static regression checks passed for the consolidation commit. Live Pages deployment and desktop/mobile Safari interaction remain unverified until owner testing.

### Locations world builder redesign — 11 December 2026

- Replaced the disjointed Locations landing layout with three focused destinations: Discover, Create and My Locations.
- Added a searchable/filterable reference browser with concise source-attributed entries based on the uploaded *Forgotten Realms: Heroes of Faerûn* material, including Sword Coast, the North, Vilhon Reach, Calimshan and Moonshae Isles examples.
- Added a minimal location form: name required; type, area and description are quick optional/context fields; campaign assignment defaults to the active campaign.
- Imported references and created locations are saved through the existing `dm-companion-saved-shops-v1` store, retaining compatibility with Campaign links and home badges. Existing saved data is not migrated or discarded.
- Retained the existing shop catalogue, shop/tavern generators and point-of-interest controls in an expandable specialist-tools area.
- Added `locations.js`, updated the Locations screen and section styling, and documented the module contract and manual regression steps.
- Static syntax/markup checks and CI are required; live app and mobile Safari behaviour remain unverified until owner testing.

### Manual end-to-end regression checklist — 11 December 2026

- Expanded `docs/REGRESSION_CHECKS.md` with a manual browser checklist covering home navigation and badges, feature controls and persistence, campaign-linked records, backup/restore including legacy version-1 files, and mobile Safari.
- The checklist asks the owner to record the tested build SHA and exact failing control. It is a test guide only; no application behaviour or stored data changed.

### Module contracts and event ownership — 11 December 2026

- Added `docs/MODULE_CONTRACTS.md` to record the current classic-script runtime constraints, cross-file entry points, storage-key ownership and payload shapes, and event-listener ownership rules.
- Documented the Navigation module's capture-phase home/back dispatcher separately from feature-owned controls, plus the narrow exceptions for document-level keyboard, visibility and touch listeners.
- Recorded cross-feature dependencies used by Campaign, Encounters, Players, NPCs, Locations, Spells, Loot and Random Generator. This is documentation only: no JavaScript, HTML, CSS, storage keys, data formats or user data changed.
- Added a change checklist requiring consumer searches, static checks, a passing Actions run and owner testing in the live app/mobile Safari before considering UI changes complete.

### Lightweight static regression checks — 11 December 2026

- Added `scripts/check-project.mjs`, a dependency-free Node.js check that scans project JavaScript syntax, local script references, critical script load order, duplicate HTML IDs, inline event-handler attributes and home-menu navigation contracts.
- Added a GitHub Actions workflow to run the same checks on pushes to `main` and pull requests targeting `main`. No npm dependencies, bundler or application runtime changes were introduced.
- Documented the command, coverage and limitations in `docs/REGRESSION_CHECKS.md`, and linked it from the architecture notes.
- This is static regression protection only; it does not simulate the app or replace owner testing in the live browser and mobile Safari. CI result is to be checked after the workflow runs.

### Party configuration backup and restore — 11 December 2026

- Added party configuration to newly exported version-1 backups, using the same existing storage key and the party's established `{members:[{name,level}]}` data shape. A fresh installation with no saved party exports the existing four-character, level-5 default.
- Restore now validates an optional party payload (up to 12 members, levels 1–20) and writes it through the existing transactional restore flow. The party key was already included in the rollback snapshot, so failed imports continue to restore its previous value.
- Kept backup version 1. Older version-1 backups without a party field remain valid and leave the device's current party configuration untouched rather than replacing it with defaults.
- Updated the import confirmation to make clear that party settings are restored when present. No storage keys, in-app party behaviour or existing saved data were changed.
- Static syntax and backup-flow checks completed; live export/clear/restore testing and mobile Safari verification remain with the app owner.

### Codebase architecture audit — 11 December 2026

- Reviewed the current `main` revision (`3b5bfc6`), application shell, feature scripts, storage helper, backup/restore flow, script load order and architecture notes.
- Assessment: retain the current feature-oriented architecture; no wholesale refactor or framework migration is justified. Prioritise targeted stabilisation.
- Identified a concrete backup omission: party configuration is included in the managed storage-key list and Clear All operation but is absent from backup export and restore. Flagged for the first remediation change, with backward compatibility for existing backups.
- Recorded risks around classic-script global scope, script-order dependencies, mixed event-listener ownership and the lack of an evident automated regression suite.
- Confirmed the current HTML scan found no duplicate element IDs or inline event-handler attributes. This was a static review only; browser/mobile Safari behaviour remains unverified.
- Added `docs/CODEBASE_AUDIT.md` and updated `docs/ARCHITECTURE.md`. No application code, storage keys, record formats or user data changed in this audit.
- Next step: fix and test party backup/restore, then add lightweight regression checks and document module/event contracts.

### Campaign encounter popup read-only consistency — 11 December 2026

- Changed the expanded encounter route popup from editable title/details form controls to a locked, read-only parchment information panel, matching the Long rest popup interaction.
- The panel displays the encounter title, in-world date/time and saved narrative details; when no details exist it shows “No additional details recorded.”
- The encounter marker/title still opens and closes the popup, and the separate remove control remains available. Other event types retain their existing editing controls and behaviour.
- No encounter/session records, linked IDs, storage keys or saved user data changed. Updated campaign.js and its cache token in index.html; checked JavaScript brace balance. Awaiting owner testing on desktop and mobile Safari.

### Campaign location marker and fixed route trail — 11 December 2026

- Shifted the location dot 4px left so its centre sits more closely over the dashed route line, on both desktop and narrow/mobile layouts.
- Fixed the decorative dashed route SVG to the marker row's original height (82px desktop / 76px mobile). Opening the location information slip can now expand the route container without stretching or shifting the dashed line.
- Kept the location popup stacking beneath the marker, and preserved the click dispatcher, linked-location action, independent remove control, event records, storage keys and saved user data. CSS-only change; no JavaScript changes.

## Campaign journal continuous fantasy-map margin — 11 December 2026

- Refined the Campaign session parchment's right-hand margin into a more continuous antique-atlas illustration: a repeating engraved mountain ridge, winding river, compass rose and conifer cluster.
- Replaced the previous scattered doodle composition with a coherent geographical border treatment. Artwork remains a CSS/SVG overlay behind journal content, edge-anchored and repeatable as sessions grow; no fixed-height map canvas or raster asset was introduced.
- Added a reduced-scale, lower-opacity treatment for narrow mobile screens to preserve the journal's readable central column and controls.
- CSS-only presentation change. No Campaign JavaScript, event handlers, session records, storage keys or saved user data changed. Refreshed the stylesheet cache token in index.html.
- Static source review completed; live GitHub Pages appearance and mobile Safari behaviour still require owner verification. This build is not considered tested until confirmed in the live app.


## Rendered fantasy-cartography artwork — 11 December 2026

- Added a transparent-background, sepia engraved-map PNG at `assets/campaign-map-landscape.png`, featuring a continuous mountain ridge, evergreen forests, winding river and fortified settlement.
- Replaced the earlier low-detail CSS/SVG doodle composition in the Campaign session card with the rendered image. It is layered behind the journal content, anchored to the right margin, and scaled down with reduced opacity on narrow/mobile layouts.
- No Campaign JavaScript, event handlers, session data, storage keys or saved user data changed. Updated the stylesheet cache token in index.html.
- Static regression checks should be run after commit; live appearance and mobile Safari behaviour still require owner verification. Do not treat the UI as tested until confirmed in the live app.


## Rendered map asset transfer correction — 11 December 2026

- Corrected the Campaign journal map image deployment. The previous asset blob was not the generated PNG, despite the CSS reference being committed; this caused the browser image request to fail.
- Added the actual transparent sepia map illustration as `assets/campaign-map-landscape-v2.png`. The image is a compact 260 × 447 PNG with alpha transparency, suitable for the right-margin overlay and mobile scaling.
- Updated the CSS asset URL and stylesheet cache token so browsers request the corrected file rather than retaining a failed/stale asset response.
- No Campaign JavaScript, event handlers, session records, storage keys or saved user data changed.
- GitHub static regression checks and Pages deployment must be checked for this commit. Live appearance and mobile Safari behaviour still require owner verification; do not consider the change tested until confirmed in the live app.


## Campaign map positioning and expansion stability — 11 December 2026

- Adjusted the rendered map overlay to fit within the session card's right-hand margin instead of cropping its left side.
- Replaced percentage-based height/positioning with a fixed illustration height and top/right anchoring. Expanding or collapsing journal entries no longer changes the map's scale or vertical position.
- Tuned the narrow-screen size separately so the complete artwork remains within the parchment width on mobile Safari.
- CSS and stylesheet cache token only. No JavaScript, event handlers, session records, storage keys or saved user data changed.
- Static regression checks and GitHub Pages deployment must be checked. The owner still needs to verify the final appearance and expansion behaviour in the live app; this is not considered tested until confirmed.


## Campaign journal location icons replaced with engraved illustrations — 11 December 2026

- Replaced the four small inline SVG location markers in Campaign session journals with individual transparent-background sepia ink PNG illustrations: mountain range for regions, walled town for settlements, timber-and-stone inn/building for buildings, and rune-carved standing stone for points of interest.
- The existing location-category mapping remains unchanged, including reference locations and the fallback for manually entered/unlinked places. Each image is decorative inside the existing accessible button; the button label, click/tap expansion, linked-location action and delete control remain intact.
- Increased the marker display area to 52px on desktop and 46px on narrow screens so the engraved details remain legible while preserving the journal row layout. Images are resolution-independent at their 160px source size and have transparent backgrounds.
- Added four small optimized PNG assets under `assets/`; updated Campaign renderer, scoped CSS and cache tokens. No saved location/session records, storage keys, event handlers or user data changed.
- Static JavaScript/markup checks and GitHub Pages deployment must be checked. Owner visual verification on desktop and mobile Safari remains required; the change is not considered live-tested until confirmed in the app.


## Campaign journal map repeat, hourglass spacing and handwritten text size — 11 December 2026

- Reduced the rendered map illustration area by 10% (desktop 60% to 54%; narrow-screen 74% to 66.6%). The map now repeats vertically down the available session-paper height instead of stopping after one fixed-height image.
- Added a soft parchment-coloured band that masks the bottom 30px desktop / 24px mobile of each repeated tile, leaving a visible buffer gap while allowing some paper texture to show through.
- Repositioned the Time passes hourglass using the same 10px left inset as the Long rest and Encounter symbols, removing the previous relative-position offset. The label now follows the icon's actual flex position with the existing 12px gap.
- Increased handwritten journal labels for locations, encounters, long rests and time passage from 18px to 20px on desktop, and from 16px to 18px on narrow screens. Increased weight to 800 and line height slightly; strengthened the small rest sublabel and date-transition weight.
- CSS and stylesheet cache token only. No JavaScript, event handlers, campaign/session records, storage keys or saved user data changed.
- Static regression checks and GitHub Pages deployment must be checked. Owner visual verification remains required on desktop and mobile Safari; do not treat visual changes as tested until confirmed in the live app.


## Campaign journal quest board and new-session styling — 12 December 2026

- Restyled the existing Campaign Quest Board as a carved walnut noticeboard, retaining its collapsible summary, live quest count, add-quest control and existing quest list.
- Restyled each quest as an individual warm parchment notice with a brass pin, subtle paper depth and dark brown high-contrast title text. Status seals use distinct muted green (active), gold (completed), red (failed) and slate (on hold) text treatments; expanded details, status selector and remove control remain readable on the parchment.
- Restyled the Add quest action to match the board's timber surface. Restyled New session as a dark leather-and-antique-brass action and renamed its visible label to “Begin New Session”, retaining the existing button ID, type, accessible label and event handling.
- Added narrow-screen adjustments for the noticeboard, quest notices and session action. No Campaign JavaScript, event handlers, saved campaign/session/quest records, storage keys or data formats changed.
- Updated the stylesheet cache token. Static regression checks and owner verification in the live app, including mobile Safari, remain required; the change is not considered live-tested until confirmed by the app owner.


## Campaign Quest Board finishing adjustments — 12 December 2026

- Changed the New session button label to plain “New session” text and removed the quill icon, retaining its existing ID, accessible label, styling, and click handler.
- Removed the later-added second quest pin pseudo-element. The original smaller brass pin remains, so each quest notice displays a single circular pin.
- Tightened the collapsed Quest Board outer top/bottom padding and removed the summary's inherited bottom margin only while collapsed. The expanded board layout is unaffected; mobile Safari receives the same compact treatment.
- Updated the stylesheet cache token. No Campaign JavaScript, saved quest/session records, storage keys or data formats changed.
- Automated static regression checks and owner verification in the live app, including mobile Safari, remain required. The change is not considered live-tested until confirmed by the app owner.


## Campaign journal black-ink readability pass — 12 December 2026

- Changed the free-standing journal annotations (time passage, long rest, encounters and locations) to solid black ink (#000) with larger typography: 24px desktop and 21px on narrow screens.
- Increased long-rest sublabels to 16px desktop / 15px mobile, and strengthened the date-transition line in solid black for clearer reading.
- Retained the existing handwritten font stack for now. The suggested Ballpoint Letter font is listed as personal-use-only and its licence restricts redistribution; it has not been embedded in the public repository. A separately licensed or open-licensed font can be considered in a later pass.
- CSS-only presentation change plus stylesheet cache token. No Campaign JavaScript, journal events, saved session records, storage keys or user data changed. Requires owner verification in the live app, especially mobile Safari.


## Campaign journal day-transition layout — 12 December 2026

- Simplified the day-change marker to show only the destination in-world date; the previous date and arrow are no longer displayed.
- Moved the elapsed day count onto a second line beneath the date, using a smaller, quieter italic style. The count now uses correct singular/plural wording, including “1 day passed”.
- Kept the horizontal ink rules alongside the destination date. Updated the accessible label to announce the new date and elapsed day count.
- Updated Campaign renderer, scoped CSS and stylesheet cache token. Existing event timestamps, time advancement, session records, storage keys and saved user data are unchanged.
- Requires static regression checks and owner verification in the live app, especially mobile Safari. Not considered tested until confirmed by the app owner.


## Campaign journal location type labels — 12 December 2026

- Fixed the expanded location slip incorrectly labelling every non-POI/non-tavern saved location as “Shop”.
- The journal now resolves the saved location type, including reference records, to readable labels such as City, Settlement, Region, Landmark, Building, Temple, Shop and Tavern. Unknown types fall back to a capitalised type label or generic Location rather than Shop.
- Existing location title, area, summary, notes, linked-record IDs, campaign/session records and storage data are unchanged. Updated only the Campaign location renderer and its script cache token.
- Static regression checks and owner verification in the live app, including mobile Safari, remain required.

## Campaign session row alignment and location hover stability — 12 December 2026

- Added a final, consistently scoped layout rule for every session journal entry type. All entry icons use the same fixed first column, all titles begin at the same second-column position, and trailing controls use a dedicated third column.
- Applied matching desktop and mobile geometry while retaining responsive sizing. Location title buttons now explicitly keep identical positioning, dimensions, typography flow and transform/transition behaviour across hover, focus, active and expanded states, preventing the text from shifting.
- Presentation-only CSS plus stylesheet cache-token refresh. No Campaign JavaScript, event handlers, session/event records, IDs, storage keys or saved user data changed.
- Static source review confirms the new rules are appended after earlier conflicting overrides and scoped to Campaign session journals. Live desktop and mobile Safari verification remains required; this change is not considered tested until confirmed by the app owner.


## Adventurer section tab width consistency — 12 December 2026

- Standardised every character-sheet section tab (Overview, Actions, Abilities, Inventory, Spells and Edit) to a fixed width of 10ch, with centred labels and consistent horizontal padding.
- Kept the existing horizontal scrolling behaviour for narrow screens, so all six tabs remain reachable on mobile without wrapping or compressing into uneven widths.
- CSS-only presentation change scoped to the Players/Adventurer screen. No JavaScript, tab navigation, character records, storage keys or saved user data changed. Refreshed the stylesheet cache token in index.html.
- Static source review confirms the rule is appended after existing player-navigation styles. Live desktop and mobile Safari verification remain required; this change is not considered tested until confirmed by the app owner.


## Adventurer character tab width correction — 12 December 2026

- Corrected the intended tabs: the character tabs across the top of the Adventurer workspace (character names such as Oaklead Strongjaw), not the Overview/Actions/Abilities section navigation.
- Set each character tab to a fixed 14ch footprint, with a flexible name area that truncates longer names with an ellipsis and a close control that remains visible. Existing health indicator, class accent, active state and horizontal scrolling are preserved.
- CSS-only, scoped to #playersScreen .player-tabs. No JavaScript, character data, storage keys or saved user data changed. Refreshed the stylesheet cache token in index.html.
- Static source review confirms the rules are appended after existing character-tab styling. Live desktop and mobile Safari verification remain required; this change is not considered tested until confirmed by the app owner.

## Campaign badge startup reference guard — 23 December 2026

- Fixed `refreshHomeBadges()` reading the top-level `campaignState` binding before `campaign.js` has loaded. `encounters.js` can call the badge refresh during its own initialisation, earlier in the script order, so the previous direct reference threw a `ReferenceError` and interrupted subsequent startup/actions.
- The badge refresh now checks whether `campaignState` is available before reading it and uses the stored campaign data as the fallback. Once the campaign module has loaded, the in-memory state remains preferred as before.
- No script order, campaign data, storage keys, records or saved user data changed. Static JavaScript syntax check passed for `app.js`. Refreshed the `app.js` cache token in `index.html` so browsers request the fix. Live runtime, GitHub Pages deployment and mobile Safari verification remain outstanding; the owner must test before this is considered resolved.


## Monster saving throw DC visibility — 30 December 2026

- Added a derived Spell Save DC entry to monster Combat details. The renderer first uses explicit spell save DC values in the monster's Spellcasting text; where absent, it calculates the standard DC from the stated spellcasting ability modifier and proficiency bonus. Multiple distinct explicit spell DCs are shown as “Varies” rather than incorrectly choosing one.
- Added compact “Save DC N” labels beside listed spells whose spell descriptions require a saving throw, including limited-use spells such as Command. Also labels feature descriptions that explicitly require a saving throw and inherit a Spellcasting DC from the same monster section, or use a DC stated directly in that feature.
- Existing monster source data, spell descriptions, encounter tracking, campaign records, storage keys and saved user data are unchanged. The implementation derives values at render time.
- Refreshed the stylesheet and encounters script cache token. JavaScript syntax and representative DC extraction checks are required before considering the commit complete. Live display and mobile Safari behaviour remain for owner verification; do not claim the feature is tested until confirmed in the live app.


## Monster saving throw DC script repair — 30 December 2026

- Fixed malformed literal newline escape sequences in `encounters.js` that prevented the browser from parsing the module. Corrected over-escaped regular expressions in the new spellcasting DC parsing and added the missing per-section save DC extraction used by feature rendering.
- The `SAVED_ENCOUNTERS_KEY` declaration is in `encounters.js`, which loads before `backup.js`; the backup ReferenceError was therefore a downstream consequence of the encounter module failing to parse. No backup storage keys or saved encounter data were changed.
- Validated the complete updated `encounters.js` with the JavaScript parser in V8. Live deployment and browser/mobile Safari behaviour remain for owner testing.
- The existing player binding warnings for `pEp` and `pWeight` are unrelated to this change: the current player markup has no elements with those IDs, and the binding helper explicitly skips missing optional fields.

## The Wyrmward Road solo campaign and text-led navigation — 31 December 2026
- Final runner polish avoids repeating the journey prompt in the route-choice panel and uses a standard Survival check for the ship's reef approach. Updated the JavaScript cache token accordingly.

- Added **The Wyrmward Road**, a single persistent solo-campaign entry containing ten linked Dragon Delves-inspired chapters, ordered from level 1 through level 12. The chapter display names use distinctive adventure subheadings: Redwood Watch, The Candy Cottage, Temple Invasion, Starglass Waypoint, Serpent in the Monastery, The Forbidden Vale, Cobblehook Cove, Into the Ice Caves, Braving the Rattle and Infiltrating Haskasori.
- Connected the chapters with an original recurring mysterious benefactor, the Wayfarer, and milestone level-up prompts matching the sourcebook adventure levels. The existing standalone Forbidden Vale adventure remains available; its scene graph is reused inside the campaign without altering its saved standalone record.
- Added text-led navigation nodes with compass directions, landmarks, travel-time and risk descriptions, and route-specific scenes or hazards. No player-facing map is required; route choices are stored in the existing solo progress history and lead to valid story nodes.
- Adapted the remaining sourcebook adventures for one character. Solo guidance distinguishes the three chapters specifically presented as suitable for one-character play (Baker's Doesn't, The Dragon of Najkir and A Copper for a Song) from chapters originally designed for groups of four to six. The campaign applies a homebrew Lone Champion refresh at each chapter and keeps encounters to one major hostile at a time, with non-combat or retreat routes where possible. The final Brazen Egg support is explicitly labelled homebrew.
- Added a separate `soloCampaignSeedVersion` so the campaign appears once for existing users without reseeding or overwriting their previous solo stories, deleted defaults, saved progress or the existing Forbidden Vale record.
- Updated the solo runner to show chapter, level and per-chapter step progress; added a compact mobile-friendly route-choice layout and visible level milestone notes. Updated the Stories CSS and cache tokens.
- Graph validation checked all 136 campaign steps, route targets, check branches and encounter outcomes. Static regression checks and GitHub Pages deployment must still pass; live rendering and mobile Safari behaviour remain for owner verification.

## Solo play-style preferences, manual dice and concealed outcomes — 31 December 2026

- Added persistent, device-level Solo Adventures play preferences to the existing Campaign Planner data object: **Automatic dice** (the app rolls the D20) or **Manual dice** (the player enters their physical D20 result), plus an independent **Conceal outcomes** option.
- Concealed mode hides the explicit Success/Failure label and the roll total. The player sees only the narrative result, preserving the sense of uncertainty while still receiving the scene outcome. The preference can be changed during a run and applies across Solo Adventures.
- Manual mode includes a D20 result field and an explicit Natural 20 toggle. A Natural 20 is always treated as a success regardless of the total, and receives an exceptional-success narrative with an additional scene-appropriate benefit (a story may override this with `criticalSuccessText`). Automatic mode also detects a rolled 20.
- Existing behaviour remains the default for existing users: automatic dice and visible outcomes. Previous solo progress and saved checks remain compatible; a stored roll of 20 is now displayed/resolved as an exceptional success.
- Added validation and backup/restore handling for the new preferences while preserving compatibility with older backups that do not contain them. The play-style menu appears before adventure selection and remains accessible during play. Updated Stories and backup script cache tokens and mobile-first settings/manual input styling.
- Static regression checks and live iOS Safari interaction (automatic/manual dice, Natural 20, concealed outcomes, preference persistence and backup/restore) remain to be verified. Do not consider the UI tested until checked in the live app.

## Quick Reference hazard colour — 1 January 2027

- Changed the **Hazards** category accent from green to the existing red/coral family, making hazards the clear warning category.
- Shifted **Actions** to a warm amber-orange accent so it remains visually distinct while preserving the overall category colour palette. Other category accents are unchanged.
- Updated only the Quick Reference category CSS and stylesheet cache token. No reference content, JavaScript behaviour, saved records, storage keys or backup formats changed.
- Live visual appearance and mobile Safari rendering still require owner verification.
