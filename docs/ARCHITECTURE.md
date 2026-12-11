# Application architecture and modularisation

## Current structure

- `index.html`: application shell, navigation, screen markup and embedded monster data.
- `styles.css`: shared styling and section themes.
- `app.js`: shared browser helpers, monster lookup/rendering, screen switching, home badges and campaign-visibility helpers.
- `quick-reference.js`: grouped rules reference and search.
- `encounters.js`: monster browser, encounter builder, combat tracking, conditions, legendary actions, saved encounters and difficulty calculations.
- `players.js`: player-character library and character workspace.
- `shops.js`: shop catalogue, generated shops, saved shops, locations, points of interest and taverns.
- `loot.js`: monster treasure and CR-based treasure generation.
- `random-generator.js`: encounter, rumour, location-feature and puzzle generators.
- `npcs.js`: NPC generation, editing and saved NPC library.
- `spells.js`: spell search, collections, favourites and spell details.
- `magic-items.js`: magical-item search, favourites and item details.
- `campaign.js`: campaigns, sessions, quests, in-world calendar, weather and linked session entries.
- `backup.js`: portable export and restore of user-created data.
- `core/storage.js`: shared JSON localStorage helpers exposed as `window.DMStorage`.
- `spells-data.js`, `magic-items-data.js`, `shops-data.js`: static reference datasets.
- `backup.index.html`: untouched copy of the original monolithic application, retained as a rollback reference.

## Script load order

The application uses classic scripts rather than ES modules. The order in `index.html` is intentional:

1. Static data files and shared storage.
2. `app.js` shared helpers and screen navigation.
3. `quick-reference.js` before `encounters.js`, because the condition reference data is reused by the encounter UI.
4. `encounters.js` and `players.js`.
5. The independent feature modules: shops/locations, loot, random generator, NPCs, spells and magical items.
6. `campaign.js` after the feature modules it can link to.
7. `backup.js` after `encounters.js`, which defines the saved-encounter storage key.
8. `navigation.js` last, so all screen functions are available when navigation is wired.

Top-level functions and shared lexical declarations remain in the classic-script global environment. Keep names unique across files and preserve this order when adding modules.

## Data compatibility

Existing localStorage keys and record formats are intentionally preserved. The refactor moves code between files; it does not migrate, clear or rename saved data. The original application remains available in `backup.index.html`.

## Working approach

Keep feature changes incremental, prefer small cohesive modules, and run JavaScript syntax and script-order checks before browser testing. Avoid introducing a framework or changing the existing data model as part of routine modularisation.


## Codebase audit baseline — 11 December 2026

A static audit of main at `3b5bfc6` recommends retaining the current feature-oriented, classic-script architecture and carrying out a targeted stabilisation pass rather than another wholesale refactor.

The main risks are shared global state and script-order coupling, mixed event-listener ownership, and the absence of evident automated regression checks. A concrete data-protection defect was also identified: party configuration is listed among managed storage keys but is omitted from backup export and restore. See [CODEBASE_AUDIT.md](CODEBASE_AUDIT.md) for evidence, limitations and the prioritised remediation plan.

Do not change storage keys or record formats as part of routine stabilisation. Preserve the current script load order until explicit module contracts and regression checks are in place. Browser and mobile Safari testing remains required; static checks do not establish that the live app works.


## Lightweight regression checks

Run `node scripts/check-project.mjs` from the repository root before publishing. It checks JavaScript syntax, local script references and critical load order, duplicate HTML IDs, inline event-handler attributes, and the home-menu navigation contracts. GitHub Actions runs the same checks on pushes and pull requests. See [REGRESSION_CHECKS.md](REGRESSION_CHECKS.md) for scope and limitations. These checks do not replace browser or mobile Safari testing.


## Module contracts and event ownership

The current cross-file function entry points, storage-key ownership, classic-script constraints and event-listener rules are recorded in [MODULE_CONTRACTS.md](MODULE_CONTRACTS.md). Update that document whenever a shared contract changes. Keep feature controls owned by their feature module and leave screen navigation to `navigation.js`.
