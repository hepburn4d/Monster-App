### Items compendium data integration

- `magic-items.js` owns the unified Items screen and combines `window.PLAYER_MUNDANE_ITEMS` (exported by `players.js`) with `window.MAGIC_ITEMS` (loaded from `magic-items-data.js`).
- The collection view and contextual filters are presentation state only. Player and Location inventory pickers continue to use their existing source arrays and schemas.
- Magical-item favourites remain stored under `dm-companion-magic-item-library-v1` with the existing `{favourites:[...]}` payload. Do not rename or reshape this key as part of Items UI changes.
- `openItemScreen` and `itemsScreen` remain the navigation entry points; the home-menu `data-screen="items"` contract is unchanged.

# Module contracts and event ownership

This document describes the current classic-script boundaries. It is a maintenance guide, not a conversion to ES modules. The functions and storage formats below are based on the current `main` source; preserve them unless a change updates every consumer in the same commit.

## Runtime model and load order

The app loads ordinary browser scripts in the order listed in `index.html`. They share the page's global lexical environment. Top-level function declarations and `const`/ `let` declarations can be referenced by later classic scripts, but top-level `const`/ `let` bindings are not properties of `window`.

Do not add `type="module"`, move a script, wrap a module in an IIFE, or rename a shared declaration without checking its consumers and updating the load order/contracts. The Players module is already IIFE-scoped and deliberately publishes the functions it needs to share through `window`.

## Shared services

| Owner | Shared contract | Consumers / purpose |
|---|---|---|
| `core/storage.js` | `window.DMStorage`: `read`, `write`, `readRaw`, `writeRaw`, `remove`, `available` | All feature modules and backup/restore. Use this wrapper rather than direct `localStorage` access. |
| `app.js` | `showAppScreen`, `refreshHomeBadges`, `campaignChoicesHtml`, `populateCampaignVisibilitySelects`, `activeCampaignIdForLibrary`, `isVisibleInActiveCampaign`, `esc`, `inline` | Navigation and feature modules. Shared UI, escaping, campaign-visibility and screen helpers. |
| `navigation.js` | `showHome` and the central `[data-screen]` / back-home dispatcher | Owns home-menu and back-to-home navigation only. |
| `encounters.js` | `SAVED_ENCOUNTERS_KEY`, `crValue`, `creatureType`, `setSelectionVisible` | Backup depends on the saved-encounter key; Loot reuses monster CR/type helpers; Navigation toggles monster selection visibility. |
| `campaign.js` | `openCampaignScreen`, `campaignCurrentSession`, `addCampaignEvent` | Navigation opens Campaign; Loot and Random Generator can add entries to the current campaign session. |
| `players.js` | `window.openPlayer`, `window.getCampaignCharacters`, `window.openCampaignCharacter` | Navigation and Campaign character linking. |
| `npc-data.js` | `window.NPC_REFERENCE_DATA` | Source-attributed named character records, loaded before `npcs.js`. |
| `npcs.js` | `openNpcScreen`, `openSavedNpcById`, `window.npcState.saved` | Navigation, Campaign-linked NPC actions, home badges and Location cross-links. |
| `shops.js` | `openShopScreen`, `openSavedLocationById` | Navigation and Campaign-linked Location actions. |
| `spells.js` | `openSpellScreen`, `spellDescription` | Navigation; Encounters reuses spell description formatting. |
| `magic-items.js` | `openItemScreen` | Navigation. |
| `loot.js` | `openLootScreen` | Navigation. |
| `quick-reference.js` | `openQuickReference` | Navigation. |

The table lists cross-file entry points observed in the current source, not every private function in each file. When adding a new cross-module call, add it here and keep its owner clear.

## Persistent data ownership

Feature modules own their normal read/write behaviour and must preserve the existing key and payload shape. `backup.js` is the deliberate exception: it coordinates export, restore and Clear All across these stores.

| Feature | Existing key | Current payload shape |
|---|---|---|
| Campaign | `dm-companion-campaign-journal-v1` | `{campaigns, activeCampaignId}` (legacy single-campaign records are still read) |
| Players | `dm-companion-player-library-v1` | `{players, activeId}` |
| Encounters | `dm-companion-saved-encounters-v1` | Array of saved encounter records |
| Encounter party | `dm-companion-party-config-v1` | `{members: [{name, level}]}` |
| Recent monsters | `monster-manual-recent-v1` | Array of monster indexes |
| NPCs | `dm-companion-npc-library-v1` | `{saved: [...]}` |
| Locations / Shops | `dm-companion-saved-shops-v1` | Array of saved shop/location records |
| Spells | `dm-companion-spell-library-v1` | `{favourites, groups}` |
| Magical Items | `dm-companion-magic-item-library-v1` | `{favourites}` |

Do not rename keys or reshape stored records as incidental cleanup. If a data migration becomes necessary, make it explicit, backward-compatible and independently testable. Keep `APP_STORAGE_KEYS` and backup validation/export/restore in `backup.js` aligned with every managed store.

## Event ownership

- `navigation.js` owns the document-level capture-phase click dispatcher for `[data-screen]`, `#menuToggle` and `[data-back-home]`. Keep it limited to screen navigation.
- Each feature module owns its controls and delegated handlers. Prefer direct listeners on stable controls or delegation from that feature's own container (for example, Campaign session lists and Encounters result lists).
- Do not add document-level click handlers for ordinary feature controls. Avoid placing secondary action buttons inside elements carrying `data-screen` or back-home attributes.
- Document-level keyboard, visibility and touch listeners are exceptional shared behaviours; keep them narrowly filtered and document new ones. Existing examples include Escape handling for overlays and app-level visibility/touch handling.
- Avoid using capture-phase propagation tricks to make a feature control work around another feature's handler. First establish which module owns the element and route the action through that owner.

## Change checklist

Before changing a shared function, storage key, script order or event listener:

1. Search all project scripts for its declaration and every consumer.
2. Update the owning module and all consumers together.
3. Preserve storage keys and record shapes unless an explicit migration is included.
4. Run `node scripts/check-project.mjs` and confirm GitHub Actions passes.
5. Test the affected section and the neighbouring navigation/save flows in the live app, including mobile Safari.

Static checks do not simulate user interactions. A passing workflow is necessary regression protection, not proof that a UI change works in the browser.


## Locations world builder — 11 December 2026

- `shops.js` remains the owner of the existing shop catalogue, generator, saved location array and storage key `dm-companion-saved-shops-v1`.
- `locations.js` owns the Locations screen presentation: Discover / Create / My Locations tabs, reference search and import, concise location creation, campaign assignment and saved-location management. It uses the existing `savedShops`, `saveShop`, `DMStorage`, campaign helpers and screen navigation contracts.
- The reference browser currently contains concise, source-attributed entries from the uploaded *Forgotten Realms: Heroes of Faerûn* material. Extend the reference array only with verified source details; do not infer book facts.
- The previous shop catalogue and generators remain in the Locations screen under the expandable “Shop stock & location generators” area. Keep their existing element IDs and event owners intact.


## Locations creation tools consolidation — 11 December 2026

- `locations.js` mounts the existing `shopCatalogue`, `shopGenerator` and `shopTavernPanel` nodes into optional accordions in the Create view. The IDs and event handlers remain owned by `shops.js`; do not clone these nodes or duplicate their IDs.
- The old `locationLegacyTools` wrapper remains hidden as a compatibility host for legacy-only controls. It must not be made visible as a separate navigation surface.
- Save actions from the mounted catalogue/shop/tavern tools take their campaign assignment from `locationCampaignScope` at click time and continue to write the existing `dm-companion-saved-shops-v1` record format.


## Locations Discover hierarchy explorer — 11 December 2026

- `locations.js` owns the reference atlas dataset and drill-down state. Each reference entry has a stable `id`, `parentId`, type, concise source-derived summary and sourcebook label; child relationships are explicit rather than inferred from names.
- Discover renders the current node's children, a breadcrumb path, cross-hierarchy search results and campaign import controls. Search results show their hierarchy path; importing any level preserves `referenceId`, `referenceParentId` and `referencePath` on the existing saved-location record.
- The atlas currently uses material from *Forgotten Realms: Heroes of Faerûn* and *Forgotten Realms: Adventures in Faerûn*. Only add facts and parent-child relationships supported by the attached source material. Keep summaries concise and source-attributed.
- Keep the existing `dm-companion-saved-shops-v1` storage key and `saveShop` record flow. The new reference metadata is additive; do not migrate or rewrite existing saved locations.

## NPC Character Library — 11 December 2026

- npc-data.js owns the source-attributed reference atlas. Add entries only when imported source material supports the character's name, role, location and summary. Do not fill gaps with invented canon.
- npcs.js owns Discover / Create / My NPCs, generation, dossier editing, campaign assignment, relationship links and persistence. The shared store remains dm-companion-npc-library-v1 with {saved: [...]}.
- window.npcState.saved remains the integration surface used by app.js home badges and campaign.js linked NPC selection. openNpcScreen and openSavedNpcById remain public entry points.
- NPC records may include referenceId, referenceSource, referenceSummary, locationId, locationReferenceId, locationName, relationships, questLinks, faction, status and statBlock; all added fields are optional.
- locations.js renders associated NPC links on saved location cards and delegates clicks to openSavedNpcById. NPC dossiers use openSavedLocationById for reverse navigation when a saved location is linked.
- Keep feature controls inside their owning screen/modal. Preserve classic-script order: npc-data.js before npcs.js, and npcs.js before campaign.js.

- NPC creation templates and encounter-preparation prompts are owned by npcs.js; keep their fields optional and campaign-editable.
