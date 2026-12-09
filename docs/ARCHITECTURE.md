# Application architecture and modularisation plan

## Current structure

- `index.html`: application markup, navigation cards, screen containers and the embedded monster JSON data block.
- `styles.css`: the application's original stylesheet, extracted without intentional style changes.
- `app.js`: the existing main application script. It still owns most feature logic and shared functions.
- `players.js`: the Players workspace, wrapped in a private scope. It exposes only `window.openPlayer` as its navigation entry point.
- `core/storage.js`: shared JSON localStorage read/write/remove helpers exposed as the frozen `window.DMStorage` API. The Players workspace now uses this helper while retaining its original storage key and record format.
- `navigation.js`: central navigation-card, menu-toggle and back-to-menu event wiring. It loads after the feature scripts so all entry points are available.
- `spells-data.js`, `magic-items-data.js`, `shops-data.js`: existing data catalogues.

The HTML loads the data catalogues first, then `app.js`, `quick-reference.js`, `encounters.js`, `players.js`, and `navigation.js`. Keep this order until the remaining legacy globals have been replaced with explicit module interfaces.

## Existing feature boundaries inside app.js

The current script is a classic browser script, not an ES module. Its top-level lexical bindings and function declarations are shared through the browser's global lexical environment. Feature functions also call shared helpers and read shared state directly. Moving arbitrary functions into separate files would therefore risk breaking name resolution and execution order.

The main logical groups identified in the current script are:

1. Monster browser and stat-block rendering.
2. Shops and locations catalogue / generator.
3. Encounter builder, party XP budgets, difficulty calculation and saved encounters.
4. Loot and random generators.
5. Quick reference.
6. NPC library and campaign visibility.
7. Spell library and spell collections.
8. Magic-item library and favourites.
9. Campaigns, sessions, calendar, quests, weather and in-game time.
10. Backup / restore and shared home-screen badges / navigation.

These are logical boundaries, not yet independent modules. Many currently depend on shared variables, DOM elements and helper functions.

## Shared contracts to establish before further extraction

- **Navigation:** one central route table; each feature registers or exposes one entry point. Avoid multiple click listeners for the same navigation card.
- **Storage:** central, version-aware read/write helpers. Preserve all existing localStorage keys and backup compatibility during migration.
- **Shared data:** explicit read-only access to monster, spell, item and shop catalogues.
- **Shared UI:** common escaping, modal, notification, tab and screen helpers. Avoid copying slightly different versions into each section.
- **Feature lifecycle:** each section should have a predictable `init()`, `open()` and, where needed, `render()` interface.
- **Compatibility:** retain current HTML IDs and CSS classes while extracting logic; visual redesign is out of scope for the structural migration.

## Migration sequence

1. Extract CSS and the Players workspace (completed on this branch).
2. Centralise navigation-card, menu-toggle and back-to-menu listeners in `navigation.js` (completed on this branch).
3. Introduce shared storage helpers and migrate Players to them without changing its key or data format (completed on this branch).
4. Extract the Encounters workspace as one cohesive feature module while retaining its existing shared helper contracts (completed in this change).
5. Extract Quick Reference as a standalone rules-content module (completed in this change).
6. Migrate Spells and Items, then NPCs and Locations.
7. Migrate Campaign only after shared campaign visibility and event contracts are explicit.
8. Add a repeatable smoke-test checklist for desktop, mobile, navigation, save/reload and backup/restore.
9. Only consider ES modules or a build system after the plain-file modular structure is stable.

## Safety rules

- Keep changes incremental and manually test each extracted feature in the browser before proceeding to the next one.
- Make small commits with one purpose each.
- Never rename or discard a localStorage key as part of a code-only extraction.
- Keep backup export/restore working and test with a copy of real app data before any storage migration.
- Do not change feature behaviour or styling in the same commit as a structural extraction.
