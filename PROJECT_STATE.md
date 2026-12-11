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
- Updated the stylesheet cache token and checked CSS brace balance. Awaiting owner testing on desktop and mobile Safari.

### Campaign location popup below-marker alignment — 11 December 2026

- Corrected the location route container from a horizontal flex layout to a block layout so its information slip stacks beneath the marker/title row, matching the Long rest popup rather than appearing alongside it.
- Matched the location slip's padding, border radius, parchment background, shadow, typography and vertical spacing to the Long rest information panel, retaining a subtle warm location accent.
- Kept the marker/title click dispatcher, independent remove control, linked-location action, event records, storage keys and saved campaign data unchanged. CSS-only behaviour/layout change; no JavaScript changes.
- Updated the stylesheet cache token. CSS brace balance checked; awaiting owner testing on desktop and mobile Safari.

### Campaign location label layout and focus refinement — 11 December 2026

- Fixed the handwritten location title being compressed by the application's global full-width button rule. The title now uses the available flex space, wraps at normal word boundaries and keeps the remove control separate.
- Explicitly disabled transitions and transforms on the title in every interaction state so hovering or pressing it cannot nudge the text. Suppressed the pointer-focus outline on the title and marker while retaining the normal keyboard-visible focus treatment.
- CSS-only layout/interaction refinement plus a stylesheet cache refresh. No Campaign JavaScript, event handlers, location records, linked IDs, storage keys or saved user data changed.
- CSS brace balance checked; awaiting owner testing on desktop and mobile Safari.

### Campaign location popup dispatch and quiet title styling — 11 December 2026

- Moved location popup handling into the existing Campaign session click dispatcher instead of stopping propagation in a separate capture-phase listener. Both the marker dot and location name now use the same delegated toggle handler.
- Always render the location information slip, including for manually entered locations that do not resolve to a saved Locations record. Linked saved locations still show their type, area, summary, campaign notes and View in Locations action.
- Removed hover/active/expanded colour, underline, shadow and tap-highlight changes from the handwritten location title; the dot also retains its appearance while pressed or expanded.
- Preserved the remove control, existing location links, campaign event records and storage keys. Updated Campaign JS/CSS cache tokens; awaiting live desktop and mobile Safari testing.

### Campaign location popup click targets — 11 December 2026

- Made both the location marker dot and its handwritten location name independent, accessible button targets for opening the same parchment information slip. Clicking either now opens or closes the details; both controls keep their expanded state in sync.
- Enlarged the dot's invisible/tappable area while keeping its visual marker centred on the dashed route, including the narrow-screen layout. Added clear hover/expanded feedback to the handwritten title.
- Kept the remove (×) control independent, retained the existing location details and “View in Locations” action, and made no changes to location records, linked IDs, campaign event data or storage keys.
- Updated `campaign.js`, `styles.css` and their cache tokens. JavaScript syntax and CSS brace balance checked; awaiting owner testing on desktop and mobile Safari.

### Long-rest text contrast and Time passed timestamp cleanup — 11 December 2026

- Darkened the Long rest handwritten label, its duration/wake-time text and the expanded rest details so they remain readable against the pale parchment surface.
- Removed the date tag from **Time passed** event timestamps. Those entries now show only the in-world clock time on the right; the handwritten date-transition annotation above the event remains the date reference. Other event types retain their existing date tags.
- Updated Campaign JS/CSS cache tokens. JavaScript syntax and CSS brace balance checked; no event data, handlers, or storage keys changed. Awaiting owner testing on desktop and mobile Safari.

### Session day transitions and new-session weather continuity — 11 December 2026

- Added a subtle, hand-inked horizontal date annotation in the session journal whenever a **Time passed** entry advances the in-world calendar to a later day. It shows the date before and after the passage; jumps longer than one day also state how many days passed. It is rendered as a parchment annotation, not a separate event card.
- New sessions now begin at the calculated end of the most recently created session and inherit that session’s latest recorded weather. The existing weather/time overview therefore appears immediately with the inherited weather and the correct in-world date/time. Later weather entries in the new session continue to take precedence.
- Preserved existing event records, campaign storage keys, session ordering and event handlers. Updated the Campaign JS/CSS cache tokens. JavaScript syntax and CSS brace balance checked; awaiting owner testing on desktop and mobile Safari.

### Quest overview status selector alignment — 11 December 2026

- Left-aligned the status dropdown in each expanded Quest Board overview card, while keeping the Remove quest action on the right for a clear two-sided layout.
- CSS-only change scoped to the Campaign screen. Quest status values, change handlers, quest records and saved data are unchanged.
- Refreshed the stylesheet cache token and checked CSS brace balance. Awaiting owner testing on desktop and mobile Safari.

### Linked NPC and Character event title protection — 11 December 2026

- When a saved NPC is selected in the session composer, the manual Minor NPC title field is explicitly hidden even if broader campaign form styles set a display value.
- For saved NPC- and Character-linked events, removed the editable Title field from the event details editor. Their displayed event title remains the linked record's name, preventing accidental renaming while still allowing Details to be edited and the linked record to be opened.
- Unlinked Minor NPC events retain their editable title field. Other event types and their title editing are unchanged. No campaign records, linked IDs, storage keys or saved data were modified.
- Updated campaign.js, styles.css and cache tokens. JavaScript syntax and CSS brace balance checked; awaiting owner testing on desktop and mobile Safari.

### Campaign selected-tab centring at both ends — 11 December 2026

- Restored invisible scroll runway before and after the campaign strip so the active campaign banner can be centred even when it is the first or last tab.
- Kept the New campaign control as the final visible item after the newest campaign. The extra space is non-interactive and does not alter campaign ordering, creation, switching or saved data.
- Reused the existing active-tab centring calculation; no JavaScript or storage changes were needed. Updated the stylesheet cache token and checked CSS brace balance.
- Awaiting owner testing on desktop and mobile Safari, especially when the first and last campaigns are selected.

### Home button outlines and scrollable campaign creation — 11 December 2026

- Removed the section-theme inset accent stripe from all workspace Home buttons and explicitly normalised the left border to one pixel, matching the other outline edges. Applies consistently across Campaign, Quick Reference, Encounters, Roll Engine, Spells, Magical Items, NPCs and Locations.
- Moved the existing New campaign control into the horizontally scrollable Campaign tab strip. Campaign tabs render in their existing creation order and the Add control is appended after the latest campaign, so it can be reached by scrolling/swiping to the end instead of taking fixed header space.
- Preserved the existing create button ID and click handler, campaign order, active-campaign centring, campaign records and storage. Updated the campaign render function only to reattach the same button after rendering tabs. Updated HTML/CSS/JS cache tokens.
- CSS brace balance and JavaScript syntax checks completed; awaiting live desktop and mobile Safari testing.

### Campaign spacing and flatter oak-plank Quest Board controls — 11 December 2026

- Standardised the vertical rhythm in the Campaign screen around the compact gap between the New session toolbar and session parchment: reduced the heading-to-content and Quest Board-to-session gaps, and removed the extra top margin on the session stack. Kept the mobile toolbar-to-session gap compact.
- Flattened only the Quest Board title plaque and Add quest button. Both retain a warm oak-plank grain and colour, but no longer use bevel-like inset highlights, drop shadows or raised gradients. The surrounding noticeboard frame and pinned parchment quest cards remain unchanged.
- CSS-only change in `styles.css`; refreshed the stylesheet cache token in `index.html`. No JavaScript, quest/session handlers, campaign data, storage keys or saved user data changed.
- Checked CSS brace balance and confirmed the change is scoped to `#campaignScreen`. Awaiting owner visual testing on desktop and mobile Safari.

### Main-menu Combat encounters label — 11 December 2026

- Renamed the main-menu card title from “Encounters” to “Combat encounters” to make the section’s purpose clearer.
- Updated the badge's accessible label to use the same wording. Kept the existing navigation target, badge data key, card description, section content, JavaScript and saved encounter data unchanged.
- No cache token change was needed because this is static HTML text. Awaiting owner testing on the live app.

### Campaign location trail, popup and editor Save flow — 11 December 2026

- Shifted the hand-drawn dashed Location route line to the right so its path meets the previously shifted location dot again; applied the same alignment on narrow/mobile layouts.
- Made the linked-location dot toggle its information slip through a dedicated capture-phase click handler on the session container. The handler updates the button's expanded state and avoids relying on the later general session click dispatcher.
- Removed the redundant Done state from Campaign editing. Opening Edit hides the Edit trigger while the details editor is open; Save persists the campaign, closes the editor and restores the Edit trigger. New-campaign setup follows the same Save-to-close flow.
- Preserved location records, linked IDs, event data, campaign storage, the Save/Delete controls and all other session interactions.
- Updated `campaign.js`, `styles.css`, `index.html` and their cache tokens. Checked handler wiring, CSS brace balance and the editor visibility states. Awaiting owner testing on desktop and mobile Safari.
 
### Swipeable campaign selector and compact add control — 11 December 2026

- Removed the previous/next campaign arrow controls from the Campaign header. Campaign tabs remain horizontally scrollable and can be swiped/dragged, with each campaign banner directly clickable to switch campaigns.
- Kept the active campaign automatically centred when the tab list is rendered or a campaign is selected. The campaign strip uses native overflow scrolling and touch handling for mobile Safari.
- Moved the add-campaign action into a fixed control at the far right of the header. On a fresh, untouched default campaign it reads “＋ New campaign”; after the campaign is renamed, used, configured, or another campaign is created, it becomes a compact square “＋” control with an accessible label and tooltip.
- Preserved campaign tab IDs, campaign switching/creation logic, active campaign persistence, saved records, storage keys and campaign data. Removed only the obsolete arrow markup and handlers.
- Updated `index.html`, `campaign.js`, `styles.css` and their cache tokens. Checked unique add-button ID, removed arrow references, event-handler wiring and CSS brace balance. Awaiting owner testing on desktop and mobile Safari.
 
### Campaign details Save action and divider removal — 11 December 2026

- Removed the horizontal divider above the Campaign details editor so the form sits cleanly within its existing panel.
- Added a **Save** button immediately to the left of **Delete campaign**. Save commits the current campaign state through the existing save routine, closes the editor and restores the separate Edit control to its closed state.
- Kept the existing live-save behaviour for campaign name and calendar changes, and retained the existing delete confirmation/disabled behaviour. No campaign data model, storage keys or saved records changed.
- Added compact two-column button styling for mobile. Updated `index.html`, `styles.css`, `campaign.js` and their cache tokens. Awaiting owner testing on desktop and mobile Safari.

### Campaign tabs moved into the header — 11 December 2026

- Moved the campaign banner strip into the top Campaign header, between the Back to menu control and the previous/next arrows, replacing the separate tab row.
- The active campaign banner is wider and is brought towards the centre of the available strip when campaigns render or switch. Existing arrow buttons continue to scroll through the campaign list.
- Added soft left/right edge fades so banner tabs blend away before reaching the home and arrow controls; tuned spacing and active-banner sizing for narrow screens.
- Preserved the campaign tab container ID, arrow IDs, click handlers, campaign switching/creation, saved campaign data and storage. Updated `index.html`, `styles.css`, `campaign.js` and their cache tokens. Awaiting owner testing on desktop and mobile Safari.

### Campaign arrows restored to top-right header — 11 December 2026

- Moved the previous/next campaign arrows from the campaign-tab row back into the top header, aligned at the far right opposite the back-to-menu control.
- Kept the campaign tabs on their own row and preserved the New session left / Edit right toolbar above the sessions.
- Retained the gold enabled-arrow outline and text accent, with the disabled state muted.
- Existing arrow IDs and campaign navigation handlers are unchanged; no campaign/session data or storage changed. Updated `index.html`, appended scoped responsive CSS and refreshed the stylesheet cache token. CSS brace balance and unique arrow IDs checked; awaiting live desktop/mobile Safari testing.

### Campaign header, tab navigation and session action layout — 11 December 2026

- Simplified the top Campaign header to the back-to-menu control only.
- Moved the previous/next campaign arrows to the right side of the campaign tab strip, keeping the tab strip flexible and horizontally scrollable.
- Rebalanced the session toolbar: **New session** is left-aligned and the existing **Edit** button is right-aligned immediately above the session list.
- Changed the enabled campaign-arrow outline and text accent from green to gold; disabled arrows retain their muted treatment.
- Preserved existing element IDs and event handlers for campaign switching, session creation and campaign editing. No campaign/session records, storage keys or saved user data changed.
- Updated `index.html` and `styles.css`, refreshed the stylesheet cache token and checked CSS brace balance and unique Edit button ID. Awaiting owner visual testing on desktop and mobile Safari.

### Campaign location marker horizontal refinement — 11 December 2026

- Shifted only the Location marker dot and its associated information slip 10px farther right, refining their alignment with the handwritten location title.
- Left the vertical route trail, Encounter swords, Long rest campfire, their information slips, delete control, event interactions and saved campaign data unchanged.
- Applied the adjustment on desktop and mobile. CSS-only update in `styles.css`; refreshed the stylesheet cache token in `index.html`.
- Awaiting owner visual testing in the live app, including mobile Safari.

### Campaign session journal marker left alignment — 11 December 2026

- Shifted the Location route marker, Encounter crossed swords and Long rest campfire from their previous centred/right-offset positions to a consistent left inset, visually matching the icon position inside the coloured session event cards.
- Aligned the associated detail slips to the same left inset so the expanded content follows the marker position. Kept the location delete control right-aligned.
- Applied the same layout on narrow/mobile screens; no event rendering logic, click targets, campaign data or storage formats changed.
- CSS-only layout update in `styles.css`; refreshed the stylesheet cache token in `index.html`. Awaiting owner visual testing in the live app, including mobile Safari.

### Campaign encounter and long-rest popup alignment — 11 December 2026

- Moved the Encounter information slip farther left to make better use of the available session parchment width. Applied the same left alignment to Long rest information slips on desktop and mobile.
- Made the entire Long rest icon-and-label row clickable, matching Encounter; added keyboard Enter/Space activation and kept the nested remove control independent.
- Removed button-style focus/active outlines from the Long rest marker interaction while retaining its visible hover/expanded feedback.
- Existing encounter/rest event records, event IDs, durations, wake-up calculations, delete behaviour, storage keys and saved user data are unchanged.
- Updated `campaign.js`, `styles.css` and the stylesheet cache token in `index.html`. Awaiting owner testing on the live app, including mobile Safari.

### Campaign encounter inline editing refinement — 11 December 2026

- Keyboard activation for the whole encounter row ignores the nested delete button, so Enter/Space on the delete control continues to perform only its own action.

- Made the entire encounter icon/title row the click/tap target for opening its details, while keeping the delete control independent. Added Enter/Space keyboard activation and removed the icon's button focus/active outline behaviour.
- Moved the encounter detail panel left to align with the start of the icon/title row on desktop and mobile.
- Removed the repeated encounter heading and the separate “Edit encounter” button. The popup now opens directly into the editable Title and Details fields.
- Title edits update the handwritten label beside the swords immediately while persisting through the existing campaign save flow. Details continue to save through the existing event-field handler.
- Existing event IDs, saved encounter data and delete behaviour are unchanged. Updated `campaign.js`, scoped CSS and its cache token in `index.html`; awaiting owner testing on live app and mobile Safari.

### Campaign long-rest campfire markers — 11 December 2026

- Replaced standard Long rest journal cards with a parchment-style ink campfire marker, positioned to match the right-shifted Location and Encounter markers. The marker displays the rest duration and calculated wake-up time; the delete control remains right-aligned.
- Clicking the campfire opens a compact parchment slip showing the in-world date, rest duration, wake-up time and any recorded details. The existing long-rest composer now includes an optional Details field so the DM can record dreams, watches, interruptions or other events.
- Wake-up time is calculated from the event's existing `atMinute` and `advanceMinutes` values. Existing rest events and their duration/time data are preserved; no storage keys or event formats changed. Older entries without notes show a neutral empty-state message.
- Updated `campaign.js`, `styles.css` and the campaign script cache token. JavaScript syntax and CSS brace balance checked; awaiting owner testing on the live app, including mobile Safari and older long-rest entries.

### Campaign crossed-swords icon correction — 11 December 2026

- Replaced the previous abstract crossed-chevron silhouette after owner feedback that it did not read clearly as two swords.
- Redrew the icon as two complete crossed swords, each with a pointed blade, visible crossguard, wrapped grip and pommel. Retained the crimson ink colour, parchment treatment, responsive right-shifted placement and existing click target.
- No encounter popup, edit/delete behaviour, event records, storage keys or saved user data changed. Updated `campaign.js` and its cache token in `index.html`.
- JavaScript syntax checked successfully; awaiting owner visual testing on the live app, including mobile Safari.

### Campaign encounter symbol artwork and alignment — 11 December 2026

- Replaced the thin crossed-line encounter glyph with a solid crossed-swords silhouette, closer to the supplied reference image and retaining the restrained crimson ink colour.
- Shifted the encounter symbol and handwritten title right to match the Location marker's responsive alignment (20% on wider layouts, 17% on narrow screens). The remove control remains at the far right.
- Aligned the encounter information slip with the shifted symbol/title group. Existing click-to-open, edit, delete behaviour and saved encounter data remain unchanged.
- Updated `campaign.js`, `styles.css` and the campaign script cache token. JavaScript syntax and CSS brace balance checked; awaiting owner visual testing on the live app, including mobile Safari.

### Campaign encounter ink markers — 11 December 2026

- Replaced the standard Encounter journal entry card with a parchment-style crossed-swords marker based on the supplied reference image. The swords use a restrained deep red ink treatment to distinguish encounters from the brown Location route markers.
- Clicking the swords opens a compact parchment slip showing the encounter title, in-world date/time and what happened (including legacy summary/details text). The slip includes an Edit encounter control so existing title/details editing remains available; the remove control stays right-aligned on the marker row.
- Existing encounter records, timestamps, event IDs, saved data and storage formats are preserved. Updated only encounter rendering/interaction, scoped CSS and the campaign script cache token.
- JavaScript syntax and CSS brace balance checked; awaiting owner testing on the live app, including mobile Safari and legacy encounter entries.

### Campaign location marker delete alignment — 11 December 2026

- Anchored the Location marker remove (×) control to the far right of the marker row, independent of the location title length or wrapping. The title now flexes to occupy the available space while the remove control retains a fixed-width, non-shrinking position.
- Removed the extra right-side inset from the route row so the control aligns consistently with the session content edge on desktop and narrow mobile layouts.
- CSS-only change in `styles.css`; refreshed the stylesheet cache token in `index.html`. No JavaScript, marker click/delete behaviour, campaign event data, storage keys or saved user data changed.
- Awaiting owner visual testing on the live app, especially long location names and mobile Safari.

### Campaign NPC and Character event identity fields — 11 December 2026

- Removed the editable Title field from the Character event composer. The selected saved character's name is now always used as the event title, preventing a manually entered title from replacing the character's identity.
- In the NPC event composer, the optional free-text title is now labelled **Minor NPC** and is intended for an NPC who is not in the saved NPC list. Selecting a saved NPC hides that field immediately; clearing the selection shows it again.
- Saving a linked NPC always uses the saved NPC's name as the event title. Saving without a selected NPC uses the entered Minor NPC name, or the fallback label “Minor NPC”.
- Existing event records and saved NPC/character data are unchanged. Updated only the session composer and event title selection logic, plus the campaign script cache token.
- JavaScript syntax checked successfully. Awaiting owner testing on the live app, including mobile Safari and both selected/unselected NPC paths.

### Campaign journal duplicate timestamp reduction — 11 December 2026

- Session journal events now display their in-world date/time only once across a run of consecutive timed events that share the same in-world minute. The timestamp appears on the newest visible event in that group; subsequent entries at the same time omit it.
- Location route markers remain untimestamped and are ignored when determining whether a timed event needs a timestamp, so a location marker does not suppress the timestamp for the next ordinary event.
- A timestamp reappears as soon as the in-world minute changes. This is a render-only presentation change: event order, `atMinute` values, clock calculations, saved records, storage keys and backup data are unchanged.
- Updated `campaign.js` and its cache token in `index.html`. JavaScript syntax checked successfully; awaiting owner testing on the live app, including mobile Safari.

### Campaign session location marker spacing — 11 December 2026

- Removed the in-world time/date stamp from the decorative session location route markers; the session chronology remains represented by their position in the journal.
- Shifted the wavy trail and dot from the centre to the left (20% on wider layouts, 17% on narrow screens), giving long handwritten location names substantially more horizontal room.
- Moved the linked-location information slip to align with the new marker position. Existing saved location details, title selection, click behaviour, delete action, and event data remain unchanged.
- Refreshed the campaign script cache token. JavaScript syntax and CSS brace balance checked; awaiting owner testing on the live app, including mobile Safari.

### Campaign session location journey markers — 11 December 2026

- Replaced newly rendered session journal Location cards with slim hand-drawn route annotations: a vertical irregular dashed ink trail, central clickable dot for linked saved locations, handwritten-style location title and compact in-world timestamp.
- Simplified the Location composer to a saved-location selector plus a single Location title field. Selecting a saved location auto-fills that title; it can still be edited. New location events store no separate details text.
- Clicking a linked location dot expands a parchment information slip using the saved Locations record (type, area, summary and notes), with a link to open the full saved record. Manually typed locations remain decorative route markers without a details pop-up.
- Existing event records, linked IDs, campaign/session storage keys and other event categories are preserved. Legacy Location events render as route markers and retain their stored details without exposing a details editor.
- Added responsive styling and a new campaign.js cache token. JavaScript syntax checked successfully. Awaiting owner testing on the live app, especially location selection, linked details, deleting a route marker and mobile Safari.

### First campaign tab banner — 11 December 2026

- Changed the first campaign tab banner to a rich crimson red in its normal, hover and active states.
- Added a higher-specificity override to beat the earlier nth-child palette rule that was forcing the first tab back to a muted purple tone.
- Preserved the gold active outline, tab labels, other tab colours, layout and campaign behaviour. CSS-only; no campaign data or storage changed.
- Refreshed the stylesheet cache token. Awaiting owner visual testing on the live app, including mobile Safari.

### Campaign Location and Long rest journal card styling — 11 December 2026

- Added dedicated category styling for `location` and `rest` journal entries, addressing the actual entry cards rather than only their text inputs.
- Both collapsed and expanded cards now retain a muted category-tinted parchment surface: map/parchment brown for Location and soft purple for Long rest. Their summary headers are transparent so the bright ivory overlay no longer washes out the card colour.
- Matched the left icon tile to each category palette in both states. Existing typography, entry content, layout, JavaScript, campaign data and storage are unchanged.
- Refreshed the stylesheet cache token. Awaiting owner visual testing on the live app, including mobile Safari.

### Campaign journal Location and Long rest edit-field contrast — 11 December 2026

- Follow-up to the earlier composer-only adjustment: the screenshot showed the bright fields were the expanded journal entry edit textareas, not the add-entry composer controls.
- Reduced the opaque cream fill on expanded journal entry fields (including Location and Long rest) to a translucent warm parchment tint so the session paper texture/colour shows through and the fields sit closer to the other entry treatments.
- Left text colour, border, sizing, autosizing, saved content, JavaScript and campaign behaviour unchanged. Refreshed the stylesheet cache token.
- Awaiting owner confirmation on the live app, including mobile Safari.

### Campaign Location and Long rest composer field tone — 11 December 2026

- Matched the background of controls in the session Location and Long rest composers to the softer parchment tint already used by other session journal fields, removing the noticeably bright cream/white appearance.
- Applied the same treatment to all controls in the session composer slot, keeping text contrast, borders, sizing, layout and existing behaviour unchanged.
- CSS-only change in `styles.css`; refreshed the stylesheet cache token in `index.html`. No JavaScript, campaign/session data, storage keys or saved user data changed.
- Awaiting owner visual testing on the live app, especially Location details and Long rest selectors on mobile Safari.

# Dungeon Master's Toolkit — Project State

Last updated: 11 December 2026  
Repository: https://github.com/hepburn4d/Monster-App  
Live app: https://hepburn4d.github.io/Monster-App/  
Primary branch: `main`
### Campaign atmosphere top alignment — 11 December 2026

- Top-aligned the weather status/icon group with the in-world period and time row, so the three elements begin at a consistent vertical position in the session atmosphere strip.
- Kept the existing two-row time/date layout, colour transitions, typography, responsive sizing and campaign data unchanged. CSS-only adjustment; refreshed the stylesheet cache token.
- Awaiting owner visual testing on the live app, especially on mobile Safari.

### Campaign atmosphere period and tenday labels — 11 December 2026

- Moved the in-world period label (Dawn, Daylight, Dusk or Night) out from beneath the weather description and placed it immediately to the left of the displayed in-world time.
- Added the Forgotten Realms-style tenday weekday to the left of the campaign date: Firstday through Tenthday.
- The weekday advances with the session's in-game day counter and uses the campaign's chosen start date as Firstday, so time passed and long rests continue the sequence. This is a campaign-relative weekday because the app does not store a canonical weekday for the selected start date.
- Kept the existing weather title, date, clock, dynamic atmosphere colours and saved campaign data. Updated only the session display markup/CSS and the campaign script cache token.
- Awaiting owner visual testing on the live app, especially the compact layout on mobile Safari.

### Campaign session straight parchment edges — 11 December 2026

- Removed the irregular polygon clipping from the outer session paper and its inner texture layer, replacing it with consistent, straight edges and a subtle uniform corner radius.
- Retained the existing parchment texture, warm shading, borders, shadows, session content, responsive layout and all campaign behaviour.
- CSS-only change; no JavaScript, campaign/session records, storage keys or saved user data changed. Refreshed the stylesheet cache token in `index.html`.
- Awaiting owner visual testing on the live app, especially long sessions and mobile Safari.

### Campaign atmosphere weather text contrast — 11 December 2026

- Kept the weather title and period label fixed in dark ink on the parchment side of the atmosphere strip.
- Only the time/date text on the changing colour side adapts between dark and light text for contrast. No campaign JavaScript, clock logic or saved data changed.
- Updated the stylesheet cache token. Awaiting owner confirmation on the live app, including mobile Safari.

### Campaign session time-of-day atmosphere — 11 December 2026

- Added a continuous in-game-time colour wash to the right side of the session weather/time strip, moving through twilight blue, dawn rose, morning light, midday sky blue, afternoon blue, sunset amber/orange and dusk purple.
- The palette interpolates between time anchors using the session's displayed in-world clock (including time advanced by journal actions and long rests); the weather side retains its parchment treatment.
- Time/date text switches between dark ink and warm ivory based on the interpolated colour brightness. CSS transitions soften changes, with reduced-motion preferences respected.
- No campaign storage keys, saved records, weather selection or clock behaviour changed. Updated CSS and campaign script cache tokens. Awaiting owner visual testing on the live app, especially on mobile Safari.

### Campaign journal ribbon palette — 11 December 2026

- Reassigned Weather entries to the existing Campaign Note blue.
- Changed Campaign Note to a subtle parchment brown, Loot to a richer golden tone, Character to a dark forest green, NPC to a lighter complementary green, and Location to a muted map/parchment brown.
- Applied the category colours consistently to the ribbon in both collapsed and expanded entry states, including the matching category edge accent. Existing event data, markup generation, storage keys and behaviour are unchanged.
- Refreshed the stylesheet cache token in `index.html`. Awaiting owner visual testing on the live app, especially on mobile Safari.

### Campaign journal composer parchment tone — 11 December 2026

- Reduced the bright cream background on controls inside Campaign session entry composers, including the Location and Long rest forms, to a warmer, slightly deeper parchment tone.
- Added a very subtle inset shading to distinguish the fields from the surrounding parchment panel while retaining dark readable text, existing borders, placeholders, sizing and mobile layout.
- Applied the shared composer-control treatment consistently across session entry forms; no JavaScript, event handling, saved campaign data, storage keys or backup formats changed.
- Updated `styles.css``, refreshed the stylesheet cache token in `index.html`, and committed directly to `main`. Awaiting owner visual testing on the live app, especially on mobile Safari.


### Campaign journal entry simplification — 11 December 2026

- Standardised the session journal's expanded event editor around two descriptive fields: **Title** and **Details**. The old separate Summary field is no longer shown.
- Updated all ordinary Add entry composers (Encounter, Location, NPC, Character, Magical item, Loot, Weather, Quest and Note) to use Title and Details. Saved-record selectors and weather selection remain as linking/title controls; quest status, timestamps, event category, and the separate time-advance/long-rest controls are preserved.
- Removed the optional elapsed-hours field from ordinary event composers; elapsed time continues to be recorded through the dedicated Time passed and Long rest actions.
- Collapsed journal previews now derive solely from Details, showing up to 12 words followed by an ellipsis when more text exists.
- Existing events are backward-compatible: legacy Summary and Details values are combined for display in the new Details field; legacy Note summaries become their titles. Legacy weather category and encounter roster/outcome information are retained in the combined Details text.
- New and edited events write to the existing title/details properties; legacy summary data is cleared when Details is edited. Quest-board and session-event synchronisation remains in place. No storage keys or backup formats changed.
- Updated `campaign.js` and refreshed its script cache token in `index.html`. JavaScript syntax checked successfully. Awaiting owner testing on the live app, particularly older entries of each category, saved-record links, quest synchronisation, and time/rest actions on mobile Safari.


### Campaign Quest Board simplification — 11 December 2026

- Simplified creating and editing Quest Board entries to two text fields: **Title** and **Details**.
- Kept the existing quest status selector and remove action; these remain separate management controls rather than extra quest-description fields.
- Simplified the session **Add entry → Quest** composer to a title and details field. The optional link to an existing quest remains available.
- Existing quests are preserved. Older Objective, Reward and Clues/notes values are displayed together in the new Details field; new edits save to an additive `details` property without deleting legacy values.
- Kept quest/session links and status synchronisation intact. No storage keys or backup formats changed.
- Updated `campaign.js` and `index.html`; refreshed the stylesheet cache token. JavaScript syntax checked successfully. Awaiting owner testing on the live app, especially editing older quests and adding quests from both the Quest Board and session timeline.


This document is the handover point for future development conversations. Read it before making code changes, then update it whenever a feature, important design decision, known issue, or development convention changes.

## 1. Development rules

These are the working rules agreed with the project owner:

1. **Commit directly to `main`** so changes can be tested on the normal GitHub Pages site from an iPhone.
2. Do not create pull requests, switch branches, or merge PRs unless explicitly requested.
3. Make small, focused changes where possible. Avoid broad rewrites of working sections.
4. Preserve existing user data and browser-storage formats. Treat migrations and storage-key changes as high risk.
5. Check the surrounding code and script load order before editing. This is a single-page app made from multiple classic JavaScript files, so top-level `const`/`let` declarations share a global lexical scope. Duplicate top-level declarations can prevent a script from parsing and stop later features from initialising.
6. After edits, inspect the complete changed file and verify the commit is on `main`. Do not claim a fix is confirmed until the owner has tested it in the live app.
7. Prioritise mobile Safari/iPhone behaviour and responsive layouts.
8. Keep the existing visual language: dark fantasy styling, warm/gold typography, section-specific accent colours, restrained red treatment for Encounters, and subtle rather than overpowering colour.
9. Do not remove, rename, or redesign features unless requested. Ask before making a product/design decision that changes established behaviour.
10. Allow GitHub Pages a short time to deploy before asking the owner to test. If an old version persists, suggest a hard refresh or private tab before assuming the code change failed.

## 2. Application overview

The application is a browser-based Dungeon Master toolkit for D&D. It is currently a single-page application with the main HTML and embedded data in `index.html`, styles in `styles.css`, and feature logic split across JavaScript files.

The app is hosted using GitHub Pages. The owner primarily tests using the live site on an iPhone.

### Main sections currently present

- **Campaign** — campaign journal, multiple campaigns, sessions, quests/goals, session events and in-world clock/calendar.
- **Quick Reference** — grouped rules reference.
- **Encounters** — monster selection, encounter difficulty/XP budgeting, combat tracking, hit points, conditions, and saved encounters.
- **Random Generator** — random generation tools, including treasure/loot and other DM prompts.
- **Magical Items** — searchable item library, rarity/type/attunement filters, favourites and random selection.
- **Spells** — searchable spell reference and collections/favourites.
- **Players** — player character records, character details, HP tracking, abilities, inventory/equipment, spells and related actions.
- **Locations** — saved shops and other campaign locations.
- **NPCs** — random/custom NPC creation, saved NPCs, notes and campaign visibility.

There are also backup/import/export tools and placeholder/navigation infrastructure.

## 3. Code layout and load order

Current script order in `index.html` (keep dependencies in mind):

1. `spells-data.js`
2. `faerun-data.js` (supplemental Forgotten Realms data and spells)
3. `magic-items-data.js`
4. `shops-data.js`
5. `core/storage.js`
6. `app.js`
7. `quick-reference.js`
8. `encounters.js`
9. `players.js`
11. `shops.js`
12. `loot.js`
13. `random-generator.js`
14. `npcs.js`
15. `spells.js`
16. `magic-items.js`
17. `campaign.js`
18. `backup.js`
19. `navigation.js`

Key files:

| File | Responsibility |
|---|---|
| `index.html` | Main page structure, home menu, screen markup, embedded monster data and script references |
| `styles.css` | Global styles, responsive layouts and section themes |
| `app.js` | Shared app helpers, screen switching and home-screen badge/description refresh |
| `navigation.js` | Central delegated handling for menu cards and back-to-home controls |
| `core/storage.js` | Shared browser storage wrapper (`DMStorage`) |
| `encounters.js` | Monster/encounter UI, combat state and encounter difficulty calculations |
| `players.js` | Player character management |
| `campaign.js` | Campaigns, sessions, quests, calendar and campaign clock |
| `npcs.js` | NPC generation and saved NPC library |
| `shops.js` | Locations/shops library |
| `spells.js` | Spell browser and favourites/collections |
| `magic-items.js` | Magical item browser and favourites |
| `loot.js` | Loot and treasure generation |
| `random-generator.js` | Other random generation tools |
| `quick-reference.js` | Quick rules reference |
| `faerun-data.js` | Forgotten Realms supplemental data |
| `backup.js` | Backup and restore functionality |

The app uses classic script tags rather than JavaScript modules. **Important:** top-level `const` and `let` declarations in these files share the same global lexical environment. Use distinctive names for top-level declarations; do not reuse generic names such as `saved`, `stored`, `types`, `list`, or `result` without checking every other loaded script. Function-local declarations are safe to reuse.

## 4. Navigation and screen IDs

The shared screen-switching function is in `app.js`:

- `homeScreen`
- `monsterScreen`
- `placeholderScreen`
- `spellScreen`
- `itemsScreen`
- `shopsScreen`
- `npcScreen`
- `lootScreen`
- `quickReferenceScreen`
- `campaignScreen`
- `playersScreen`

Home menu buttons use `data-screen` values such as `campaign`, `items`, `npcs`, and `players`. `navigation.js` delegates clicks and calls each section's opening function where one exists. Prefer the feature's opening function over directly showing its screen: opening functions may refresh data, populate filters, or reset the selected sub-view.

Known global opening functions include:
- `window.openCampaignScreen()`
- `window.openNpcScreen()`
- `window.openPlayer()`
- `window.openItemScreen()`
- `window.openSpellScreen()`
- `window.openShopScreen()`
- `window.openLootScreen()`
- `window.openQuickReference()`

The central back controls use `#menuToggle` and `[data-back-home]`.

## 5. Persistence and data safety

The app stores user data in browser storage through `DMStorage`. Some known storage keys:

- Campaign journal: `dm-companion-campaign-journal-v1`
- Player library: `dm-companion-player-library-v1`
- NPC library: `dm-companion-npc-library-v1`
- Magical item preferences: `dm-companion-magic-item-library-v1`

Other feature keys are defined in their respective JavaScript files. Before changing any key or stored object shape:
- inspect the current read/write logic;
- preserve compatibility with existing records;
- provide a migration or backwards-compatible read path if required;
- never clear a user's local storage as a debugging shortcut.

The backup feature is intended to export and restore campaign-related app data. Test backup/restore after any changes to stored data structures.

## 6. Current known work and recent changes

### Campaign event timestamp order — 10 December 2026

- Reordered the timestamp in each Campaign session entry so the in-world time appears above the date.
- Kept the existing right-aligned, compact timestamp styling and mobile layout; no event data or storage changes.
- Awaiting owner confirmation in the live app.

### Campaign notes mobile editing refinement — 10 December 2026

- Simplified new Campaign note entries to two fields: **Summary** and **Details**. The optional elapsed-hours field is hidden for ordinary notes.
- In the session timeline, a note's Summary is now its heading and Details supplies the compact preview. The expanded editor no longer shows a redundant Title field for notes.
- Summary and Details remain in the existing `summary` and `details` properties. Existing note titles and all other event types remain preserved; no storage keys or event schemas changed.
- Added auto-growing textareas for expanded journal entries, with a taller, readable Details area and no nested scrolling. The behaviour is designed for mobile Safari.
- Awaiting owner testing on the live app, including editing older notes and longer multi-paragraph details.

### Campaign journal entry colour consistency — 10 December 2026

- Fixed the expanded-entry styling so opening a journal entry no longer replaces its category icon panel with a generic purple rail. Category colours now remain consistent between collapsed and expanded states.
- Added the missing Character category styling using the same muted green family as the existing NPC green treatment, including its icon panel and expanded state.
- No JavaScript, event data, character data, storage keys or existing journal entries were changed. Updated the stylesheet cache token in `index.html`.
- Awaiting owner testing on the live app, including mobile Safari.



### Campaign character journal entries — 10 December 2026

- Replaced the **Magical item** choice in each session's **Add entry** menu with **Character**.
- The Character composer lists saved player characters visible in the active campaign and requires one to be selected, then records a free-text character note in the session journal.
- Entries retain the selected character ID and name, show the note in the session preview, and provide a link back to the character sheet when expanded.
- Added a small read-only bridge from `players.js` to `campaign.js`; it reads the existing player library and respects the existing multi-campaign visibility rules. No character storage key or character record format changed.
- Existing Magical item entries remain readable; no existing campaign entries or user data are deleted. Updated script cache tokens in `index.html`.
- Awaiting owner testing on the live app, including mobile Safari and switching between campaigns.



### Loot Generator add-to-campaign action — 10 December 2026

- Changed the **Add to campaign** buttons on generated monster loot and CR-based loot to add the selected result directly to the latest session of the active campaign.
- The action now creates a normal campaign loot entry using the generated title and full loot details, without opening an editor in the hidden Campaign screen or requiring a second save step.
- Buttons show **Added to campaign** after a successful add and ignore repeat taps, preventing accidental duplicate entries. If there is no session, the existing prompt to create one is retained.
- No storage keys or saved data formats changed. Awaiting owner testing on the live app, including mobile Safari.


### Compact NPC and Encounter session previews — 10 December 2026

- Simplified collapsed NPC previews to show the interaction note when present, otherwise only the first two concise profile descriptors (typically ancestry and occupation). Background and secret details remain in the expanded editor.
- Simplified collapsed Encounter previews to show the outcome note when present, otherwise a compact monster roster with challenge ratings removed and additional monster types represented by a short “+N more” suffix. The collapsed title is now simply “Encounter”; the full roster remains in the expanded details.
- Limited event preview text to two lines so long notes cannot dominate the session card. Existing saved event data and expanded editing remain intact.
- Awaiting owner testing on the live app, including mobile Safari.


### Campaign entry live title and summary previews — 10 December 2026

- Updated the session-entry editor so its collapsed title and summary preview refresh immediately while the user types, rather than waiting for the Campaign section to be reopened or rerendered.
- The preview follows the same fallback order as the rendered entry: summary, then additional details, then the entry-kind label. Quest status styling is retained.
- Existing campaign event objects, save behaviour, storage keys and quest synchronisation are unchanged. Awaiting owner testing on the live app, including mobile Safari.


### Player character campaign assignment — 10 December 2026
- Updated the main-menu Characters badge to count only characters assigned to the active campaign, using the same multi-campaign visibility helper as the Players section. The count refreshes when the main menu is shown, including after returning from editing or switching campaigns.


- Added a Campaign assignment dropdown to the character Edit section. A character can be assigned to **All campaigns** or to multiple individually selected campaigns.
- Character tabs and the visible Players workspace now follow the active campaign, matching the existing campaign-scoped behaviour used by NPCs and Locations. Characters assigned to multiple campaigns appear in each; legacy characters without an assignment remain visible in all campaigns.
- Assignment is stored as an additive `campaignIds` field in the existing player record. Existing character data, inventory, spells, feats and other fields are preserved; no storage key or backup format was replaced.
- The assignment picker uses touch-friendly checkboxes for mobile Safari. No campaign or character data is deleted when changing scope.
- Awaiting owner testing on the live app, including switching campaigns and assigning one character to multiple campaigns.

### Campaign selector and sessions toolbar refinement — 10 December 2026

- Changed the enabled left/right campaign-scroll arrows from green to a muted antique-gold/yellow treatment that matches the Campaign section.
- Removed the redundant **Sessions** heading above the session list; the **＋ New session** control remains in the same toolbar, aligned to the right.
- Gave the first campaign tab a rich crimson treatment, including a matching active state, while leaving the remaining campaign tabs and campaign switching behaviour unchanged.
- CSS/markup only. No JavaScript, campaign records, session records, or browser-storage formats changed. Awaiting owner testing on the live app, including mobile Safari.

### Expanded session entry category rail — 10 December 2026

- When a campaign session entry is expanded, its original category colour now continues down the full left edge of the open card.
- The expanded rail uses the same original category colour gradients and icon contrast as the closed entry tag; the softer pastel treatment has been removed.
- No session data, markup generation, or JavaScript behaviour changed. The mobile rail width and edit-content inset remain responsive.
- Awaiting owner testing on the live GitHub Pages app.




### Session creation control moved above the parchment cards — 10 December 2026

- Replaced the protruding folder-tab treatment for **＋ New session** with a dedicated toolbar directly above the session cards.
- The toolbar places a clear **Sessions** heading on the left and a compact antique-gold **＋ New session** button on the right, visually separate from the parchment card stack.
- Preserved the existing `newCampaignSession` element ID, click handler, session creation validation, animation, and browser-storage data. No JavaScript or saved data format changed.
- Responsive spacing and button sizing are included for mobile Safari; keyboard focus remains visible.
- Awaiting owner testing on the live GitHub Pages app.

### Quick D20 final rotation alignment — 10 December 2026

- Corrected the spin-angle calculation in `loot.js`: the animation now uses an integer number of full turns (four, five or six) plus the existing 7-degree resting angle.
- This ensures the final keyframe angle exactly matches the static resting transform, preventing the anti-clockwise snap-back caused by ending at a fractional rotation.
- The prior animation-end event timing fix remains in place. Spin direction, deceleration, bounce, and overall duration are otherwise unchanged.
- Awaiting owner testing on the live app, especially on mobile Safari.


### Quick D20 animation finish alignment — 10 December 2026

- Changed the home-screen D20 roll completion from a fixed 1,080 ms timeout to the actual `animationend` event for `quick-d20-spin-bounce`.
- This prevents the JavaScript from removing the rolling class just before the final CSS animation frame is painted, which could produce a tiny reverse snap as the die returned to its resting transform.
- The spin direction, duration, deceleration, bounce, and resting angle are unchanged. Reduced-motion behaviour is unchanged.
- Awaiting owner testing on the live app, especially on mobile Safari.


### Settings and clear app data — 9 December 2026

- Renamed the home-screen **Campaign data backup** panel to **Settings**, retaining the existing export and import backup controls.
- Added a clearly separated **Clear all app data** action with a native confirmation warning explaining that deletion is permanent and recommending an export first.
- Clearing removes only the toolkit's known browser-storage keys: campaign journal, player library, saved locations, NPC library, spell collections, magical-item favourites, recent monsters, saved encounters and party configuration. It does not clear unrelated browser storage or site data.
- On successful deletion the app reloads, allowing the normal startup flow to initialise a fresh empty campaign. No storage formats or existing backup/import behaviour changed.
- Awaiting owner testing on the live app, including confirmation cancel/success paths and mobile Safari.


### Latest changes on `main` — 9 December 2026

### Circle Magic Quick Reference — 9 December 2026

- Added a collapsed-by-default **Circle Magic** group to the existing Quick Reference renderer, using the same searchable expandable-entry style as the other rules groups.
- Summarises eligibility, primary and secondary caster requirements, initiating/completing the casting, failure, all six options (Augment, Distribute, Expand, Prolong, Safeguard and Supplant), spell-specific Circle effects, NPC secondary caster discretion and table-use guidance.
- Rules are summarised from *Forgotten Realms: Heroes of Faerûn*, Chapter 5. No new screen, navigation item or storage change was introduced.
- Awaiting owner testing on the live app, including mobile Safari.

### Player feat browser — 9 December 2026

- Replaced the inline feat dropdown and add control with a single **Browse feats** button.
- The modal lists the available feats from the existing FAERUN_DATA.feats library, supports text search, and shows the selected feat's category, prerequisite and existing concise summary.
- The **Add feat** action is available from the detail pane; feats already on the character are marked as already added. Existing feat chips, detail viewing, removal, character record shape and storage key are unchanged.
- Responsive two-pane layout on wider screens and stacked layout on phones; modal backdrop/close controls included.
- The available source data contains concise summaries rather than full rules text, so the picker displays those summaries and does not invent expanded feat mechanics. Awaiting owner testing on the live app, including mobile Safari.

### Forgotten Realms: Heroes of Faerûn integration — awaiting owner testing

- Retained the supplemental Heroes of Faerûn data in `faerun-data.js` without a separate Faerûn Reference screen. The 19 new spells are merged into the main spell library; backgrounds, subclasses and feats are available in character editing. Remaining equipment and setting reference data is retained for future integration.
- Added the 19 new spells to the shared Spells library using concise descriptions and casting metadata.
- Player character editing now offers the new backgrounds and subclasses and supports a backwards-compatible `feats` array with add/remove/detail controls. Existing records and values are retained.
- Locations/shops remains unchanged; equipment integration into Locations is deferred.
- Full rules text is not duplicated; entries are concise table summaries. The book does not provide a new dedicated magic-item catalogue.
- A Player-section reliability patch attempted delegated add-feat/item/spell/custom-item actions and live ability-modifier/AC updates while preserving the existing storage format. **Owner testing on 9 December 2026 confirmed these changes did not work:** the controls still did nothing and derived values did not update. Treat the Player reliability issue as unresolved; do not assume the previous patch fixed it. The next investigation must identify the runtime/event-wiring failure before applying another patch.

Recent work has included:
- Main menu and section navigation repairs.
- A small build/version label at the bottom of the home screen. It currently uses a GitHub Pages Liquid expression intended to display the first seven characters of the build revision. Confirm that this renders correctly on the live site before relying on it.
- Home menu badges for campaign/session, encounter CR, saved locations, magical item count, player count, spell count and saved NPC count.
- A campaign name/description treatment on the home card.
- Section-specific visual themes and mobile layout refinements.
- Campaign clock and long-rest behaviour refinements.
- Random Generator tools and collapsible generator panels.
- Encounter condition button styling and combat UI refinements.
- Encounter condition counts redesigned as circular notification badges overlapping the top-left edge of each monster tab, clear of the close control and text. Badge visibility no longer changes the tab label's position.
- Player loading validates the saved active-character ID and normalizes older or incomplete character records against safe defaults before rendering. Existing player fields and records are retained.
- Player data is now reloaded from browser storage each time the Players section opens, rather than relying on an in-memory list created during initial page startup. This is a targeted fix for the reported refresh case where the backup export retained the character but the Players screen showed its empty state. The owner must verify this on the live site before it is considered resolved.

### Recent JavaScript initialisation repair — not yet owner-verified

The owner reported that Magical Items would not open, Campaign and NPC pages appeared but their internal buttons stopped working, and home-screen badges were absent.

Inspection found duplicate top-level lexical declarations named `saved` in multiple classic scripts. In particular:
- `npcs.js` used a top-level `saved` variable;
- `magic-items.js` used a top-level `saved` variable;
- `campaign.js` used a top-level `saved` variable;
- `spells.js` also uses a top-level `saved` variable.

This can trigger a global lexical redeclaration syntax error and prevent scripts from executing. The following changes have since been committed directly to `main`:
- NPC storage variable renamed to `npcStoredState`.
- Magical Items storage variable renamed to `itemSavedState`.
- Campaign storage variable renamed to `campaignSavedState`.
- Navigation restored to call the normal open functions for Campaign, NPCs and Players.

Relevant latest commits:
- `0d2581c` — NPC variable rename
- `51469ef` — Magical Items variable rename
- `c8dff65` — Campaign variable rename
- `30e6af6` — navigation opening functions restored

These commits are code changes, **not proof of successful live behaviour**. The owner still needs to test:
1. Magical Items opens and its search, filters, favourites and random-item control work.
2. Campaign opens and its internal controls work (campaign tabs, edit details, new campaign, session creation, quest controls, clock/rest controls and event actions).
3. NPCs opens and its internal controls work (generator modes, generate, save, saved NPC tab, open/edit and delete).
4. Players still opens and its character controls work.
5. Home-screen badges appear and show sensible values.
6. Back-to-home navigation works from all sections.

If any script still fails, inspect the browser console for the **first** syntax/runtime error. Check the entire script list for other duplicate top-level `const`/`let` names before making another navigation-only workaround.

### Encounter picker and combat spacing refinement — 9 December 2026

- Added a small top gap above the initial Find a Monster picker.
- Applied the existing restrained crimson encounter treatment to the picker’s outer frame only; its inner controls and nested surfaces retain their existing colours.
- Added top padding inside the Combat Details content area so its first detail cards no longer sit directly against the heading.
- CSS-only change in `styles.css`; no JavaScript, navigation, or storage behaviour changed.
- Awaiting owner testing on the live GitHub Pages app, including mobile Safari.

### Player overview combat header and HP tracker — 9 December 2026

- Removed the redundant CHARACTER eyebrow and separate level number from the identity header; level remains in the character subtitle.
- Replaced the right-side level block with a prominent AC shield, populated from the same derived armour calculation used by the character sheet.
- Removed the duplicate standalone Hit Points panel from the bottom of Overview.
- Promoted Hit Points into the first combat-stat card with the existing damage/healing controls and temporary HP display. Existing HP button logic still applies damage to temporary HP first, clamps healing at max HP, and saves through the existing player storage flow.
- Player tabs now show a proportional green health fill based on each character's current/max HP; no stored data shape changes.
- Awaiting owner testing on live app and mobile Safari.

### Encounter AC horizontal alignment adjustment — 9 December 2026

- Shifted the encounter AC shield and its label/value 8px left as a single unit so the shield is visually centred within its metric card. Existing vertical positioning and shield sizing are unchanged.
- CSS-only; no data or behaviour changes. Awaiting owner verification on the live app.

### Encounter AC shield alignment adjustment — 9 December 2026

- Shifted the AC label and number down by 7px within the existing shield to centre the text group more naturally. The shield size, card layout and Player shield styling remain otherwise unchanged.
- CSS-only; no data or behaviour changes. Awaiting owner confirmation on the live app.

### Monster limited-use ability trackers — 9 December 2026

- Added radio-style per-use dots for monster features whose titles include a daily limit, such as Dominate Mind (2/Day) and Legendary Resistance (3/Day).
- Added independent trackers to “N/day each” spell-list entries, and a shared tracker for daily spell-list lines without “each”.
- Trackers start unused, update in place without rebuilding the monster stat block, and retain state on the active monster tab. Lair-specific alternate limits (for example 3/Day or 4/Day in Lair) include a small Lair toggle.
- Initial rendering now also honours an already-selected Lair limit when the monster panel is reopened, keeping the displayed number of dots and counter in sync with the saved in-tab toggle.
- Tracker keys include monster, section and feature/spell identity to avoid collisions between repeated monster tabs or similarly named features.
- Existing Recharge controls and Legendary Action trackers remain separate and unchanged. No source monster data or saved encounter record schema changed.
- Awaiting owner testing on live GitHub Pages, including mobile Safari.

### Legendary action tracker preserves section and descriptions — 9 December 2026

- The legendary-use tracker previously called `showMonster()` after each dot or lair click. This rebuilt the whole monster display and reset the open/closed state of the Legendary Actions details panel, making its description appear to vanish and the panel/tab collapse.
- Dot clicks now update the used state, accessible labels and counter in place. The In Lair toggle updates the dot count and state in place using the tracker's stored base/lair limits.
- The original descriptive text in the Legendary Actions section remains rendered from the monster data; only the mechanical “Legendary Action Uses” line is used to configure the tracker rather than displayed as prose.
- Follow-up inspection confirmed the usage count and the opening explanatory sentence share the same source line in the monster data. The renderer now strips only the “Legendary Action Uses” count prefix and restores the remaining explanatory sentence as visible text, rather than discarding the whole line.
- No monster source data or saved encounter storage format changed. Awaiting owner verification on the live app, including mobile Safari.

### Campaign new-session tab layering and entrance animation — 9 December 2026

- Changed the folder-style “＋ New session” tab to sit behind the session card edge rather than in front of it. The card stack now has the higher stacking order.
- Removed the hover brightening/glow and pointer-focus outline from this control so clicking does not leave it looking raised or highlighted. A restrained keyboard-only focus outline remains.
- Newly created session cards now animate upward into place with a short fade/slide. Respects the device's reduced-motion preference.
- Existing session creation, ordering, persistence and scroll-into-view behaviour are preserved.
- Awaiting owner verification on the live app, including mobile Safari.

### Campaign session journal tab refinement — 9 December 2026

- Removed the redundant “Sessions” heading and “X sessions” count; session cards already identify their own session.
- Restyled “＋ New session” as a compact folder-style tab attached to the top edge of the session list, aligned to the right so it reads as a new journal page.
- Preserved the existing `newCampaignSession` control ID and click handler; session creation logic and stored campaign/session data are unchanged.
- Responsive sizing and focus-visible styling included for mobile/touch and keyboard use.
- Awaiting owner verification on the live app, especially the visual tab/card alignment on mobile Safari.

### Encounter AC shield and tab-strip spacing — 9 December 2026

- Reused the Player Overview shield structure and styling for monster AC: larger shield, centred AC label and value, matching typography and vertical placement. Encounter-specific muted crimson shield outline remains intact.
- Added balanced horizontal padding to the monster tab strip so the tabs have consistent left/right breathing room and align more cleanly with the content below, including on mobile Safari.
- No monster, player, campaign or other saved data formats changed. Awaiting owner verification on the live app.

### Encounter empty glance panel and description fallback — 9 December 2026

- The At a glance details wrapper is now rendered only when Habitat or Treasure has a value, removing the empty outlined box when both fields are blank.
- Added a description resolver for entries with no own intro description. It first checks duplicate entries with the same monster name, then finds the strongest shared creature-name match against entries that do have descriptions. Generic age/rank/role words are ignored so variants such as Beholder Zombie can inherit the relevant Zombie description, and Young/Adult/Ancient Black Dragon can use the Black Dragon Wyrmling description.
- Source monster records are not modified; descriptions are resolved for display only. Entries without a reliable related description continue to show no Description section.
- Awaiting owner testing on the live app, including mobile Safari.

### Player identity and HP control follow-up — 9 December 2026

- Shifted the AC shield contents upward by approximately 15px to visually centre the number within the shield.
- Added the player's real-life/player-owner name below the level, class and species line; hidden when no owner name is set.
- Reordered character sheet navigation so Actions follows Overview.
- Moved HP click handling to the persistent player workspace, with a guard that only accepts the generated HP controls. This avoids relying on the Overview section as the delegated event target and preserves damage/temp-HP/healing rules and save behaviour.
- HP controls explicitly use button type=button to prevent accidental form submission.
- Awaiting owner testing on live app and mobile Safari.

### Player Overview combat header and HP tracker — 9 December 2026

- Removed the redundant CHARACTER eyebrow and separate level number from the identity header; level remains in the character subtitle.
- Replaced the right-side level block with a prominent AC shield, populated from the same derived armour calculation used by the character sheet.
- Removed the duplicate standalone Hit Points panel from the bottom of Overview.
- Promoted Hit Points into the first combat-stat card with the existing damage/healing controls and temporary HP display. Existing HP button logic still applies damage to temporary HP first, clamps healing at max HP, and saves through the existing player storage flow.
- Player tabs now show a proportional green health fill based on each character's current/max HP; no stored data shape changes.
- Awaiting owner testing on live app and mobile Safari.

### Player deletion and encounter status polish — 9 December 2026

- Player tab close now asks for confirmation, naming the character and warning that deletion cannot be undone. Cancelling leaves the player and active selection untouched.
- Rounded the lower corners of the monster hero/metrics outer information panel.
- Restyled condition-count badges with a red outer ring, black centre and white count text.
- Monsters below 50% HP now show an INJURED suffix beside their uppercase size/type heading. The blood-drop symbol has been removed from their tabs and the health-percentage fill becomes a subtle diagonal dashed hatch instead.
- No storage schema or monster/player data changes. Awaiting owner testing on the live app, including mobile Safari.

### Player tab navigation refinement — 9 December 2026

- Replaced the text-based New Player button with a compact plus control matching the Encounter add-tab button.
- Added previous/next arrow controls beside it, matching the Encounter tab navigation style.
- Arrows select the adjacent player, disable at the ends of the list, and keep the active character tab visible in the horizontal tab strip.
- Character selection continues to use the existing activeId/render/save flow; player records and storage format are unchanged.
- Awaiting owner testing on the live app, including mobile Safari.

### Player toolbar and build label refinement — 9 December 2026

- Moved the build identifier from the bottom of the home screen to the top, immediately above the main menu, so it is visible after refresh.
- Removed the enclosing green-tinted frame around the Players menu/back button and character tabs. Individual controls and tab styling remain intact.
- CSS/HTML-only; no player data, storage, or JavaScript behaviour changed.
- Awaiting owner verification on the live site and mobile Safari.

### Player workspace visual refinement — 9 December 2026

- Reduced the pervasive green treatment in the Players section. Green is now reserved mainly for the outer toolbar, navigation bar, character identity and content-panel borders.
- Player tabs, the New Player button, stats, ability tiles, proficiency rows, inventory/spell rows and action cards use neutral charcoal surfaces and subdued borders, following the restrained outer-accent/inner-neutral treatment used in Encounters.
- This is CSS-only; player records and storage formats are unchanged. Awaiting owner testing on the live GitHub Pages app, including mobile Safari.



### Encounter tab-strip alignment — 9 December 2026

- Removed the extra left inset from the monster tab strip so the first monster tab aligns with the Menu button and the inner content edge of the Find a Monster panel on mobile. The right-side breathing room, horizontal scrolling, tab sizing, condition badges and tab navigation are unchanged.
- CSS-only in `styles.css`; no JavaScript, monster/encounter data or saved storage changed. Awaiting owner verification on mobile Safari.

### Encounter toolbar and tab-strip edge alignment — 9 December 2026

- Follow-up mobile inspection found the previous left-padding override was being superseded by later, more-specific tab-strip rules. Applied a final mobile override to remove the tab strip's horizontal inset and align the workspace toolbar's Menu, navigation and add controls with the outer edges of the Find a Monster panel.
- Mobile-only CSS in `styles.css`; desktop layout, tab sizing/scrolling, condition badges, JavaScript and saved data remain unchanged.
- Awaiting owner verification on the live app.


### Player item category selector visibility — 9 December 2026

- Added a visible **Filter by category** label above the Add Item category selector.
- Increased the selector's touch target to 60px and its text to 17px, with stronger contrast, explicit left alignment and dark option styling so the current category is easier to identify on mobile Safari.
- The existing native select, category values, filtering logic, inventory records and storage format are unchanged.
- Awaiting owner visual testing on the live app, especially on iPhone Safari.


### Separate temporary hit point tracker — 9 December 2026

- Split Temporary HP out of the Hit Points card into its own card immediately to the right of the normal HP tracker in the combat stats grid.
- Temporary HP now has its own four controls (−10, −1, +1, +10), starts at zero for new characters, and cannot be reduced below zero. The card has no proportional fill; it gains a subtle gold tint only when the value is above zero.
- Normal HP damage continues to consume temporary HP first before reducing ordinary HP. Healing and the existing HP cap remain unchanged. The value continues to use the existing tempHp character property and player-library storage; no migration or new storage key is required.
- JavaScript syntax checked; awaiting owner testing on the live app, including narrow iPhone layout and persistence after switching characters/reloading.

## 7. Outstanding verification / likely next steps

1. Complete the live regression test above after GitHub Pages deploys the latest `main` commits.
2. If badges remain absent, inspect the first console error and verify `refreshHomeBadges()` runs after all relevant feature data has initialised. Also verify that badge elements with `data-home-badge` exist and are not hidden by CSS.
3. Confirm the version footer renders the expected build identifier. If the Liquid variable is not rendered by the current Pages setup, replace it with a reliable build/version approach rather than leaving template syntax visible.
4. Audit all top-level declarations across classic scripts for collisions. Use unique names or wrap feature code in an IIFE/module pattern carefully; do not do a sweeping refactor without testing.
5. Keep the open shared-utilities refactor PR (#3, branch `refactor/shared-utilities`) separate. It has not been merged; do not merge it unless the owner asks. The live app is based on `main`.
6. Continue improving features only after the current regression has been tested and stabilised.

## 8. How to resume in a new ChatGPT conversation

Start by reading this file from the repository's `main` branch. Then:
- check the latest commit and the actual current contents of files relevant to the request;
- ask the owner what they observed in the live app if the result of the last test is not recorded;
- do not assume the last code change worked just because it committed;
- make the smallest safe change on `main`;
- update this file when the project state materially changes.

Useful links:
- Live app: https://hepburn4d.github.io/Monster-App/
- Repository: https://github.com/hepburn4d/Monster-App
- Main branch: https://github.com/hepburn4d/Monster-App/tree/main


### Players initialisation error fix — 9 December 2026

- Fixed a stale `pCurrentHp` field binding in `players.js`. Current HP is controlled by the Overview combat-card controls and is not an editable input in the character form; the stale binding caused a null-element `addEventListener` exception during script initialisation.
- Made `bindField()` safely skip and report any future missing optional field instead of aborting the entire Players script. This allows the remaining player event handlers to initialise.
- No player records, storage keys, or saved data formats were changed. JavaScript syntax and combined-script checks performed; live browser and mobile Safari testing remain outstanding.


### Shared section menu alignment and Locations toolbar — 9 December 2026

- Standardised the Menu button's fixed height, inline-flex alignment, line-height and spacing across section headers so it sits consistently beside each section title and its neighbouring controls.
- Normalised vertical alignment on the shared section header/toolbar wrappers without changing their section-specific colours or content layout.
- Removed the enclosing background, border, shadow and padding from the Locations toolbar. Its Menu button and section-mode buttons now sit directly on the page, matching the unboxed header treatment used elsewhere.
- CSS-only in `styles.css`; navigation handlers, section controls, stored data and storage formats are unchanged.
- Awaiting owner verification on the live app, especially vertical alignment and the Locations toolbar on mobile Safari.


### Player feat, item and spell add controls — 9 December 2026

- Replaced the shared workspace click-delegation for the static Add Feat, Add Item, Add Custom Item and Add Spell buttons with direct click bindings on those controls. Feat remove/detail actions remain delegated from the stable feat-list container.
- This isolates the add actions from workspace/list re-rendering and provides explicit status feedback when a character or selection is missing.
- Changed the Feats editor row to a dedicated two-column layout. The Add Feat button now has a compact intrinsic width and fixed 42px control height instead of stretching to fill half the grid.
- Existing character, feat, inventory and spell record shapes and browser storage keys are unchanged.
- JavaScript syntax and classic-script compatibility checks are required before commit; awaiting owner live testing, including mobile Safari.

### Players and Locations top spacing — 9 December 2026

- Added 12px of top margin to the Players and Locations toolbars so their Menu and section controls have the same breathing room as the other workspace headers.
- CSS-only in `styles.css`; no JavaScript, navigation, button styling, saved data or storage formats changed.
- Awaiting owner verification on the live GitHub Pages app, including mobile Safari.

### Player inventory, spell slots and HP presentation — 9 December 2026

- Renamed the character inventory panel to **Items** and added a touch-friendly searchable item picker with category filtering instead of a long native dropdown.
- Added mundane 2024 Player's Handbook equipment entries for weapons, armour, adventuring gear, tools, mounts and vehicles alongside the existing magical-item library. Existing inventory records and custom-item entry are preserved.
- Added class/level-based spell-slot markers in Actions for full casters, half casters, third-caster subclasses and Warlock Pact Magic. Slot use is saved with the existing character record; a reset control is provided for rests.
- Corrected the Animal Handling/skill row layout by preventing the label from expanding or wrapping inconsistently.
- Changed the Player HP card's proportional fill from green to crimson; the fill width continues to reflect current HP and decreases as damage is taken.
- Existing browser storage keys and inventory/spell record formats remain compatible; new spell-slot usage is an optional character property.
- Awaiting owner testing on the live GitHub Pages app, especially the picker, spell-slot behaviour and mobile Safari layout.

- Follow-up validation: corrected an item-library array syntax issue before considering the change ready for owner testing. The updated player script now passes a JavaScript parse check. Warlock Pact Magic explicitly offers a Short Rest reset; other spell-slot trackers offer a Long Rest reset.
- Non-spellcasting classes do not show the slot-reset control; it appears only when the character has a spell-slot tracker.


### Encounter toolbar edge alignment — 9 December 2026

- Removed the extra inset frame, horizontal padding and shadow from the Encounters top workspace bar, while retaining its existing control layout and sticky positioning.
- The Menu, CR, tab navigation and monster tabs now use the same outer content edges as the Players toolbar, which has no enclosing padded frame.
- Added a matching top margin so the toolbar retains breathing room below the page edge.
- CSS-only change in `styles.css`; no JavaScript, navigation, monster data or saved encounter data changed.
- Awaiting owner verification on the live GitHub Pages app, especially the toolbar alignment on mobile Safari.

### Player controls initialisation repair — 9 December 2026

- Fixed a fatal stale event binding left behind when the old item dropdown was replaced by the new item-picker modal. The script attempted to attach a listener to the removed `addPlayerItem` element, throwing before the Add Spell and HP click handlers could be registered.
- Wired the new Add Item button, modal close/backdrop controls, search, category filter and result selection to the item-picker functions.
- This allows the remainder of the Player script to initialise, including the spell and HP handlers. No stored data format or existing player records were changed.
- JavaScript syntax checked; awaiting owner testing on the live app, including mobile Safari.

### Player saving throw and skill row layout repair — 9 December 2026

- Scoped compact checkbox sizing to the Players proficiency rows, overriding the app-wide full-width, 44px form-control defaults that had made saving-throw and skill checkboxes oversized.
- Reset inherited uppercase label styling and margins inside these rows, allow the ability/skill names to fit within their cards, and align the Expertise control and modifier without overlap.
- CSS-only; no JavaScript, player records, storage keys or saved data changed. Awaiting owner verification on mobile Safari and desktop.

### Player crimson HP card and matching character tabs — 9 December 2026

- Restyled the Overview Hit Points card with a stronger crimson health fill proportional to current/max HP and a dark burgundy remainder, matching the supplied visual reference.
- Updated the HP control buttons and card border to complementary muted crimson tones while preserving their existing sizing and click behaviour.
- Changed character tabs from green health fills to the same crimson/burgundy palette. Both active and inactive tabs continue to show the proportional health fill based on each character's HP.
- CSS-only; no JavaScript, player records, storage keys or saved data changed. Awaiting owner visual verification on the live app, including mobile Safari.

### Player Actions panel order and stray text cleanup — 9 December 2026

- Moved the **Available actions** panel to the bottom of the Actions section, below Equipped Items, Spell Slots and Spells.
- Removed a literal escaped newline (\n) between the item-picker and player-info modal markup that was being rendered as visible text at the bottom of the app.
- HTML-only; all existing panel IDs, JavaScript handlers, player data and storage formats are unchanged. Awaiting owner verification on the live app, including mobile Safari.

### Player overview compact stats and green character tabs — 9 December 2026

- Changed the character tabs back to a green health-fill treatment, with active/inactive states and proportional fill retained. The Overview Hit Points card remains crimson.
- Reworked the Hit Points card into a compact grid: the current/max HP value sits at the top right opposite the label, with temporary HP and the existing damage/healing controls below.
- Hid the redundant explanatory subheadings beneath the other Overview combat-stat values (for example, level, walking speed and spellcasting basis) to reduce card height and make better use of the available space.
- CSS-only; no JavaScript, player records, storage keys or saved data changed. Awaiting owner visual verification on desktop and mobile Safari.

### Player equipment descriptions and equipped-item details — 9 December 2026

- Added a dedicated equipment-data.js reference populated with concise equipment details derived from the attached 2024 Player's Handbook: weapon damage/properties/mastery, armour AC/requirements/Stealth notes, and selected adventuring gear/tool uses.
- Removed the generic Player's Handbook 2024 equipment/weapon placeholder from the mundane item picker. Items now use their matching reference description where one is available.
- Existing inventory records that contain the old generic placeholder now resolve their description from the reference data when viewed; custom descriptions remain unchanged.
- Equipped item cards in Actions now show a short Tap for details prompt and open the item's actual description in the existing details modal, rather than a generic instruction.
- No inventory data shape, player storage key, equip logic or character records changed. JavaScript parse check passed; awaiting owner testing on live GitHub Pages, including mobile Safari.

### Equipped weapon damage display — 9 December 2026

- Equipped weapon cards now show the weapon's base damage and damage type in a compact right-aligned label (for example, Damage 1d6 slashing).
- The display reads the weapon damage from the equipment reference and applies a recognised +1, +2 or +3 weapon bonus found in the item name, metadata or description to the damage expression (for example, 1d8+1 slashing).
- Non-weapon equipment cards are unchanged. The card still opens the full item description when tapped.
- Added responsive styling for narrow mobile screens. No player data or inventory storage formats changed. JavaScript parse check passed; awaiting owner testing in the live app, including mobile Safari.
\n\n### Equipped item category colour coding — 9 December 2026\n\n- Added restrained category tints to equipped item cards in the Players Actions panel: weapons use muted red, armour uses light brown, magical items use subtle purple, and all other items use gentle grey.\n- Magical classification takes priority over physical type, so a magical weapon or armour piece uses purple. Category detection uses existing inventory metadata, magic flags and safe name/damage fallbacks; no saved data or inventory schema changes.\n- Existing weapon damage labels and item-detail click behaviour are preserved. CSS remains scoped to the Players screen.\n- Awaiting owner testing on the live app, including mobile Safari.\n
### DM 5.5e app icon — 9 December 2026

- Replaced the previous plain DM icon with a dark fantasy-style gold-framed icon featuring prominent **DM** lettering and a smaller **5.5e** subtitle.
- Updated the SVG favicon, the web app manifest icon and the iOS home-screen `apple-touch-icon` reference. No app navigation, JavaScript or stored user data changed.
- The browser favicon and manifest use the crisp vector icon; the iOS home-screen link points to the same SVG icon. Verify the Home Screen result on iPhone Safari; if iOS ignores the SVG touch icon, add a standalone PNG asset in a later pass.
- Awaiting owner verification on iPhone Safari and when adding the app to the Home Screen.

### Simplified flat DM 5.5e app icon — 9 December 2026

- Replaced the ornate textured icon with a flat vector design: solid dark navy background, simple gold rounded border and geometric D20, bold cream **DM**, and small gold **5.5e** lettering.
- Kept the existing favicon, manifest and iOS touch-icon references pointing at `dm-icon.svg`; no app functionality or user data changed.
- Awaiting owner verification on the live app and iPhone Home Screen. iOS support for SVG touch icons remains to be checked.

### DM-only flat app icon — 9 December 2026

- Removed the geometric D20/dice symbol entirely. The icon now contains only large cream **DM** lettering and smaller gold **5.5e** text, on the existing flat dark navy background with a gold rounded border and short divider lines.
- The favicon, web app manifest and iOS touch-icon references continue to use `dm-icon.svg`. No application code, navigation or saved user data changed.
- Awaiting owner verification on the live app and iPhone Home Screen.

### Home screen tagline and build version placement — 9 December 2026

- Moved the build version from the top of the home screen to a centred position beneath the home-screen content.
- Added the subtle centred tagline **A D&D 5.5e toolkit** above the home menu cards, using muted text and restrained letter spacing.
- HTML/CSS only. No navigation, JavaScript behaviour, storage keys or saved user data changed. Awaiting owner verification on desktop and mobile Safari.

### Home screen footer alignment — 9 December 2026

- Moved **A D&D 5.5e toolkit** from above the menu cards to the bottom footer, aligned left.
- Kept the build version in the bottom footer and aligned it right, with a small additional downward offset.
- Both labels now share a responsive footer row beneath the campaign backup controls. HTML/CSS only; no JavaScript, navigation or user data changed. Awaiting owner verification on mobile Safari.

### Home footer spacing and menu typography — 9 December 2026

- Restored the footer's earlier vertical spacing (24px above the footer) and removed the extra downward offset from the build label. The tagline remains left-aligned and the build version right-aligned.
- Updated the main menu card titles to use the same clean system sans-serif font as the **A D&D 5.5e toolkit** tagline. Supporting descriptions and all other sections retain their existing typography.
- CSS-only change; no JavaScript, navigation, storage keys or saved user data changed. Awaiting owner verification on mobile Safari.

### Fix Players screen navigation — 9 December 2026

- Fixed a literal escaped newline accidentally inserted between `playerEquippedCategory()` and `playerWeaponDamage()` in `players.js`. This made the entire Players script fail to parse, so its `window.openPlayer` entry point was never registered and the menu button could not open the section.
- Corrected the line break and validated the complete Players script with JavaScript syntax compilation before committing.
- No player/campaign data, storage keys or other application behaviour intentionally changed. Awaiting owner verification on Firefox mobile after GitHub Pages deployment.\n\n### Temporary HP card alignment and control sizing — 9 December 2026\n\n- Moved the Temporary HP value to the top-right of its card, opposite the label, matching the Hit Points card header alignment.\n- Matched the Temporary HP control row to the Hit Points card's button height, spacing, flex sizing, padding and typography while retaining the distinct gold colour treatment.\n- Kept the existing two-column combat-stat grid on mobile and all existing temporary HP values, button actions, clamping and persistence unchanged.\n- CSS-only in `styles.css`; no JavaScript, player records, storage keys or saved data changed. Awaiting owner visual verification on the live app, including mobile Safari.\n\n\n### Random Generator duplicate expand icons — 9 December 2026\n\n- Removed the generic details/summary pseudo-element plus sign from Random Generator summaries, which was appearing alongside each panel's own explicit plus icon.\n- Each expandable Random Generator box now displays a single plus indicator; the existing open-state rotation, expand/collapse behaviour and other sections are unchanged.\n- CSS-only in `styles.css`; no JavaScript, stored data or storage formats changed. Awaiting owner visual verification on the live app, including mobile Safari.\n

### Shared expand/collapse interaction — 10 December 2026

- Introduced a shared expandable-header treatment based on the Random Generator: the plus icon rotates 45 degrees into a close cross when a panel is open, with a short transition and visible keyboard focus.
- Applied it to Spells, Magical Items, Quick Reference groups, Encounters monster browsing groups and stat-block detail sections, and Campaign quest board, individual quests and session entries. Random Generator retains its existing icon element but uses the same rotation timing.
- Kept each section's existing colours, content, open/closed state handling, search behaviour, favourites and campaign data. Magical Item favourite controls were shifted slightly to avoid colliding with the expand icon.
- No browser-storage keys, record formats, or saved user data changed. JavaScript parse checks passed for all five modified feature scripts; CSS brace-balance check passed.
- Awaiting owner testing on the live GitHub Pages app, especially nested Campaign panels and mobile Safari. Do not consider the visual result confirmed until tested by the owner.


### Consistent favourite controls — 10 December 2026

- Standardised the Spells and Magical Items favourite stars with one shared visual class: matching 42px square touch targets, consistent neutral/selected gold states, hover and focus-visible feedback, and a subtle press response.
- Increased separation between the favourite star and expand/collapse plus: Spell cards use a wider header gap; Magical Items position the star in its own right-side slot with additional reserved header space.
- Added consistent accessible pressed-state and tooltip labels to Spell favourites; both libraries now expose the same add/remove wording and pressed-state semantics.
- Existing favourite storage keys, saved favourites, filters, collections and expand/collapse actions remain unchanged. JavaScript parse checks and CSS brace-balance check passed. Awaiting owner verification on the live app, including mobile Safari.

### Random Generator expand icon alignment — 10 December 2026

- Positioned each Random Generator panel's plus/expand icon in a fixed right-side slot, matching the shared expandable-header placement used by the other sections.
- Reserved consistent right padding for the heading text and retained the existing 45-degree open-state rotation, transition and touch-friendly summary area.
- CSS-only in `styles.css`; no JavaScript, navigation, generated content, browser storage or saved user data changed. Awaiting owner visual verification on the live app, including mobile Safari.

### Dungeon Master / Player home-screen modes — 10 December 2026

- Added a **Toolkit mode** selector to the home-screen Settings area, with **Dungeon master mode** and **Player mode** choices. Dungeon Master mode is the default and shows every section.
- Player mode hides only the home-screen entry cards for Encounters, Random Generator, Locations and NPCs. Their screens, scripts, browser-storage records and existing campaign data are not deleted or modified; switching back to Dungeon Master mode restores the cards.
- The selected mode is saved separately in browser storage and restored on the next visit. It is an interface preference, not part of campaign backups, and is retained when app data is cleared.
- Added responsive styling for the two-option selector and accessible pressed-state semantics. JavaScript syntax check passed; awaiting owner testing on the live app, especially mode persistence and mobile Safari.

### Home menu Characters order and Settings consolidation — 10 December 2026

- Renamed the home-screen **Players** entry to **Characters** while retaining its existing `data-screen="players"`, badge identifier, character records and navigation/opening function. No stored data or internal Players screen identifiers changed.
- Moved the Characters card directly above **Magical items** in the home menu.
- Moved the existing **Toolkit mode** selector into the expanded **Settings** panel, above the backup/import and clear-data controls. The selector keeps its existing element ID, button data attributes, saved preference key and behaviour.
- Restyled the selector as part of the Settings content, with a matching divider, aligned desktop layout and stacked full-width controls on narrow screens. The existing Settings expand/collapse, backup, restore and clear-data controls are unchanged.
- HTML/CSS only; no JavaScript, browser-storage keys, saved records or backup formats changed. Awaiting owner testing on the live GitHub Pages app, including mode switching and persistence on mobile Safari.

### Character Actions and Overview stat compaction — 10 December 2026

- In Characters > Actions, equipped-item cards now show the item name without the redundant “Equipped item · Tap for details” helper text. The cards remain buttons and retain their existing detail modal, item descriptions, category styling and weapon-damage labels.
- In Characters > Overview, the six derived combat-stat cards (Initiative, Proficiency, Speed, Passive Perception, Spell Save DC and Spell Attack) now place the value at the top/right opposite the label. Reduced padding and a shorter card layout make the grid more compact, including responsive sizing for mobile widths.
- Hit Points and Temporary HP cards, including their existing controls, are explicitly excluded from the compact-stat styling and remain unchanged.
- No character records, storage keys, calculations, navigation or data formats changed. The complete Players script passed a JavaScript syntax check and the stylesheet passed a brace-balance check. Awaiting owner testing on the live app, especially narrow mobile Safari layouts and equipped-item detail taps.

### Character Defence panel moved into Inventory — 10 December 2026

- Moved the existing **Defence** panel from Characters > Abilities into Characters > Inventory, placing it directly above **Coins & carrying**.
- Renamed the panel heading from **Defence & movement** to **Defence**; its existing armour calculation, shield, AC bonus, proficiency bonus and derived-stat controls remain unchanged.
- Preserved all existing element IDs and field bindings, so the current character data, AC calculations, proficiency display and save behaviour continue to use the same code and storage format.
- HTML-only in `index.html`; no JavaScript, CSS, browser-storage keys, character records or backup formats changed. Awaiting owner testing on the live app, including mobile Safari.


### Session weather placeholder cleanup — 10 December 2026

- In Campaign > Sessions, the weather/atmosphere strip is now omitted entirely until the session has a recorded weather entry. This removes the “Weather not recorded” placeholder and avoids showing an empty weather panel.
- Once weather is recorded, the existing weather icon, condition, in-game period and time display as before. Session creation, weather entry editing, event history, styling and stored data are unchanged.
- Updated `campaign.js` only; awaiting owner testing on the live GitHub Pages app, including a session with no weather and one with recorded weather.


### Magical Items controls aligned with Spells — 10 December 2026

- Repositioned the Magical Items favourite star to the far-right side of each item header, matching the Spells card layout.
- Moved the Magical Items expand/collapse plus into the slot immediately to the left of the star, with matching reserved header space and vertical centring. The existing 42px star touch target, favourite states, plus rotation and expand/collapse behaviour are retained.
- CSS-only in `styles.css`; no JavaScript, browser-storage keys, favourite records, item data or other saved user data changed.
- CSS brace-balance check passed. Awaiting owner visual and interaction testing on the live GitHub Pages app, especially mobile Safari.


### Magical Items favourite visibility and card alignment correction — 10 December 2026

- Corrected the previous Magical Items control-positioning change after live visual feedback: the favourite button was inside the native `details` element but outside its `summary`, so browsers hid it whenever the item was collapsed. Its vertical centring was also relative to the full expanded card rather than the header.
- Wrapped each item card in a lightweight positioned shell and moved the favourite button outside the `details` element. The star is now visible in both collapsed and expanded states, anchored at the top-right of the item header. The plus remains immediately to its left.
- The shell retains the two-column item grid when collapsed and spans the full row when expanded. Existing favourite click handling, storage, item content, filters and expansion behaviour are preserved.
- Updated `magic-items.js` and `styles.css`; no storage keys, saved favourites or item data changed. CSS brace-balance check passed. Awaiting owner testing on live GitHub Pages, including mobile Safari.


### Magical Items expand icon vertical alignment — 10 December 2026

- Raised the Magical Items plus/expand icon from the vertical centre of the full multi-row summary to a fixed 31px top position, aligning it with the favourite star's centre and the compact header-control placement used by Spells.
- The plus remains immediately left of the always-visible favourite star; open-state rotation, item layout, click handling, favourites and saved data are unchanged.
- CSS-only in `styles.css`; CSS brace-balance check passed. Awaiting owner visual verification on live GitHub Pages, including mobile Safari.


### Magical Items attunement tag simplification — 10 December 2026

- Removed the redundant **No attunement** tag from magical items that do not require attunement.
- Shortened **Requires attunement** to **Attunement** in the item-card tag row. Items with unspecified attunement retain the existing **Attunement not specified** label.
- Updated `magic-items.js` only. Item data, search/filter behaviour, favourites, expansion controls, browser-storage keys and saved user data are unchanged.
- Awaiting owner verification on the live GitHub Pages app, including mobile Safari.


### Magical Items attunement filter removal — 10 December 2026

- Removed the attunement dropdown from the Magical Items filter controls; rarity and item type remain available.
- Removed attunement-filter checks from normal results and the random-item selection pool, and removed its event listener and reset reference so no code attempts to access the deleted control.
- Search text, favourites, item attunement labels, random rarity weighting, expansion behaviour and all saved user data remain unchanged.
- Updated `index.html` and `magic-items.js`; awaiting owner testing on live GitHub Pages, including mobile Safari.

### Circle Magic Quick Reference pink theme — 10 December 2026

- Added a muted rose-pink accent to the Circle Magic Quick Reference group, matching the existing subtle gradient, heading and border treatment used by the other rules groups.
- Assigned a dedicated group class in the renderer so the colour remains attached to Circle Magic when search filters and reorders the visible groups.
- Updated `quick-reference.js`, `styles.css` and this project state file. No rule content, navigation, browser-storage keys or saved user data changed.
- Awaiting owner visual verification on the live GitHub Pages app, including mobile Safari.

### Encounter tab arrow initial and active states — 10 December 2026

- Marked the Previous and Next monster arrows disabled in the initial HTML, so they render inactive immediately on first page load before the encounter tab renderer runs.
- The existing `renderTabs()` logic continues to enable each arrow only when navigation in that direction is possible; it remains responsible for updating the disabled state as monster tabs are added, selected or removed.
- Changed the active arrow outline from gold to the existing Encounter crimson accent (`#c66b70`). Disabled arrows retain their subdued slate styling.
- Updated `index.html`, `styles.css` and this project state file. No monster data, tab behaviour, browser-storage keys or saved user data changed.
- Awaiting owner verification on the live GitHub Pages app, including mobile Safari.

### Character and Encounter new-tab focus feedback — 10 December 2026

- Replaced the persistent gold click-focus outline on the Characters plus and Encounters plus new-tab buttons with a short 1.15-second fade.
- The Encounters button uses the section crimson (#c66b70); the Characters button uses the section green (#79ad87).
- Keyboard-visible focus remains clearly outlined in the matching section colour. Reduced-motion preferences skip the animation and avoid leaving a persistent pointer-focus outline.
- CSS-only in styles.css; no JavaScript, tab creation/navigation behaviour, browser-storage keys or saved user data changed.
- Awaiting owner testing on the live GitHub Pages app, including mobile Safari.

### Mobile home-menu sticky hover correction — 10 December 2026

- Scoped the home-menu card hover appearance away from touch-first devices using hover/pointer capability media queries. This prevents mobile Safari from retaining the desktop hover brightness, border highlight, lift and shadow after a tap or while scrolling.
- Desktop hover feedback remains unchanged. The normal pressed response and keyboard-visible focus treatment are retained; the cards also suppress the browser's default tap-highlight overlay.
- CSS-only in styles.css; no JavaScript, navigation, browser-storage keys or saved user data changed.
- Awaiting owner testing on the live GitHub Pages app, especially scrolling the home menu on iPhone Safari and confirming desktop hover still works.


### Encounter stat-block sticky monster banner — 10 December 2026

- Changed the Encounters workspace bar so the Menu, encounter CR, previous/next arrows, add-monster button and monster tabs scroll naturally out of view rather than remaining pinned at the top.
- Made the monster identity banner (size/type eyebrow and monster name) sticky at the top of the viewport once it reaches the top while the stat block continues scrolling beneath it. Added a restrained shadow and lower corner rounding to distinguish the pinned banner from the content behind it.
- CSS-only in `styles.css`; no JavaScript, monster data, navigation, browser-storage keys or saved user data changed. Existing controls and monster tabs remain in place and are not removed.
- Awaiting owner testing on the live GitHub Pages app, especially long stat blocks and mobile Safari. Confirm that the controls scroll away and the banner remains visible without obscuring the first content section.


### Duplicate monster numbering in stat-block title — 10 December 2026

- When multiple encounter tabs contain the same monster, the main sticky monster title now displays the matching instance number in brackets, such as **Goblin (1)** and **Goblin (2)**, in the same order as the numbered monster tabs.
- A monster with only one open instance keeps its original unnumbered title. The number is derived from the current in-memory encounter tabs; no monster source data, tab records, browser-storage keys or saved encounter formats changed.
- Updated `encounters.js` only. Awaiting owner testing on the live GitHub Pages app, including switching between duplicate monster tabs and checking the sticky title while scrolling on mobile Safari.


### Quick Reference compact search header — 10 December 2026

- Moved the Quick Reference search field onto the same row as the Menu button, removing the separate green-tinted outer toolbar panel.
- Placed the live entry count directly beneath the search field, right-aligned and reduced in size. The search input remains full-width within the space available beside Menu.
- Kept the combined header sticky so search remains accessible while browsing long reference groups; responsive spacing is tightened for mobile Safari.
- Updated `index.html` and `styles.css` only. Search filtering, entry counts, reference content, navigation, browser-storage keys and saved user data are unchanged. Awaiting owner visual and interaction testing on the live app, especially narrow mobile layouts.


### Random Generator expand icon rotation alignment — 10 December 2026

- Corrected the open-state transform on Random Generator plus icons so it retains its original `translateY(-50%)` vertical centring while adding the 45-degree rotation. The symbol now rotates in place rather than shifting downward as the panel opens.
- Updated `styles.css` only. Expand/collapse behaviour, panel content, search/generation logic, browser-storage keys and saved user data are unchanged. Awaiting owner visual verification on the live app, including mobile Safari.


### Campaign home-card landscape artwork — 10 December 2026

- Added a small original fantasy-landscape SVG asset inspired by the supplied reference image, showing a travelling party crossing a muted green valley.
- Applied the artwork only to the Campaign home-menu card. It is tinted with a restrained warm bronze/gold treatment to complement the Campaign card accent, with a left-to-right transparency mask so the image is strongest on the right and fades away behind the title and description on the left.
- Kept the existing Campaign button, text, badge, navigation, responsive layout and saved campaign data unchanged. The effect is CSS-only and uses a local SVG asset; no external image service or runtime JavaScript is required.
- Awaiting owner visual verification on the live GitHub Pages app, especially the text contrast and crop on mobile Safari. This is an initial small-scale test before considering artwork on other menu cards.


### Campaign home-card cinematic artwork — 10 December 2026

- Replaced the initial simple vector landscape with the generated, cinematic fantasy panorama: an adventuring party overlooking a river valley, ancient ruins and a distant fortified city.
- Kept the approved Campaign card visual treatment: muted warm bronze/gold tint, dark overlay and left-to-right transparency fade so the artwork is strongest on the right and recedes behind the title and description on the left.
- Added the image as an optimised local JPEG asset (720 × 320, approximately 34 KB). No external image hosting or runtime JavaScript is required.
- Existing navigation, card text, badges, responsive layout, campaign records and browser-storage formats remain unchanged. Awaiting owner visual verification on live GitHub Pages, including mobile Safari.


### NPCs home-card character artwork — 10 December 2026

- Added a cinematic fantasy character lineup inspired by the user's supplied portrait reference: distinct adventurer archetypes including an elf, dwarf, warrior, sorceress, orc, rogue and cleric.
- Applied the same visual treatment as the Campaign card, adapted to the NPCs card's muted green accent: dark green-gold toning, image strongest on the right and a left-to-right transparency mask to preserve readable text.
- Added the artwork as an optimised local JPEG (800 × 267, approximately 31 KB). No external image hosting or JavaScript changes.
- Existing NPCs card text, badge, navigation, responsive layout, NPC records and browser-storage formats remain unchanged. Awaiting owner visual verification on GitHub Pages and mobile Safari.


### Correct Characters home-card artwork target and asset — 10 December 2026

- Corrected the previous artwork application error: the Characters home-menu card is `.players-card`, not `.npcs-card`. Removed the erroneous NPC-card overlay so NPCs returns to its original appearance.
- Added the actual generated fantasy character lineup as `characters-lineup.webp` and pointed the Characters card overlay to that verified local asset.
- Retained the approved visual treatment: muted forest-green/antique-gold tone, strongest image visibility on the right, and a gradual transparent fade on the left for text legibility.
- No NPC or player-character functionality, navigation, saved records or storage formats were changed. Awaiting live GitHub Pages verification on desktop and mobile Safari.


### Locations home-card parchment map artwork — 10 December 2026

- Added an original wide antique fantasy map asset, inspired by the supplied parchment reference: weathered beige paper, fine sepia coastlines, mountain ranges, forests, rivers, islands and settlements.
- Applied the map only to the existing Locations home-menu card (`.shops-card`). The treatment uses warm parchment/sepia tones with the established left-to-right transparency mask, preserving clear text on the left and stronger map detail on the right.
- The image is stored locally as a valid, optimised WebP asset. The initial upload used an invalidly encoded image payload; this follow-up replaces it with a verified WebP file and places the pseudo-element above the card background while keeping its text and badge above the artwork. No JavaScript, navigation, location records or browser-storage formats changed.
- Awaiting owner verification on live GitHub Pages, including the crop and text contrast on mobile Safari.


### Encounters home-card dragon artwork — 10 December 2026

- Added the supplied cinematic red-dragon image as a local optimised JPEG asset (400 × 225, approximately 10.6 KB).
- Applied the artwork only to the Encounters home-menu card (.monster-card), using a restrained crimson/dark-red tint to match the existing encounter accent.
- Reused the established image treatment: strongest detail on the right, fading smoothly to the clear left side so the Encounters title and description remain legible. The card's existing text, badge, icon slot, navigation and responsive layout are retained.
- No JavaScript, encounter data, browser-storage keys or saved user data changed. Awaiting owner visual verification on the live GitHub Pages app, including mobile Safari.


### Encounters image loading fix — 10 December 2026

- Changed the Encounters card artwork from a relative image-file URL to an embedded JPEG data URI in the stylesheet. This avoids GitHub Pages base-path and static-asset resolution issues on the project site.
- Kept the artwork, crimson tint, fade, card text layering and responsive positioning unchanged.
- The separate encounters-dragon.jpg asset remains in the repository as the original source image. No JavaScript, encounter data, browser-storage keys or saved user data changed.
- Awaiting owner verification on the live app, including mobile Safari.


### Desktop stylesheet cache-busting — 10 December 2026

- Added a build-specific query string to the main stylesheet URL in index.html after the Encounters artwork appeared on mobile but not in the desktop browser despite a hard refresh.
- This forces browsers/CDN layers holding an older stylesheet URL to request the current CSS, including the embedded Encounters dragon image.
- No styling, JavaScript, navigation, encounter data or saved data changed. Awaiting desktop browser verification.


### Roll Generator home-card artwork and rename — 10 December 2026

- Renamed the home-menu section from “Random generator” to “Roll generator” and refreshed its description to cover the wider set of random-generation tools.
- Created an original cinematic tabletop image inspired by the user's dice reference: weathered marbled polyhedral dice spilling from a black velvet pouch onto a warm wooden table, with candlelight and parchment details.
- Added the optimised WebP image as a local repository asset and applied it only to the Roll Generator card (.loot-card), using the existing antique-gold accent, darker warm toning and right-weighted artwork fade to keep text readable on the left.
- Kept the card's navigation, underlying section ID, generator controls, JavaScript and saved data unchanged. Added a cache-busting stylesheet URL so browsers request the updated card styling.
- Awaiting owner visual verification on desktop and mobile Safari.


### Roll Engine rename and Encounters artwork asset-path fix — 10 December 2026

- Renamed the home-menu card from “Roll generator” to “Roll engine”; the underlying section ID, navigation, description and generator behaviour remain unchanged.
- Investigated the missing Encounters artwork. The stylesheet contained a large embedded JPEG data URI even though the same original image was already committed as the root-level `encounters-dragon.jpg` asset. Replaced the embedded URI with a direct relative reference to that existing repository asset, matching the simpler local-asset pattern used by the other working image cards.
- Retained the established crimson tint, right-weighted fade, card text layering and responsive crop. Added a fresh stylesheet cache-busting version to force the updated CSS to load.
- No JavaScript, encounter data, browser-storage keys or saved user data changed. Awaiting owner verification on desktop and mobile Safari; a successful GitHub commit does not itself prove the live site renders the image.


### Settings interaction refinement — 10 December 2026

- Removed the persistent gold pointer-focus outline from the home-screen Settings toggle while retaining a visible gold focus indicator for keyboard navigation.
- Selecting either Dungeon Master mode or Player mode now saves the selected mode as before and automatically collapses the Settings panel, resetting its expanded state and hint.
- Updated `styles.css`, `app.js` and this project state file. No storage keys, saved user data, backup behaviour or mode visibility rules changed.
- Awaiting owner testing on the live GitHub Pages app, including tapping Settings and switching modes on mobile Safari.


### Roll Engine section heading — 10 December 2026

- Changed the section heading from **Generator** to **Roll for ...** to give the Roll Engine a more inviting prompt-style title.
- Updated `index.html` only; all generator panels, controls, logic, navigation and saved data remain unchanged.
- Awaiting owner visual verification on the live GitHub Pages app, including mobile Safari.


### Settings compact toggle and expand animation — 10 December 2026

- Removed the “Backup, restore and data controls” helper text from the collapsed Settings row; the row now displays only **Settings** and its expand icon.
- Reduced the Settings container padding and collapsed toggle height to make the home-screen panel more compact, including a tighter mobile treatment.
- Reused the shared expandable-panel plus-to-cross animation, driven by the existing `aria-expanded` state. The Settings panel still opens/closes through the same control and its backup, restore, clear-data and toolkit-mode actions are unchanged.
- Updated `index.html`, `styles.css`, `backup.js` and this project state file. No browser-storage keys, backup formats or saved user data changed.
- Awaiting owner visual and interaction testing on the live GitHub Pages app, especially mobile Safari.


### Encounters artwork path and stacking correction — 10 December 2026

- Further hardened the Encounters home-card image after the relative asset reference continued not to render reliably in the live app.
- Changed the image URL to the explicit GitHub Pages project-site path (`/Monster-App/encounters-dragon.jpg`) and moved the artwork pseudo-element into the card's normal foreground stacking layer, below the card's text and controls.
- Kept the existing image, crimson tint, fade, crop and responsive treatment. Updated the stylesheet cache-busting query in `index.html` so browsers request the revised CSS.
- No JavaScript, navigation, encounter data, browser-storage keys or saved user data changed. Awaiting owner verification on live desktop and mobile Safari.


### Home menu subtitle cleanup — 10 December 2026

- Shortened all nine home-menu card descriptions to a maximum of six words while keeping each section's purpose clear.
- Updated the Campaign description in both the initial home markup and its dynamic refresh logic, so the concise wording remains consistent when a campaign name is not displayed.
- No navigation, section functionality, badge logic, browser-storage keys, saved records or responsive styling changed.
- Awaiting owner visual verification on the live GitHub Pages app, including mobile Safari.


### Encounters home-card desktop image loading correction — 10 December 2026

- Replaced the Encounters card's CSS background-image pseudo-element with a real, eager-loaded HTML image element pointing to the existing repository asset at /Monster-App/encounters-dragon.jpg.
- Kept the image right-weighted with the existing crimson/sepia treatment. Recreated the left-to-right fade using a separate overlay gradient rather than CSS masking, reducing reliance on browser-specific pseudo-element/background/mask rendering.
- Kept the image decorative (empty alt text and aria-hidden) so the card's accessible name and navigation remain unchanged. The card's text and badge remain layered above the artwork.
- Updated the stylesheet cache-busting query. No JavaScript, navigation, encounter data, browser-storage keys or saved user data changed.
- Awaiting owner verification on desktop (especially Firefox) and mobile Safari; the code change is not considered confirmed until tested on the live app.


### Encounters artwork asset replacement — 10 December 2026

- Investigated the browser console report, “Image corrupt or truncated.” The committed `encounters-dragon.jpg` binary is malformed: its decoded JPEG data does not contain the required JPEG end-of-image marker. This explains why browser-specific loading experiments did not solve the issue; the problem was the asset itself, not CSS or desktop caching.
- Added a clean, self-contained SVG dragon-and-fortress illustration as `encounters-dragon.svg` and changed the Encounters card image element to use it. SVG is stored as UTF-8 text, avoiding the binary upload path that produced the malformed JPEG.
- Kept the card's crimson tint, image layering, gradient fade, accessible decorative treatment, and all navigation unchanged. The original JPEG remains in the repository but is no longer referenced by the app.
- Awaiting owner verification on desktop and mobile Safari.


### Mobile pinch-zoom prevention — 10 December 2026

- Added a document-level touch handler that prevents the default action when more than one finger is touching the screen, blocking accidental two-finger pinch zoom in mobile browsers.
- Added Safari gesture-event prevention for `gesturestart` and `gesturechange` to cover iOS Safari's gesture handling.
- Single-finger scrolling and ordinary touch interactions remain unchanged. The page viewport was not restricted with `user-scalable=no`, avoiding a blanket viewport-level zoom lock.
- Updated `app.js` only; no navigation, feature logic, browser-storage keys or saved user data changed. Awaiting owner testing on live iPhone Safari, including normal scrolling and confirming two-finger pinch no longer zooms.

### Compact Encounters monster picker header — 10 December 2026

- Removed the initial “Choose a monster from the list or search for one to view its stat block.” helper text from the bottom of the Encounters screen. The empty-state element is retained but starts hidden because the encounter tab logic reuses it when a newly created tab has no monster selected.
- Moved the live “X of Y monsters” result count onto the same line as the “Find a monster” label, above the search field. Search and filter updates continue to use the existing result-count logic.
- Updated `index.html`, `styles.css` and this project state file. No monster data, search/filter behaviour, tab behaviour, browser-storage keys or saved user data changed.
- Awaiting owner verification on the live GitHub Pages app, including narrow mobile Safari layouts and the empty state of a newly created monster tab.

### Encounters picker keeps creature groups while filtering — 10 December 2026

- Changed the monster result renderer so filtered results remain inside their creature-type groups when a Challenge Rating or creature-type filter is selected. Search results also retain the same grouped presentation; group headings show the number of matching monsters in each group.
- Removed the “Choose a creature to add it to your tabs” helper text beside the **Browse monsters** heading to reduce visual clutter.
- Updated `encounters.js`, `index.html` and this project state file. Existing search/filter matching, monster selection, recent-monster behaviour, tabs, monster data, browser-storage keys and saved user data are unchanged.
- Awaiting owner verification on the live GitHub Pages app, including combinations of CR/type filters and mobile Safari.

### Monster stat-block cross-creature lore cleanup — 10 December 2026

- Investigated the Xorn stat block showing Yeti habitat and descriptive lore inside its Bonus Actions section. The issue was in the embedded monster data, not the stat-block renderer.
- Audited all 503 monster records and found a systematic data-boundary problem: descriptive lore for the following creature had been appended to a preceding creature's final stat-block section in 247 records. In 23 cases, additional lore subheadings had also been stored as separate sections on the preceding creature.
- Removed only the misplaced foreign-creature lore blocks and duplicate lore subheading sections. The lore remains in the correct creature's existing `intro` data. Monster names, statistics, abilities, correct actions, habitats, treasure metadata, and all other records were retained; no empty sections were created.
- Verified the embedded JSON still parses, all 503 monster records remain, and an automated cross-record scan finds no remaining foreign intro-description blocks in stat-block sections. Xorn's Bonus Actions now contains only its Charge feature.
- Updated `index.html` and this project state file. No JavaScript, search/filter behaviour, encounter tabs, browser-storage keys or saved user data changed.
- Awaiting owner verification on the live GitHub Pages app, especially Xorn and a selection of other monsters whose final stat-block sections were cleaned.


### Roll Engine loot panel names — 10 December 2026

- Renamed the first expandable loot panel from **Loot from your monsters** to **Encounter loot**.
- Renamed the second expandable loot panel from **Random treasure by CR** to **Random loot**.
- Updated the panel summary labels in `index.html` only. Panel descriptions, controls, generation logic, navigation, browser-storage keys and saved user data are unchanged.
- Awaiting owner visual and interaction testing on the live GitHub Pages app, including mobile Safari.


### Encounters picker returns to top after adding a monster — 10 December 2026

- After a monster is selected from the picker (including the recent/random selection paths that use the same selection handler), the Encounters page now smoothly scrolls back to the top on the next animation frame.
- This avoids leaving the user at the bottom of the long monster list after adding a creature. Existing tab ordering, selection, combat rendering, scroll-position storage for tab switching, browser-storage keys and saved user data are unchanged.
- Updated `encounters.js` only for behaviour, plus this project state entry. Awaiting owner testing on the live GitHub Pages app, including mobile Safari.

### Roll Engine loot generator refinement — 10 December 2026

- Updated the **Encounter loot** summary to say it generates treasure for the currently selected encounter. Shortened its helper text to explain that finds use each creature's treasure category and challenge rating.
- Removed the separate Challenge Rating dropdown from **Random loot**. The generator now derives its internal reward tier from the combination of **Treasure amount** and **Treasure focus**: modest/standard/generous sets the base tier, while magical, artefact and legendary focuses raise the tier where appropriate. This keeps the existing reward-generation tables and rarity rules in use without asking the DM to select a CR.
- Shortened the Random loot summary and helper text to explain that amount and focus determine the reward's scale and rarity. Generated result titles now describe the treasure focus rather than displaying a manually selected CR.
- Updated `index.html`, `loot.js` and this project state file. Encounter loot generation, campaign-save actions, browser-storage keys and saved user data are unchanged.
- Awaiting owner testing on the live GitHub Pages app, including the different amount/focus combinations and mobile Safari.

### Quick Reference header alignment and count removal — 10 December 2026

- Vertically centred the Quick Reference header row and set both the Menu button and search input to an explicit 42px height so their outer edges align.
- Removed the “64 entries” count beneath the search field, including its now-unused update logic and styling.
- Reduced the header's bottom spacing and removed the groups' extra top margin so the expandable reference sections sit higher on the screen.
- Updated `index.html`, `quick-reference.js`, `styles.css` and this project state file. Search filtering, expandable groups, reference content, navigation and saved data are unchanged.
- Awaiting owner visual verification on the live GitHub Pages app, especially mobile Safari.


### Random loot default selections — 10 December 2026

- Set the **Random loot** Treasure amount default to **Standard** and Treasure focus default to **Variety**.
- The controls remain user-selectable; only the initial selected option changes. Loot generation logic, other options, browser-storage keys and saved user data are unchanged.
- Updated `index.html` and this project state file. Awaiting owner verification on the live GitHub Pages app, including mobile Safari.


### Stable Encounters monster tab colours — 10 December 2026

- Replaced render-order-based monster group colours with a stable in-memory colour assignment keyed by monster identity.
- A monster receives its colour the first time it appears in the active encounter tabs. Duplicate tabs for that monster share the same colour, and removing tabs or other monster groups no longer shifts the remaining colours.
- The existing palette and tab layout are unchanged. No browser-storage keys, saved encounter formats, monster data or user records changed.
- Updated `encounters.js` and this project state file. Awaiting owner testing on the live GitHub Pages app, including deleting the first/last tab in a group, duplicates and mobile Safari.


### Roll Engine Dice Values roller — 10 December 2026

- Added **Dice values** as the first expandable option in the Roll Engine's **Roll for ...** section, ahead of Encounter loot.
- Added quantity controls for D4, D6, D8, D10, D12, D20 and D100. Each die type can be selected independently, with up to 20 of each; plus/minus controls are touch-friendly and the picker adapts to narrow mobile screens.
- **Roll dice** generates an individual result for every selected die and displays the combined total. Results animate with a short tumbling/reveal effect; the animation respects the device's reduced-motion preference. Dice can be rolled again or cleared without affecting other Roll Engine tools.
- The feature is self-contained in a private JavaScript scope to avoid collisions between the app's classic scripts. No browser-storage keys, saved encounter data, campaign data or existing loot behaviour changed.
- Updated `index.html`, `styles.css`, `loot.js` and this project state file. Awaiting owner testing on the live GitHub Pages app, especially quantity controls, mixed dice rolls, animation and mobile Safari.


### Dice Values visual styling and colour selector — 10 December 2026

- Restyled rolled dice as solid, softly graded colour blocks without an outline. The die type now sits near the top of each result tile, while the rolled value is centred prominently in the remaining space.
- Added a **Dice colour** selector beside the D100 quantity control, with Ruby red, Sapphire blue, Emerald green, Amethyst purple, Ancient gold, Obsidian and Ivory themes. The chosen theme is applied consistently to every die in the next roll.
- Kept the dice picker, quantity limits, roll totals, animation, reduced-motion support and existing Roll Engine features intact. The colour choice is a presentation setting for the current page session and does not alter saved campaign or encounter data.
- Updated `index.html`, `styles.css`, `loot.js` and this project state file. Awaiting owner visual and interaction testing on the live GitHub Pages app, especially narrow mobile Safari layouts and all colour choices.


### Natural D20 critical result callouts — 10 December 2026

- Added a **Critical Hit!** callout whenever any selected D20 rolls a natural 20, and a **Critical Miss!** callout whenever any selected D20 rolls a natural 1. These are based on the individual D20 result, not the combined total or results from other die types.
- Critical D20 tiles receive a subtle matching highlight, and the callout appears with the final results after the normal dice animation. If a roll contains multiple D20s and includes both outcomes, both callouts are shown.
- The callouts use the existing results live region for assistive announcements. Reduced-motion preferences remain respected; no browser-storage keys or saved data are changed.
- Updated `loot.js`, `styles.css`, the stylesheet cache version in `index.html`, and this project state file. Awaiting owner testing on the live GitHub Pages app, including multiple D20s and mobile Safari.


### Dice colour picker compact layout — 10 December 2026

- Removed the visible **Dice colour** label and retained an accessible label on the select control, reducing the selector tile to the same overall height as the adjacent dice quantity tiles.
- Styled the **Ivory** dropdown option with dark text and an ivory background so its name remains legible against the pale colour.
- Updated `index.html`, `styles.css` and this project state file. Dice colour choices and roll behaviour are unchanged; awaiting owner verification on desktop and mobile Safari.


### Critical result callout text refinement — 10 December 2026

- Removed the secondary **Natural 20** and **Natural 1** labels from the D20 result callouts. The messages now display only **Critical Hit!** or **Critical Miss!**.
- The natural-roll detection, individual die highlights, animation and result timing are unchanged. No storage or saved data is affected.
- Updated `loot.js` and this project state file. Awaiting owner verification on the live app.


### Dice result shapes and number alignment — 10 December 2026

- Changed the rolled dice tiles to use silhouettes based on their die type: triangular D4, square D6, octagonal D8, ten-sided D10, twelve-sided D12, twenty-sided D20 and circular D100.
- Kept the selected colour gradients, critical-result highlights, roll animation and result labels. The tiles now use a consistent square footprint, with the die type positioned near the top and the result number centred more directly in the shape.
- Updated `loot.js`, `styles.css`, the stylesheet cache version in `index.html`, and this project state file. No storage or saved data is changed. Awaiting owner visual testing, particularly narrow mobile Safari layouts.

- Follow-up geometry check: refined the D10 silhouette to use ten distinct vertices, matching its ten-sided form. The change is CSS-only.


### Dice silhouette symmetry and result-label positioning — 10 December 2026

- Moved each die label (D4, D6, etc.) below its result number and raised the result number slightly to improve visual balance inside the shape.
- Refined the shapes to use symmetric silhouettes: D4 triangle, D6 square, D8 pointed diamond-like octagon, D10 regular octagon, and matching regular decagon silhouettes for D12 and D20. D100 remains circular.
- Updated `styles.css`, the stylesheet cache version in `index.html`, and this project state file. Dice generation, colours, critical results, animation and saved data are unchanged. Awaiting owner visual testing on desktop and mobile Safari.


### Dice shape and typography polish — 10 December 2026

- Changed the D8 from a concave/star-like polygon to a clean, elongated four-point diamond matching the supplied reference image.
- Increased the D6 result number size to 36px. Increased D10, D12 and D20 result numbers to 34px and moved them higher within their existing symmetrical silhouettes.
- Moved the D100 result number slightly down to improve its visual centring. D4 geometry and existing result placement are unchanged.
- Updated `styles.css`, the stylesheet cache version in `index.html`, and this project state file. Dice generation, colour themes, critical results, animation and saved data are unchanged. Awaiting owner verification on desktop and mobile Safari.


### Dice result sizing and picker layout polish — 10 December 2026

- Increased the D6 result to 40px and moved it higher within its square. Increased the D8 result to 36px. Increased the D100 result to 34px and moved it slightly upwards for better centring.
- Removed the outer background, border and padding from the dice-colour control so the select itself fills the available picker cell.
- Tightened the dice quantity row grid and constrained each +/- button to its grid cell with centred content and clipped overflow. The narrow-screen layout now uses smaller fixed control columns and gaps to prevent plus symbols/buttons overflowing their boxes.
- Updated `styles.css`, the stylesheet cache version in `index.html`, and this project state file. Dice shapes, roll logic, colours, critical results, animation and saved data are unchanged. Awaiting owner verification on mobile Safari and desktop.


### D20 critical result terminology — 10 December 2026

- Renamed the D20 natural 20 callout from **Critical Hit!** to **Critical Success!** and the natural 1 callout from **Critical Miss!** to **Critical Fail!**.
- Detection logic, visual styling, animation and result timing are unchanged. Updated `loot.js` and this project state file. Awaiting owner verification on the live app.


### Dice size and ivory text contrast — 10 December 2026

- Reduced the D6 result tile width slightly to 84px so it sits more proportionately alongside the other dice.
- Moved the D100 result number further upwards for improved visual centring.
- When the Ivory dice colour is selected, both the die type label and rolled result use dark text without a light text shadow for clear contrast. Other colour themes retain their existing light lettering.
- Updated `styles.css`, `loot.js`, the stylesheet cache version in `index.html`, and this project state file. Dice shapes, roll logic, critical results, animation and saved data are unchanged. Awaiting owner verification on desktop and mobile Safari.

### Dice result silhouette refinement — 10 December 2026

- Reduced the D6 result tile width from 84px to 78px.
- Widened and shortened the D8 diamond by increasing its width and changing its aspect ratio, while retaining the four-point silhouette.
- Changed the D10 to a six-sided hexagon.
- Changed the D12 to use the former D10 eight-sided silhouette. The D20 keeps its existing ten-sided silhouette.
- Updated `styles.css`, refreshed the stylesheet cache-busting query in `index.html`, and updated this project state entry. Dice rolling, values, colours, critical results, animation, browser-storage keys and saved user data are unchanged.
- Awaiting owner visual verification on the live GitHub Pages app, especially mobile Safari.


### Dice descriptor spacing refinement — 10 December 2026

- Repositioned each die-type descriptor (D4, D6, etc.) into the same centred vertical stack as its rolled value, with a small 3px gap directly beneath the number.
- Removed the previous absolute bottom positioning and per-die upward number offsets so the number and descriptor move together as one visual group. Dice silhouettes, dimensions, colours, critical callouts, rolling animation and result totals remain unchanged.
- Updated `styles.css`, the stylesheet cache-busting query in `index.html`, and this project state file. No JavaScript, browser-storage keys or saved user data changed.
- Awaiting owner visual verification on the live GitHub Pages app, especially all die shapes on mobile Safari.


### Dice picker decluttering and colour alignment — 10 December 2026

- Removed the explanatory sentence beneath the Dice values panel heading; the heading already explains the purpose and the controls remain self-explanatory.
- Centred the selected dice-colour text within its dropdown, using balanced horizontal padding so the text remains visually centred alongside the native dropdown indicator.
- Updated `index.html`, `styles.css`, the stylesheet cache-busting query, and this project state file. Dice selection, colour options, rolling, results, browser storage and saved user data are unchanged.
- Awaiting owner visual verification on desktop and mobile Safari.


### Player temporary hit point fill indicator — 10 December 2026

- Added a subtle amber fill to the character Overview's Temporary HP card. The fill starts at 100% when temporary hit points are added, then smoothly shrinks as temporary HP is spent.
- The fill percentage is measured against the highest temporary HP value in the current pool. Increasing the current value resets the pool's visual fill to 100%; reducing it preserves the pool's previous maximum. Reaching zero clears the pool and its fill. Editing the temporary HP value directly establishes a fresh full pool.
- Existing character records remain compatible: records without a temporary-HP maximum use their current temporary HP as the initial maximum. The additional `tempHpMax` field is stored alongside the existing character record; no storage key or existing fields are changed.
- Damage continues to consume temporary HP before normal HP. The fill is also cleared when damage exhausts the temporary HP pool.
- Updated `players.js`, `styles.css`, the stylesheet cache version in `index.html`, and this project state file. Awaiting owner testing on the live app, including increase/decrease behaviour, damage absorption, direct editing and mobile Safari.


### Character spellbook mobile picker — 10 December 2026

- Replaced the character Spellbook's inline datalist/search row with a dedicated modal picker that follows the existing mobile-friendly Items picker shell and touch targets.
- Added live search across spell names, schools, casting time, range, components, duration, descriptions and associated classes.
- Added filters for spell level (including cantrips), class and school of magic. Filter options are derived from the existing `window.SPELLS` dataset (424 spells at implementation time); no separate spell catalogue or external source was introduced.
- Results show spell name, level, school, casting time and range. Selecting a spell adds it to the active character and marks it as Added in the picker; the modal remains open so multiple spells can be selected without reopening it.
- Existing spell record format, character storage key, prepared/known toggles, spell details, spell-slot tracking and Actions integration remain unchanged. The old datalist control and its direct-add handler were removed.
- Updated `players.js`, `index.html`, `styles.css` and this state file. JavaScript syntax check passed; awaiting owner testing on GitHub Pages and mobile Safari, including search, each filter, repeated additions and existing spellbook controls.


### Compact hamburger menu controls — 10 December 2026

- Replaced the text-based **← Menu** controls across all section headers, including Encounters, with a compact 40px square button displaying three horizontal lines.
- Kept the existing `data-back-home` and `#menuToggle` hooks unchanged, so the central delegated navigation behaviour is preserved. Added accessible labels and hover/focus styling; the icon is drawn with CSS and does not rely on an external icon library.
- Updated `index.html`, `styles.css` and this project state file. No JavaScript, browser-storage keys, campaign data, character records or other saved user data changed.
- Awaiting owner visual and navigation testing on the live GitHub Pages app, including mobile Safari.


### Spell filters, dynamic heading and school colour coding — 10 December 2026

- The Spells heading now reflects the active class and level filters: for example, **Druid spells**, **Spells (3)** or **Druid spells (3)**. Cantrips are labelled explicitly. The heading updates immediately when filters change and resets naturally when the spell screen is reopened.
- Added a consistent, subtle colour identity for all eight schools of magic. Spell cards receive a matching left accent and a restrained tinted background, while the school name is shown as a matching colour tag. This works across the full list and remains consistent when the school filter narrows the results.
- Kept the existing school filter, search, collections, favourites, spell details and source data unchanged. No JavaScript storage keys or saved spell preferences were changed.
- Updated `spells.js`, `index.html`, `styles.css` and this state file. Awaiting owner visual and interaction testing on GitHub Pages, especially combinations of class/level/school filters and mobile Safari.


### Roll Engine home-card quick D20 — 10 December 2026

- Added a separate, compact D20 button on the right side of the Roll Engine home banner. It is a sibling control rather than a nested button, so tapping the banner still opens the Roll Engine and tapping the die only rolls.
- The quick die reuses the Roll Engine's existing D20 silhouette, Ruby colour treatment, typography, tumble animation and natural 20/1 critical highlighting. It displays the result on the die; natural 20 and natural 1 also show **Critical Success!** and **Critical Fail!** callouts.
- The roll is independent of the full Dice Values picker and does not change its quantities, results, selected colour, or any saved campaign data. Respects reduced-motion settings and supports repeated taps after each roll completes.
- Updated `index.html`, `styles.css`, `loot.js` and this project state file. Awaiting owner testing on the live GitHub Pages app, especially independent click behaviour, repeat rolls, critical outcomes and mobile Safari.


### Dice silhouette update — 10 December 2026

- Updated the D20 silhouette in the Dice Values results and the home-screen quick D20 to use the six-sided polygon previously used by the D10. The quick D20 shares the same `dice-shape-d20` class, so both appearances stay in sync.
- Changed both D10 and D12 to a five-sided pentagon silhouette. The D4, D6, D8 and D100 silhouettes, dice colours, roll logic, animation and critical-result behaviour are unchanged.
- Updated `styles.css`, the stylesheet cache-busting token in `index.html`, and this project state file. Awaiting owner visual verification on desktop and mobile Safari.


### Roll Engine banner sizing and critical D20 effects — 10 December 2026

- Fixed the Roll Engine home-card wrapper to a defined 142px desktop / 126px mobile height, with the original banner button absolutely filling that space. The floating D20 and its effects no longer contribute to grid sizing, preventing the banner from growing taller than the other home cards.
- Replaced the small visible critical-result labels with animated visual effects while keeping the critical messages available to screen readers. A natural 1 now produces a skull that grows and fades away; a natural 20 produces a warm golden sparkle burst. The die still shows the rolled number and retains its critical outline.
- Kept the existing D20 tumble, quick-roll independence, click handling, random result, and reduced-motion accessibility. Effects are decorative, pointer-transparent and do not alter navigation or saved data.
- Updated `index.html`, `styles.css`, `loot.js` and this project state file. Awaiting owner testing on desktop and mobile Safari, including card-height alignment, repeated rolls, skull/sparkle effects and reduced-motion behaviour.


### Quick D20 face alignment and depth polish — 10 December 2026

- Repositioned the result numeral on the home-screen quick D20 lower so it sits more centrally in the die, and raised the small D20 label so it sits closer to the number.
- Added a restrained layered drop shadow behind the quick die to make it feel raised above the Roll Engine banner. Hover and pressed states retain a slightly adjusted shadow for depth.
- No changes to die dimensions, banner height, roll outcomes, animation timing, critical effects, navigation or saved data. Updated `styles.css`, the stylesheet cache-busting token in `index.html`, and this project state file. Awaiting owner visual verification on desktop and mobile Safari.


### Keep Roll Engine available in Player mode — 10 December 2026

- Removed the Roll Engine (`loot`) from the Player-mode hidden-screen list. The Roll Engine home card, including its quick D20 control, now remains visible when Player mode is selected so players can use the dice roller.
- Encounters, Locations and NPCs remain hidden in Player mode as before. DM mode and the stored interface-mode preference are unchanged; no user data or storage keys changed.
- Updated `app.js` and this project state file. Awaiting owner verification on the live app, including switching between DM and Player modes.


### Rotate the Roll Engine D12 silhouette — 10 December 2026

- Changed the Roll Engine D12 result shape to use the same six-sided silhouette as the D20, rotated 90 degrees. The D12 result text remains upright; only the outline orientation changes.
- The Dice Values D20 and home-screen quick D20 remain unchanged, as do die colours, roll behaviour, animation and saved data. Updated `styles.css`, the stylesheet cache-busting token in `index.html`, and this project state file. Awaiting owner visual verification on desktop and mobile Safari.


### Roll Engine home-card alignment and persistent quick-die colour — 10 December 2026

- Changed the Roll Engine wrapper to stretch to the home grid row height rather than imposing a shorter fixed height. The card itself remains absolutely positioned to fill the wrapper, while the quick D20 remains an independent absolutely positioned sibling floating above the card; it does not contribute to layout sizing or padding.
- Explicitly retained the D20's ruby gradient for normal, hover, active and focus states so the global button interaction background cannot wash out its colour.
- Updated `styles.css`, the stylesheet cache token in `index.html`, and this project state file. No JavaScript, navigation, dice outcomes, animations, browser-storage keys or saved user data changed.
- Awaiting owner visual and interaction testing on the live GitHub Pages app, including desktop, mobile Safari, hover and repeated taps.


### Add faceted ruby shading to the Roll Engine D20 — 10 December 2026

- Styled the home-menu quick D20 with a faceted gemstone finish inspired by the user's supplied geometric D20 reference: six individually shaded red facet regions, a central hexagonal face, and dark red internal seams.
- Retained the existing D20 silhouette, number/label, quick-roll action, roll animation and critical effects. Hover, active and focus states preserve the ruby finish.
- CSS-only change plus stylesheet cache refresh; no JavaScript, navigation, dice outcomes, storage keys or saved user data changed.
- Awaiting owner visual testing on the live app, including desktop and mobile Safari.


### Fix quick D20 wrapper height and menu overlap — 10 December 2026

- Corrected the Roll Engine wrapper after the previous auto-height override collapsed its layout footprint while its card and D20 children were absolutely positioned.
- Restored an explicit 142px desktop row height and 112px mobile row height to match the home-card sizing rules, keeping the D20 vertically centred within the Roll Engine card.
- Raised the wrapper stacking context above the following grid item so the floating die cannot be covered by the Characters card. The die remains a separate interactive button; its faceted ruby finish and roll behaviour are retained.
- Updated CSS, stylesheet cache token and project state only. No JavaScript, navigation, dice logic, storage keys or saved user data changed.
- Awaiting owner verification on the live app, especially the home-menu order and quick D20 click behaviour on mobile Safari.


### Match Roll Engine card height to the other home cards — 10 December 2026

- Corrected the previous wrapper-height approach: the Roll Engine wrapper now participates in the home grid's normal sizing, and its actual loot-card button remains in normal flow with the same 142px minimum height as the other home cards.
- The quick D20 remains absolutely positioned over the wrapper, so it does not contribute to the card's height or padding. The wrapper retains its stacking order to prevent the following Characters card covering the die.
- Removed the fixed 142px desktop / 112px mobile wrapper sizing effect through a final targeted CSS override. No JavaScript, navigation, dice logic, saved data or storage keys changed.
- Refreshed stylesheet cache token. Awaiting owner confirmation on the live app at desktop and mobile widths.


### Correct Roll Engine responsive card height and D20 facet seams — 10 December 2026

- The user's latest mobile screenshot showed the Roll Engine card at 142px while neighbouring cards are 82px (78px on narrow screens). Matched the Roll Engine wrapper and card to the same responsive minimum heights: 142px desktop, 82px mobile, 78px at 360px and below. The quick D20 remains absolutely positioned and does not set row height.
- Corrected the geometric facet seam paths to match the supplied reference: top triangular face, straight upper crossbar, two long diagonals meeting at the lower centre, side facets and the split lower facets.
- Kept the existing ruby red shading, D20 silhouette, roll action, animation, overlay stacking and saved data unchanged. CSS and stylesheet cache token only.
- Awaiting owner visual testing on live app, particularly mobile menu height and the facet line positions.


### Match ruby shading to individual D20 facets — 10 December 2026

- Replaced the broad conic shading overlay with an SVG facet map whose individual polygon fills follow the corrected internal seam geometry. Each triangular/central face now has its own red gradient and brightness, with dark red borders aligned to the facet boundaries.
- Kept the D20 silhouette, dimensions, quick-roll interaction, animation, hover colour retention, overlay stacking and home-card sizing unchanged.
- CSS-only visual update plus stylesheet cache refresh. No JavaScript, navigation, dice outcomes, storage keys or saved user data changed.
- Awaiting owner visual verification on desktop and mobile Safari.


### Replace section menu glyphs with a home icon — 10 December 2026

- Replaced the three-line hamburger glyph on all shared `.back-home.back-home--icon` controls with a gold outlined house icon, clearly communicating return to the main dashboard rather than opening a navigation drawer.
- All section return controls use the shared class, including Encounters, Campaign, Quick Reference, Roll Engine, Characters, NPCs, Magical Items, Spells, Locations and placeholder screens. Button size, placement, background, accessibility labels and navigation handlers remain unchanged.
- CSS-only icon update plus stylesheet cache refresh. No JavaScript, navigation logic, saved data or storage keys changed.
- Awaiting owner visual verification on desktop and mobile Safari.


### Remove the D20 caption from the home quick-roll die — 10 December 2026

- Removed the visible "D20" label from the home-screen quick die; its shape makes the die type clear, while its accessible label and title still identify the quick-roll action for assistive technology.
- Centred the roll result within the die face now that the caption is gone. No other dice labels or the Dice Values panel changed.
- Updated the home markup, CSS and project state. No JavaScript, roll behaviour, animations, saved data or storage keys changed.
- The bone/ivory visual direction was discussed as a proposed next design: individual warm ivory and aged-yellow facets with the rolled number styled as a recessed engraving. Awaiting owner approval before changing the existing ruby finish.


### Give the home quick D20 an aged bone finish — 10 December 2026

- Replaced the home quick D20's ruby facet palette with warm ivory, bone-white, aged cream and honey-ochre facet shading. Each polygon follows the established facet boundaries; seams use muted brown/ochre rather than red.
- Added restrained surface grain and warm highlights. Styled the rolled number in dark bone-brown with offset light/dark text shadows to suggest a recessed engraving.
- Removed caption remains absent; D20 dimensions, silhouette, home-card sizing, quick-roll action, animation, critical effects and navigation remain unchanged.
- CSS-only update plus stylesheet cache refresh. No JavaScript, dice logic, storage keys or saved user data changed.
- Awaiting owner visual testing on desktop and mobile Safari; the engraved-number effect is an approximation using CSS text shadows, not a true 3D indentation.


### Whiten the home quick D20 and refine its numeral — 10 December 2026

- Shifted the faceted bone finish away from yellow/ochre towards cleaner ivory-white, with subtle cool grey shading and restrained neutral seams.
- Darkened the rolled number to deep charcoal-brown and reduced its size slightly (25px desktop / 23px mobile) so it sits more comfortably within the central face.
- Kept the D20 silhouette, facet geometry, dimensions, quick-roll action, animation, critical effects, navigation and saved data unchanged. CSS-only visual refinement plus stylesheet cache refresh.
- Awaiting owner visual verification on the live app, including mobile Safari.


### Quick D20 initial face and rolling display — 10 December 2026

- The home-screen quick D20 now displays **20** on first load, making the die type immediately recognisable without a separate caption.
- When tapped, the numeral disappears during the roll rather than changing to an ellipsis; the rolled result appears when the existing roll animation settles.
- Critical success/fail effects, roll timing, repeat-tap protection, reduced-motion handling, accessibility labels, die styling and all saved data remain unchanged.
- Updated `index.html`, `loot.js` and this project state file. Awaiting owner testing on the live app, including desktop and mobile Safari.


### Add scattered wear to the ivory quick D20 — 10 December 2026

- Added a restrained, scattered brown patina to the home quick D20: soft irregular smudges and small worn patches across several facets, rather than an even tint or yellow wash.
- Kept the clean ivory base, grey facet shading, dark numeral, dice geometry, click/roll behaviour, animation, critical effects and saved data unchanged.
- CSS-only visual refinement plus stylesheet cache refresh. Awaiting owner visual verification on desktop and mobile Safari.


### Red dragon Encounters home-card artwork — 10 December 2026

- Replaced the previous Encounters menu illustration with a custom red dragon breathing fire over a dark fantasy city, inspired by the user's supplied reference image.
- Embedded the optimised artwork within the existing `encounters-dragon.svg` asset so the home-card markup, image loading behaviour, navigation, badge and accessibility treatment remain unchanged.
- Removed the previous colour-shifting filter from the artwork while retaining the restrained dark overlay that keeps the card title readable. Updated the stylesheet cache token.
- No JavaScript, browser-storage keys, campaign records or saved user data changed. Awaiting owner visual verification on desktop and mobile Safari.


### Forest-green cartographer's study background for Quick Reference — 10 December 2026

- Created and added a custom wide-format fantasy cartographer's desk background inspired by the user's supplied reference: aged maps, rolled scrolls, quill and inkwell, brass compass and magnifier, dark green leather books and warm lamplight.
- Added a dark forest-green overlay so the artwork supports rather than competes with Quick Reference content. The existing coloured rule-family accents, pink Circle Magic treatment, headings, search, expandable groups and entry styling remain intact.
- Made the section background full-width while keeping the content aligned to its existing 1080px reading width. Used a fixed desktop background and a scroll-attached mobile fallback for Safari compatibility.
- Added `quickref-cartographer.webp`, updated `styles.css`, refreshed the stylesheet cache token in `index.html`, and documented the change here.
- No JavaScript, navigation, campaign data, browser-storage keys or saved user data changed. Awaiting owner visual verification on desktop and mobile Safari.


### Fix Quick Reference background upload and reposition Encounters artwork — 10 December 2026

- Diagnosed the missing Quick Reference background: the previously committed WebP was truncated during upload (the file header declared a larger image than the stored file contained). Replaced it with a freshly encoded, complete WebP version at the same repository path, preserving the existing CSS reference.
- Changed the Encounters card artwork crop from vertical centre to 78% on desktop and mobile, revealing more of the lower part of the dragon illustration without changing the card dimensions or markup.
- Updated `styles.css`, refreshed the stylesheet cache token in `index.html`, and documented the fix.
- No JavaScript, navigation, campaign data, browser-storage keys or saved user data changed. Awaiting owner visual verification on desktop and mobile Safari.


### Add cartographer artwork to Quick Reference home button — 10 December 2026

- Added a dedicated wide-format Quick Reference home-card illustration based on the cartographer's study theme: forest-green framing, glowing open-book motif, parchment maps, rolled scrolls, a quill, brass compass and magnifying glass.
- Applied the artwork as the Quick Reference menu button background while keeping its existing button element, `data-screen="quickref"` navigation, layout grid and accessible text content intact. The title/subtitle/icon are visually hidden because the illustration already contains the Quick Reference label and supporting text.
- Optimised the image to WebP for home-screen loading and mobile Safari. Added `quickref-home-card.webp`, updated `styles.css`, refreshed the stylesheet cache token in `index.html`, and documented the change.
- No JavaScript, navigation handlers, campaign data, browser-storage keys or saved user data changed. Awaiting owner visual verification on desktop and mobile Safari.


### Correct Quick Reference home card artwork and layout — 10 December 2026

- Replaced the previous menu-card artwork that contained baked-in lettering with a clean, text-free cartographer's desk illustration.
- Restored the existing Quick Reference card title, subtitle and icon by removing the CSS that hid them.
- Removed the custom oversized height, zero padding, custom border and hidden icon rules. The card now inherits the same dimensions, padding, responsive sizing, border treatment and text layout as the other home menu cards.
- Added a dark forest-green left-to-right fade over the artwork so the original live text remains legible, with the parchment and cartographer details visible toward the right.
- Added `quickref-home-card-clean.webp`, updated `styles.css`, refreshed the stylesheet cache token in `index.html`, and documented the change.
- No JavaScript, navigation, campaign data, browser-storage keys or saved user data changed. Awaiting owner visual verification on desktop and mobile Safari.


### Match Quick Reference artwork fade to the other home cards — 10 December 2026

- Compared the Quick Reference treatment with Campaign, Characters and Roll Engine. The other cards use a separate pseudo-element artwork layer with a left-to-right CSS mask, muted colour treatment and image opacity; Quick Reference instead had an opaque green gradient directly on the card background.
- Replaced the opaque background treatment with the same masked pseudo-element technique and matching mask stops used by the other illustrated cards.
- Kept Quick Reference's green identity through a restrained green-tinted overlay and colour adjustment, while allowing the artwork to blend naturally into the card rather than forming a dark text panel.
- Retained the native shared card dimensions, live title/subtitle, navigation and mobile layout. Updated `styles.css`, refreshed the stylesheet cache token in `index.html`, and documented the change.
- No JavaScript, navigation, campaign data, browser-storage keys or saved user data changed. Awaiting owner visual verification on desktop and mobile Safari.


### Unify dark-left image treatment across illustrated home menu cards — 10 December 2026

- Applied the stronger dark-left-to-clear-right gradient treatment the user preferred on Quick Reference to all illustrated home menu cards: Campaign, Quick Reference, Encounters, Roll Engine, Characters and Locations.
- Preserved each card's own colour identity (blue/grey, green, red, warm amber, muted green and parchment brown) while using consistent gradient stops: strong dark contrast behind the title and subtitle, a gradual transition through the middle, and substantially clearer artwork on the right.
- Removed the previous left-to-right CSS image masks from Campaign, Quick Reference, Characters, Locations and Roll Engine. Those masks had hidden the artwork on the left instead of providing the darker text backing. Encounters' existing overlay was adjusted to the same gradient profile.
- Kept card dimensions, text, badges, artwork positioning, navigation, responsive layout and image assets unchanged. Updated `styles.css`, refreshed the stylesheet cache token in `index.html`, and documented the change.
- No JavaScript, navigation, campaign data, browser-storage keys or saved user data changed. Awaiting owner visual verification on desktop and mobile Safari.


### Apply consistent strong left-side contrast to all illustrated cards — 10 December 2026

- Finalised the shared dark-left gradient on the base artwork layers for Campaign, Quick Reference, Encounters, Roll Engine, Characters and Locations.
- The gradient is intentionally strongest behind the text (94% dark tint at the left, easing through 82% and 42% to 12% at the right) so headings remain crisp while artwork remains visible.
- Removed the previous CSS masks that were fading the artwork itself out at the left. Each card retains its own subtle section-colour tint and existing image treatment.
- Kept all original card sizes, live text, badges, art positioning, navigation and mobile layout. Updated the stylesheet cache token. No JavaScript or saved user data changed. Awaiting owner visual verification on desktop and mobile Safari.


### Revert unified menu card fades — 10 December 2026

- At the user's request, reverted the latest change that applied a stronger dark-left gradient to all illustrated home cards.
- Restored `styles.css` to the exact version immediately before that change (commit `13059bc982a658f32f675e8da176df5cc2757cd1`). This returns Campaign, Encounters, Roll Engine, Characters and Locations to their prior individual image fades, and restores the previous Quick Reference masked fade.
- Updated the stylesheet cache token in `index.html` so browsers load the reverted styling.
- No JavaScript, navigation, card content, artwork assets, campaign data, browser-storage keys or saved user data changed. Awaiting owner visual verification on desktop and mobile Safari.


### Rename Campaign home menu button — 10 December 2026

- Renamed the home-screen menu button from “Campaign” to “Campaign journal”, as requested.
- Left the campaign screen, navigation target, session descriptions, campaign data, badges and all other functionality unchanged.
- Updated only the visible button label in `index.html`; no JavaScript or saved user data changed.
- Awaiting owner visual verification in the live app.


### Refine home-menu D20 placement and roll animation — 10 December 2026

- Adjusted the independent quick-roll D20 on the Roll Engine home card so it sits slightly higher and further right, with a subtle 7-degree tilt for a less mechanically centred appearance.
- Added a click animation that spins rapidly at first, decelerates through a couple of small vertical bounces, and settles at the new resting angle. Kept the existing die art, random result, critical success/failure effects, click isolation and accessibility labels.
- Matched the existing quick-roll completion delay to the 1.08-second animation. Preserved the reduced-motion path, which skips the animation and reports the result immediately.
- Scoped the CSS to `.quick-d20-button` only; other dice in the Roll Engine and encounters are unaffected. Updated `styles.css`, `loot.js`, stylesheet cache token in `index.html`, and this project state.
- No navigation, campaign data, browser-storage keys or saved user data changed. Awaiting owner visual verification on desktop and mobile Safari.


### Smooth clockwise home D20 roll — 10 December 2026

- Reworked the independent home-menu D20 animation so it rotates continuously clockwise through three full turns instead of alternating rotational direction.
- The die accelerates into the spin, decelerates sharply as it lands, makes a restrained vertical bounce, and settles without a final rotational wobble.
- Matched the CSS animation duration to the existing 1.08-second result-display delay. Preserved the die's position, appearance, click handling, random result, critical effects and reduced-motion behaviour.
- Updated `styles.css`, refreshed the stylesheet cache token in `index.html`, and documented the change here. No JavaScript, navigation, storage keys or saved user data changed.
- Awaiting owner testing on the live GitHub Pages app, especially the feel of the clockwise spin and landing bounce on mobile Safari.


### Restore charcoal Quick Reference card fills — 10 December 2026

- Replaced the later solid forest-green fill on Quick Reference rule-group boxes with a translucent deep charcoal/slate surface, allowing the cartographer background to remain subtly visible.
- Removed the later global green border override so each rules group retains its existing individual accent-coloured outline. Kept the coloured heading text and softened matching heading gradient, restored neutral light-grey body text and neutral charcoal empty-state fill.
- Preserved the forest-green section artwork/background, pink Circle Magic accent, layout, content, expand/collapse behaviour and all navigation. CSS-only visual change plus stylesheet cache refresh; no JavaScript, storage keys or saved user data changed.
- Awaiting owner visual testing on the live app, including mobile Safari.


### Refine home-menu D20 into one continuous roll — 10 December 2026

- Replaced the previous multi-stage spin, which made several large rotational jumps between keyframes, with one continuous clockwise spin that eases smoothly as the die lands.
- Each click now chooses a slightly different number of full turns (four to six), then uses a small, damped vertical landing bounce. The die begins from its existing resting tilt and returns to that same resting angle without a rotational snap.
- Removed animated filter changes from the roll to reduce repaint/compositing work, particularly on mobile Safari. Kept the 1.08-second result timing, random D20 value, critical success/failure effects, click isolation, die position/art and reduced-motion behaviour.
- Updated styles.css, loot.js, the stylesheet cache token in index.html, and this project state. No navigation, campaign data, browser-storage keys or saved user data changed.
- Awaiting owner testing on the live GitHub Pages app, especially smoothness and landing feel on iPhone Safari.

### Spells home-card arcane artwork — 10 December 2026

- Added a dedicated wide-format, text-free arcane ritual illustration to the Spells home-menu card, inspired by the supplied reference and generated to fit the existing dark-fantasy menu style.
- Applied the same soft masked artwork fade used by the illustrated menu cards, with a restrained cool blue/cyan treatment that complements the existing Spells accent colour. The live title, subtitle, spell-count badge, card dimensions and navigation remain unchanged.
- Added the optimised `spells-home-card.webp` asset, updated `styles.css`, refreshed the stylesheet cache token in `index.html`, and documented the change here.
- No JavaScript, spell content, navigation handlers, browser-storage keys or saved user data changed. Awaiting owner visual testing on desktop and mobile Safari.

### Magical Items home-card enchanted relic artwork — 10 December 2026

- Added a dedicated wide-format illustration inspired by the supplied reference: a jewel-set enchanted ring, a glowing spectral lantern and an ornate serpent-headed staff, arranged as a fantasy still life.
- Applied a soft masked fade consistent with the other illustrated home-menu cards, retaining the Magical Items card's established violet/gold accent palette and keeping its title, subtitle, badge, dimensions and navigation clear.
- Added the optimised `magical-items-home-card.webp` asset, updated `styles.css`, refreshed the stylesheet cache token in `index.html`, and documented the change here.
- No JavaScript, magical-item content, navigation handlers, browser-storage keys or saved user data changed. Awaiting owner visual testing on desktop and mobile Safari.

### NPCs home-card market artwork — 10 December 2026

- Added a wide-format medieval-fantasy market illustration inspired by the supplied reference, featuring merchants, travellers, a guard, colourful stalls and a distant civic hall.
- Kept the left side darker and less busy for menu text, then applied the same soft masked fade used by the Spells and Magical Items cards. The artwork is subtly graded to complement the NPCs card's established forest-green accent.
- Added the optimised `npcs-home-card.webp` asset, updated `styles.css`, refreshed the stylesheet cache token in `index.html`, and documented the change here.
- No JavaScript, NPC content, navigation handlers, browser-storage keys or saved user data changed. Awaiting owner visual testing on desktop and mobile Safari.

### Home D20 touch target and position — 10 December 2026

- Increased the independent home D20 button's invisible clickable area to 100×100 px on desktop and 88×88 px on mobile, while keeping the visible carved die at its existing 76 px / 66 px size.
- Shifted the D20 slightly right and upwards. Updated the hover, active, critical-result and spin-bounce transforms together so the animation lands at the new resting position without a snap.
- Kept the larger target confined to the D20 button; it does not change the Roll Engine card or other menu buttons. Refreshed the stylesheet cache token.
- No JavaScript, navigation, dice logic, browser-storage keys or saved user data changed. Awaiting owner testing on desktop and mobile Safari, especially taps around the visible die edges and adjacent menu card.

### Home D20 invisible touch target refinement — 10 December 2026

- Removed the browser's visible button/focus/tap-highlight treatment from the expanded D20 hit area in default, hover, active and focused states. The die artwork remains on its clipped pseudo-elements, while the larger surrounding hit area stays transparent.
- Refreshed the stylesheet cache token. No JavaScript, dice behaviour, navigation, storage keys or saved user data changed.
- Awaiting owner verification on iPhone Safari that the white rectangle is gone and the larger hit area still works.

### Home D20 subtle blood-speckle detail — 10 December 2026

- Added a handful of tiny, irregular dark-red flecks to the white D20's face, using transparent radial-gradient marks on the existing full-face number layer.
- Kept the speckles restrained and away from the central result numeral so the ivory facets and engraved number remain readable. The D20 hit area, animation, focus treatment and surrounding menu are unchanged.
- Refreshed the stylesheet cache token. No JavaScript, dice logic, navigation, storage keys or saved user data changed. Awaiting owner visual testing.

### Home D20 blood-speckle positioning refinement — 10 December 2026

- Corrected the blood-fleck CSS so each fleck uses its own explicit position within the D20 face, rather than positioning whole-face gradients (which caused them to collapse visually into a central dot).
- Added a restrained scatter of 16 tiny red flecks in varied sizes around the outer facets, leaving the central result numeral clear.
- Kept the white faceted finish, hitbox, focus transparency and roll animation unchanged. Refreshed the stylesheet cache token.
- No JavaScript, dice logic, navigation, storage keys or saved user data changed. Awaiting owner visual testing on desktop and mobile Safari.

### Home D20 speckle area scaled to visible die — 10 December 2026

- Scaled the complete speckle pattern to 72% of the number layer and centred it, so the flecks sit within the visible D20 face instead of extending into the larger transparent touch target around it.
- The individual fleck positions, sizes, colour variation and clear centre remain unchanged. Hitbox, animation, button transparency and dice logic are untouched.
- Refreshed the stylesheet cache token. Awaiting owner visual testing on desktop and mobile Safari.

### Campaign session parchment styling — 10 December 2026

- Restyled the existing Campaign session cards as aged parchment using CSS-only layered gradients, subtle paper grain, warm edge shading and a restrained inset border/shadow.
- Shifted session text and editable fields to readable dark brown tones, and softened the nested weather, prompt and event surfaces so they sit naturally on the paper rather than retaining stark charcoal panels.
- Kept the session structure, weather/time-of-day data attributes, event colours, controls, responsive layout, JavaScript, browser-storage format and saved campaign data unchanged.
- Updated `styles.css`, refreshed the stylesheet cache token in `index.html`, and documented the change here.
- Awaiting owner visual testing on the live app, especially the parchment contrast and readability on mobile Safari.

### Warm antique-bronze home D20 finish — 10 December 2026

- Recoloured the independent home-menu D20 from bright ivory to a muted aged-bronze / weathered parchment palette so it sits more naturally against the warm brown dice artwork on the Roll Engine card.
- Reworked the individual facet fills, dark bronze seam lines, soft highlights and surface grain; retained the dark engraved result numeral and existing small dried-blood flecks.
- Preserved the die's size, position, enlarged invisible touch target, click handling, random result, clockwise spin/landing animation, critical effects and reduced-motion behaviour.
- CSS-only change in `styles.css`; refreshed the stylesheet cache token in `index.html`. No JavaScript, navigation, browser-storage keys or saved user data changed.
- Awaiting owner visual testing on the live app, especially whether the warmer finish blends with the background while keeping the result easy to read.

### Restore transparent D20 touch area — 10 December 2026

- Corrected a CSS cascade conflict: the antique-bronze face override had reapplied an opaque gradient to the full 100×100 px D20 button, including its enlarged invisible touch area.
- Reasserted a transparent background, border, outline and box shadow on the button in every interaction state. The visible bronze die remains painted by its inset pseudo-element artwork, not by the button surface.
- Preserved the 100×100 px desktop / 88×88 px mobile hit target, die artwork, number, flecks, click handling, spin animation and critical effects.
- CSS-only fix in `styles.css`; refreshed the stylesheet cache token in `index.html`. No JavaScript, campaign data, browser-storage keys or saved user data changed.
- Awaiting owner confirmation that the transparent hit area is restored on the live app, especially on iPhone Safari.

### Worn parchment session edges and paper-toned controls — 10 December 2026

- Refined Campaign session cards with a subtly irregular polygon silhouette, creating lightly worn/cut paper edges rather than smooth rounded rectangles. The irregularity is restrained and sits outside the padded content area.
- Recoloured the session's Time passed, Long rest and Add entry controls with warm parchment/aged-wood surfaces, brown lettering and soft inset highlights so they belong visually to the journal. The Add entry menu now uses matching paper tones.
- Kept the two compact session actions side-by-side and Add entry full-width on mobile, retaining 46px minimum touch height and responsive wrapping.
- CSS-only update in `styles.css`; refreshed the stylesheet cache token in `index.html`. Existing session data, weather, event actions, navigation, JavaScript and browser storage are unchanged.
- Awaiting owner visual testing on iPhone Safari for edge appearance, button fit and tap behaviour.

### Complete Campaign journal parchment styling — 10 December 2026

- Extended the parchment palette to the remaining Campaign journal surfaces: the New session folder tab, empty-entry placeholder, Add entry menu and the forms/composers opened inside a session.
- Styled composer headings, labels, inputs, selects, textareas, time presets, helper text and action buttons with warm paper/wood colours, retaining a darker bronze primary action for clear hierarchy.
- Also applied the paper palette to the standalone new-session editor so the creation flow matches the journal cards.
- Kept all controls, event creation handlers, form fields, session data, responsive layout and storage unchanged. CSS-only update in `styles.css`; refreshed the stylesheet cache token in `index.html`.
- Awaiting owner visual testing on mobile Safari, especially the entry menu, forms, empty state and New session editor.

### Deeply weathered parchment session backgrounds — 10 December 2026

- Increased the distress level of the large Campaign session sheets to better match the supplied crumpled, aged parchment reference: irregular hand-torn silhouette, stronger darkened perimeter, mottled stains, fine paper grain and layered crease/fold highlights and shadows.
- Kept the foreground weather, event and action panels intact so their text remains clear against the more expressive paper beneath them.
- Implemented the creases as CSS-only gradient layers, with no external image asset or added dependency. The pseudo-element texture layers remain pointer-transparent and behind session content.
- Updated `styles.css`, refreshed the stylesheet cache token in `index.html`, and documented this change. No JavaScript, event handlers, session records, storage keys or saved campaign data changed.
- Awaiting owner visual testing on desktop and mobile Safari to judge the crease intensity, torn silhouette and content readability.

### Revert sharp torn session edges — 10 December 2026

- Removed the latest heavily distressed parchment override after owner feedback that the repeated sharp zig-zag edges looked too angular.
- Restored the previous softer, lightly irregular session-card silhouette and its original parchment texture treatment. Retained the earlier paper-toned controls, weather/event panels, entry forms and New session tab.
- This is a CSS-only rollback of the latest distress layer; no JavaScript, campaign/session data, event content, controls or browser storage changed.
- Refreshed the stylesheet cache token in `index.html` and documented the visual rollback here.
- Awaiting owner confirmation that the gentler edges are preferable on the live app.

### Tavern-style Campaign Quest Board — 10 December 2026

- Re-themed the existing Campaign Quests accordion as a tavern noticeboard using CSS-only layered oak plank gradients, wood-grain bands, a dark inset frame and a raised wooden title plaque labelled “Quest Board”.
- Recast each existing quest card as a pinned parchment notice with warm paper gradients, subtle irregular edges, a small brass pin and soft shadow. Pin colours reflect the existing status: brass for active, green for completed, red for failed and muted grey for paused.
- Added a responsive two-column/auto-fit notice layout on wider screens and a single-column layout on mobile. Expanded quest fields, status selector, remove action, quest composer and empty state use coordinated parchment/wood colours.
- Preserved the existing quest data model, status values, edit/remove handlers, accordion behaviour, counts and browser storage. Only CSS and the visible heading text changed; no JavaScript or saved data changed.
- Refreshed the stylesheet cache token in `index.html`. Awaiting owner visual testing on desktop and mobile Safari, especially quest expansion, status colours and narrow-screen layout.

### Quest Board count alignment — 10 December 2026

- Moved the combined quest total and active count to the left side of the wooden Quest Board title plaque, leaving the generated accordion expand/collapse plus/minus control clear on the right.
- Added responsive left/right padding and a bounded count width with ellipsis so longer totals do not collide with the title or expand control on narrow mobile screens.
- CSS-only change in `styles.css`; refreshed the stylesheet cache token in `index.html`. No quest markup, counts, JavaScript, accordion behaviour or saved campaign data changed.
- Awaiting owner confirmation on desktop and mobile Safari.

### Session tab overlap and Quest Board affordances — 10 December 2026

- Extended and widened the New session folder tab and pulled it farther underneath the first parchment session card, removing the visible dark seam between the tab and paper. Added matching desktop/mobile sizing.
- Increased contrast for Active, Completed, Failed and Paused status pills on the pinned quest notices; Active now uses a darker brown label on a clearer pale badge.
- Explicitly set the quest expand icon to a plus in its closed state and rotate it 45 degrees into a cross when the quest details open, matching the rest of the app's expand affordance.
- CSS-only update in `styles.css`; refreshed stylesheet cache token in `index.html`. No quest/session JavaScript, stored data or handlers changed.
- Awaiting owner confirmation on desktop and mobile Safari.

### Campaign journal event accents and spacing — 10 December 2026

- Increased the visibility of event categories on the light parchment session cards with stronger, more saturated coloured left rails and softly tinted matching icon tiles. Distinct colours remain assigned to encounters, shops, NPCs, notes, time/rest, loot, magic items, quests and weather.
- Tightened the vertical rhythm of event cards: reduced list gaps, card padding, icon dimensions and secondary text spacing. Kept expandable summaries and the existing mobile metadata layout intact.
- Scoped all changes to events inside `.campaign-session`; the Quest Board and other application sections are unaffected.
- CSS-only update in `styles.css`; refreshed stylesheet cache token in `index.html`. No event data, JavaScript, edit/expand handlers or browser storage changed.
- Awaiting owner visual testing on mobile Safari for category contrast, compactness and readability.

### Campaign journal full-height event icons — 10 December 2026

- Enlarged the event category icons from small square badges into taller, full-height coloured tabs at the left of each journal entry. The icon column stretches with the entry content, so longer descriptions do not leave the marker short.
- Increased icon size and category-tinted background strength while retaining each existing category colour and the compact event spacing.
- Adjusted the mobile grid so the icon spans the title and timestamp rows, keeping text alignment tidy and touch/expand behaviour unchanged.
- CSS-only update in `styles.css`; refreshed stylesheet cache token in `index.html`. No event markup, JavaScript, data or browser storage changed.
- Awaiting owner testing on mobile Safari for icon proportions and readability.

### Unified Campaign Add entry menu — 10 December 2026

- Removed the standalone Time passed and Long rest buttons from each session card and moved both actions into the Add entry menu. Their existing time-advance and long-rest composers, validations and save handlers are retained; selecting either now closes the menu before opening its existing composer.
- Reordered menu choices to: Note, Time passed, Long rest, Encounter, Weather, Quest, then Location, NPC, Magical item and Loot.
- Renamed “Quest or goal” to “Quest” in the menu and relevant composer labels.
- Made the Add entry menu full-width beneath its trigger, with a two-column grid on desktop and mobile, reducing the session card's permanent control footprint.
- Updated `campaign.js` and `styles.css`; refreshed the stylesheet cache token in `index.html`. Existing event kinds, session records, quest linking, time calculations, rest duration/wake-up validation and browser storage remain unchanged.
- Awaiting owner testing on mobile Safari, especially opening Time passed/Long rest from the menu and saving each composer.

### Campaign journal ribbon and compact event refinements — 10 December 2026

- Reworked each session event's left edge into a full-height category ribbon, using stronger, darker category-specific colour gradients with a high-contrast icon. Existing event colours remain distinct; both Time passed and Long rest use the purple time ribbon.
- Tightened the event list to a 2px gap and reduced vertical padding while keeping titles, descriptions and timestamps readable. The ribbon stretches to the full height of each event, including multi-line entries; edit controls remain indented clear of the ribbon.
- Styled native number input steppers with a light colour scheme and muted parchment-toned controls to avoid the black spinner appearance on pale forms.
- Adjusted the New session tab overlap and stacking so it sits above the first sheet edge, and softened the top border where the tab meets the paper to remove the visible dark seam.
- CSS-only update in `styles.css`; refreshed stylesheet cache token in `index.html`. No campaign JavaScript, event data, handlers or browser storage changed.
- Awaiting owner testing on mobile Safari, especially the session tab join, numeric input controls and ribbon height/spacing.

### Campaign banner selector and tab navigation — 10 December 2026

- Added left/right campaign tab navigation arrows using the same compact arrow-button pattern as the Players section. Arrows scroll the horizontal campaign strip by a viewport-sized step and disable at either end; the active campaign is automatically brought into view when tabs are rendered.
- Reworked campaign names into small heraldic banner tabs with dark timber styling for inactive campaigns and a prominent warm parchment/gold banner for the active campaign.
- Added an explicit CURRENT marker to the selected campaign and stronger contrast, border and inset highlights so it is immediately clear which campaign is open.
- Preserved campaign switching, creation, rename and activeCampaignId persistence. Updated `campaign.js`, `index.html` and `styles.css`; refreshed the stylesheet cache token. No campaign records or storage keys changed.
- Awaiting owner testing on desktop and mobile Safari, particularly arrow scrolling, long campaign names and current-campaign visibility.

### Campaign mobile readability and session layout polish — 10 December 2026

- Simplified the Quest Board summary count to show only the number of active quests (for example, “1 active”), removing the total quest count.
- Lightened inactive campaign banner tabs with warmer wood tones, brighter borders and stronger cream text so campaign names remain readable on mobile.
- Removed the negative overlap from the New session folder tab so it sits above the first parchment session card rather than covering its heading/content on narrow screens. The tab remains right-aligned and retains its parchment styling.
- Updated `campaign.js`, `styles.css` and the stylesheet cache token in `index.html`. No campaign/session data, storage keys, event handlers or other functionality changed.
- Awaiting owner testing on the live app, especially mobile Safari.

### Campaign journal arrow styling — 10 December 2026

- Matched the Campaign banner selector's left/right arrow buttons to the Players section navigation treatment: blue-grey button fill, slate border, pale text, rounded corners and green active-state border/text.
- Kept the existing arrow dimensions, placement, scroll step, disabled logic and campaign tab styling unchanged. Disabled arrows retain the muted opacity treatment.
- CSS-only visual change in `styles.css`; refreshed the stylesheet cache token in `index.html`. No JavaScript, campaign data, storage keys or handlers changed.
- Awaiting owner visual testing on desktop and mobile Safari.

### Home-menu D20 visual size refinement — 10 December 2026

- Reduced the visible D20 face artwork by approximately 10% on desktop and mobile by increasing only the inset of its decorative pseudo-elements and reducing the result numeral size proportionally.
- Preserved the button's 100×100 px desktop and 88×88 px mobile dimensions, so the invisible touch target is unchanged.
- Left all transforms, hover/active scaling, roll keyframes, spin angle, animation timing and JavaScript untouched. The smaller artwork remains centred within the same hit area.
- CSS-only update in `styles.css`; refreshed the stylesheet cache token in `index.html`. No data, navigation, storage or handlers changed.
- Awaiting owner visual and interaction testing on the live app, especially mobile Safari.

### Corrected home D20 size adjustment — 10 December 2026

- Replaced the previous inset/font-size adjustment with a 90% scale applied to the floating D20's own face layers and result numeral. The Roll Engine card/tile behind it is not modified.
- Restored the face-layer insets to their original 12px desktop / 11px mobile values before applying the scale.
- Preserved the transparent button's full 100×100 px desktop / 88×88 px mobile hit area, plus all existing button transforms, hover/press feedback, roll animation keyframes, spin and bounce behaviour.
- CSS-only update in `styles.css`; refreshed the stylesheet cache token in `index.html`. No JavaScript, data, storage or handlers changed.
- Awaiting owner visual and interaction testing on the live app, especially mobile Safari.


### Campaign active banner contrast correction — 10 December 2026

- Corrected a CSS specificity conflict where the generic Campaign section-theme button rule overrode the active campaign tab's parchment-gold background, leaving it dark with gold lettering.
- Added a narrowly scoped `#campaignScreen .campaign-tab.active` treatment after the shared section theme: warm gold parchment gradient, near-black campaign title, dark CURRENT marker and antique-brass edging.
- Inactive campaign tabs, campaign navigation arrows, campaign switching, campaign data and browser storage are unchanged.
- Updated `styles.css`, refreshed the stylesheet cache token in `index.html`, and documented the correction here. No JavaScript or saved user data changed.
- Awaiting owner visual verification on the live app, especially mobile Safari.


### Campaign navigation moved to header — 10 December 2026

- Moved the Campaign previous/next arrows into the top header row, matching the Players section arrangement: back-to-menu control on the left, navigation arrows in the header, and Edit on the right.
- Moved the campaign tabs to their own row underneath, retaining the existing heraldic banner styling and horizontal scrolling.
- Matched arrow sizing, slate/blue-grey fill, rounded shape, pale text, green enabled-state accents and disabled opacity to the character tab navigation.
- Kept the existing arrow element IDs and campaign tab container ID, so the existing JavaScript scroll and switching handlers remain connected. No campaign data or storage changed.
- Updated `index.html`, `styles.css` and this project state; refreshed the stylesheet cache token. Awaiting live-app verification, especially mobile Safari.

### Campaign header arrows right-aligned — 10 December 2026

- Moved the Campaign previous/next arrows to the right-hand side of the header, immediately before the Edit button, matching the placement of navigation/action controls in other sections.
- Kept the back-to-menu control on the left, with the campaign arrows and Edit grouped at the right. The campaign tabs remain on their own row below.
- CSS-only layout adjustment; existing arrow IDs, scroll handlers, disabled states, Edit control and campaign data are unchanged. No JavaScript or browser-storage changes.
- Refreshed the stylesheet cache token. Awaiting owner visual testing on desktop and mobile Safari.

### Campaign journal split-panel entry styling — 10 December 2026

- Restyled each session entry to follow the supplied mock-up: a solid, full-height category-colour panel on the left and a light parchment reading surface on the right.
- Kept the right-hand corners rounded while making the join to the left category panel square. Increased the desktop icon panel width and retained a narrower touch-friendly panel on mobile.
- Applied readable dark text to entry titles, descriptions and timestamps. Each existing entry category keeps its own distinct panel colour.
- CSS-only update in `styles.css`; refreshed the stylesheet cache token in `index.html`. No JavaScript, entry markup, event handlers, campaign/session data or browser storage changed.
- Awaiting owner visual testing on desktop and mobile Safari.

### Campaign session weather, light and date alignment — 10 December 2026

- Reorganised the session atmosphere strip into two aligned groups: current weather and time-of-day/light remain on the left; the in-world time and date sit right-aligned on the right.
- Increased the time display size and weight so it is the strongest item in the right-hand group, with the date directly beneath in smaller muted text.
- Uses the existing campaign calendar calculation and session end-time values; no date/time data is duplicated or newly persisted. Existing weather selection, session calculations and event behaviour are unchanged.
- Updated `campaign.js` and `styles.css`, refreshed the stylesheet cache token in `index.html`, and documented the change here. Awaiting owner testing on desktop and mobile Safari.

### Campaign entry ribbon geometry and muted colours — 10 December 2026

- Corrected the split-panel entry layout so the category ribbon begins at the outer card's left edge and fills the complete height of the expandable summary, including entries with wrapped or longer text.
- Explicitly removed inherited summary padding/margins that were leaving an inset around the ribbon. The right-hand corners remain rounded and the panel/text split remains intact.
- Returned category panels to the earlier, softer mid-tone palette rather than the latest overly saturated flat colours; category distinctions and light parchment content surface remain.
- CSS-only refinement in `styles.css`; refreshed the stylesheet cache token in `index.html`. No JavaScript, event markup, handlers, campaign/session data or browser storage changed.
- Awaiting owner visual testing on desktop and mobile Safari.

### Spell school labels without outlines — 10 December 2026

- Removed the border around spell school labels, leaving their existing school-specific coloured text and background treatment as the visual identifier.
- Kept the label sizing, padding, rounded shape and all school colours unchanged. Spell cards and spell behaviour are unaffected.
- CSS-only update in `styles.css`; refreshed the stylesheet cache token in `index.html`. No JavaScript, spell data or browser storage changed.
- Awaiting owner visual testing on desktop and mobile Safari.

### Campaign atmosphere contrast and compact entry timestamps — 10 December 2026

- Increased readability of the session weather/light/time/date strip by using a warm light parchment surface with dark, higher-contrast text.
- Reworked each journal entry timestamp into a compact two-line date and time display. The date no longer includes the year or DR suffix, and is allowed to wrap within its reserved right-hand column.
- Anchored the entry expand (+) affordance at the top-right rather than vertically centring it, and reserved space so it does not overlap the timestamp.
- Updated `campaign.js`, `styles.css`, and the stylesheet cache token in `index.html`. The display uses existing in-world calendar calculations; no saved dates, campaign data or browser storage changed.
- Awaiting owner testing on desktop and mobile Safari, including longer month names and multi-line entry summaries.

### iPhone Safari form-focus zoom prevention — 10 December 2026

- Added a mobile breakpoint rule setting text inputs, textareas and select controls to a minimum 16px font size, preventing iOS Safari's automatic page zoom when a small form control receives focus.
- Kept the viewport configuration unchanged and preserved normal user pinch-to-zoom; this only prevents the automatic focus zoom.
- CSS-only update in `styles.css`; refreshed the stylesheet cache token in `index.html`. No JavaScript, form behaviour, saved data or browser storage changed.
- Awaiting owner testing on iPhone Safari across text inputs, multi-line textareas and selects.

### Campaign selector solid heraldic colours and gold trim — 10 December 2026

- Replaced the patterned wood-grain campaign tab fills with a restrained palette of solid heraldic colours (muted burgundy, forest, navy, plum, teal, russet and slate), cycling by visible tab order.
- Kept the existing banner shape, campaign names, CURRENT marker, horizontal scrolling, arrow navigation and tab sizing. The selected campaign retains its own palette colour and is distinguished by a clear antique-gold border and subtle outer trim rather than a gold-filled background.
- Removed tab texture/repeating-line effects and inner highlight treatments. Added a restrained brightness change on hover.
- CSS-only visual change in `styles.css`; refreshed the stylesheet cache token in `index.html`. No JavaScript, campaign records, storage keys or user data changed.
- Awaiting owner visual testing on desktop and mobile Safari.
