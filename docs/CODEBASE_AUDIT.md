# Codebase architecture audit

**Audit date:** 11 December 2026  
**Repository:** `hepburn4d/Monster-App`  
**Branch reviewed:** `main`  
**Reviewed revision:** `3b5bfc6`  
**Scope:** Static review of the application shell, JavaScript feature modules, storage helper, backup/restore implementation, script order and existing architecture notes. No application code or user data was changed during this audit.

## Executive assessment

**Recommendation: keep the current architecture; do not perform another wholesale refactor.**

The first modularisation has established a useful feature-oriented structure. The main sections now have separate JavaScript files, shared storage access is centralised, navigation is in its own file, and the original monolithic application is retained as a rollback reference. The application has no framework or build pipeline dependency, which remains a reasonable fit for a lightweight GitHub Pages application.

The architecture is nevertheless still a classic-script application with shared global state and a manually maintained script load order. The modules are separated by file, but they are not yet strongly isolated from one another. That makes the current structure workable, but more sensitive to cross-section changes than a system with explicit module interfaces and automated regression checks.

The best next step is a **targeted stabilisation pass**, not a rewrite or framework migration.

## What is working well

- Feature responsibilities are recognisably separated: Campaign, Encounters, Players, NPCs, Locations, Spells, Magical Items, Quick Reference, Loot and Random Generator each have a dedicated file.
- `core/storage.js` provides a small defensive wrapper for localStorage reads, writes and deletes. It preserves the existing storage keys and data formats.
- `navigation.js` centralises main-screen navigation through delegated handling.
- `backup.index.html` preserves the previous monolithic application as a rollback reference.
- The current `index.html` has 291 element IDs and the static scan found no duplicate IDs.
- The scan found no inline HTML event-handler attributes; the application uses JavaScript event listeners instead.
- The documented script order is reflected in the current HTML: shared data and storage load first, feature scripts follow their dependencies, and navigation loads last.
- The existing documentation explicitly recognises the classic-script/global-scope constraint and the need to preserve storage compatibility.

## Findings and risks

### 1. Shared global scope and script-order coupling — medium/high priority

The feature files are loaded as classic scripts, not ES modules. Several modules therefore share the global lexical environment and access other features through globally declared functions, variables and data.

Examples include:

- Campaign reads NPC state and calls character, NPC and location entry points.
- Home badge refresh reads campaign, location, NPC, player, spell and magical-item state.
- Players uses shared campaign-visibility helpers and exposes functions for Campaign to call.
- Backup relies on the saved-encounter key declared by the Encounters module.

This is not automatically a defect, and the current load order supports these dependencies. The risk is that moving, renaming or redeclaring a shared item can break a distant section at runtime. A file boundary alone does not provide an architectural boundary.

**Recommendation:** document a small set of public interfaces for shared services and feature-to-feature calls. Keep the existing classic-script approach for now; avoid a wholesale ES-module conversion.

### 2. Event ownership is mixed — medium/high priority

Main navigation uses a document-level capture-phase delegated click listener. Feature modules also register their own listeners, often directly on controls or on feature containers. Both approaches can coexist, but the ownership and propagation rules need to be explicit.

The recent history of buttons and navigation regressing across sections makes this an especially valuable area to stabilise. A static review cannot prove a specific listener collision, so this is recorded as an architectural risk rather than a confirmed root cause.

**Recommendation:** define a convention: the navigation module owns screen changes; each feature owns its internal controls; delegated handlers should be scoped to the feature container; capture-phase listeners should be exceptional and documented. Add regression coverage for menu navigation and nested controls.

### 3. Backup/restore omits party configuration — high priority, concrete defect

In `backup.js`, `APP_STORAGE_KEYS` includes the party configuration key `dm-companion-party-config-v1`, and the Clear All operation removes it. However, `readBackupData()` does not include a `party` field in exported data, and the restore write map does not restore that key.

The result is that the party configuration is not round-tripped by an exported backup, despite being listed among the managed storage keys and mentioned in the Clear All warning.

**Recommendation:** before adding more features, make party configuration part of the backup payload and restore path, with backward-compatible handling for existing version-1 backups that do not contain it. Test export, clear, restore and verification of party members. Do not change the backup version unless the compatibility design requires it.

**Remediation status (11 December 2026):** implemented in `backup.js`. New version-1 backups include party members; restore validates and writes the optional party payload. Older version-1 backups without the field remain supported and preserve the device's current party configuration. The backup version and storage key are unchanged. Automated local checks cover export data, validation, invalid party rejection, current-format restore and legacy restore preservation; live browser testing remains outstanding.

### 4. Application shell remains large — medium priority, not urgent

The current `index.html` is approximately 1.06 MB. It contains the application shell and screen markup, as well as a large embedded monster dataset. The line count is small because much of the content is densely embedded.

This is a remaining monolithic element, but splitting it now would create broad HTML and loading changes without directly addressing the most immediate reliability risks.

**Recommendation:** leave it alone during stabilisation. Consider extracting embedded reference data in a separate, independently tested change later. Do not split markup merely to reduce file size.

### 5. Automated regression checks are not evident — high priority

The repository tree reviewed for this audit contains no evident automated test suite or package/build configuration. The architecture notes mention syntax and script-order checks, but the review did not find a repeatable automated test harness.

This means a change can pass a syntax check while breaking a button, modal, save path, campaign link or mobile interaction.

**Recommendation:** introduce lightweight checks that fit the existing no-build setup. Start with JavaScript syntax checks, duplicate-ID detection, required-screen and navigation-target checks, script-order assertions, and a manual mobile Safari regression checklist. Add focused tests for storage and backup/restore logic.

### 6. Shared state and ownership boundaries — medium priority

Storage access is centralised, but the feature modules still own their own in-memory state and sometimes read another feature's state directly. This makes the distinction between persistent data, active in-memory state and derived UI state less obvious.

**Recommendation:** document ownership of each storage key and the supported functions other modules may call. Avoid introducing a broad state-management framework; a small shared campaign-context helper may be sufficient if the current cross-feature reads continue to grow.

### 7. Small maintainability observations — low priority

The Players module is wrapped in an IIFE, unlike most other feature modules, which is a useful example of isolating private implementation details. Its final lines also retain two captured references, `originalShowHome` and `oldBadges`, that are not used in the current file. These appear to be harmless leftovers, but should be removed only as part of a small, reviewed cleanup.

## Recommended implementation order

1. **Repair and test party configuration backup/restore.** This is the clearest data-protection defect found.
2. **Add a lightweight static regression check.** Catch syntax errors, duplicate IDs, missing navigation targets and accidental script-order changes before publishing.
3. **Document module contracts and event ownership.** Record public entry points, shared state dependencies and which module owns each interaction.
4. **Add a manual end-to-end regression checklist.** Cover every home card, back navigation, primary buttons, modals, create/edit/delete/save flows, campaign linking, import/export, and mobile Safari.
5. **Make only targeted internal cleanups** where the audit or regression checks identify a concrete issue.
6. **Defer larger structural changes** such as ES modules, HTML extraction or framework adoption until a real need is demonstrated.

## Suggested regression checklist

- Open every home-screen section and return home from each one.
- Exercise the primary actions, tabs, filters, search, dialogs and close controls in each section.
- Create, edit, save and delete representative records.
- Link and unlink NPCs, characters, locations and encounters to campaigns.
- Switch between multiple campaigns and verify campaign-scoped records and badges.
- Export a backup, clear test data, restore the backup, and verify campaigns, characters, encounters, party configuration, NPCs, locations and favourites.
- Check that malformed or unsupported backup files fail safely without replacing existing data.
- Repeat the critical navigation, modal, form and save flows in mobile Safari, including after backgrounding and restoring the app.

## Audit limitations

This was a static source review of the current GitHub `main` revision. It did not execute the application in a browser, run a JavaScript engine or automated test suite, inspect the user's local browser storage, or verify the deployed GitHub Pages build. No claim is made that the current live application has passed end-to-end testing. The live app must still be tested by its owner after any code change.

## Conclusion

The project is **well enough structured to continue**, provided we first address the backup omission and add stronger regression safeguards. Another major refactor is not justified by the evidence. The right investment is to make the current modular structure safer and more predictable, then continue feature development incrementally.
