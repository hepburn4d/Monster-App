# Static regression checks

Run the lightweight project checks from the repository root:

```sh
node scripts/check-project.mjs
```

The script uses only Node.js built-ins; it does not require npm dependencies, a bundler or a build step.

## What it checks

- JavaScript syntax across project `.js` and `.mjs` files, including feature modules and the checker itself.
- Every local external script referenced by `index.html` exists within the repository.
- The shared storage helper loads before `app.js`, and `navigation.js` remains the final external application script.
- HTML element IDs are unique.
- Inline HTML event-handler attributes are not introduced.
- Each home-menu `data-screen` value has a matching navigation dispatch action and target screen, and all expected home-menu routes remain present.

A GitHub Actions workflow runs the same command on pushes to `main` and pull requests targeting `main`.

## What it does not prove

These checks are static safeguards. They do not execute the app in a browser, simulate clicks, validate localStorage behaviour, test backup files end-to-end, or establish compatibility with iOS Safari. Continue to test the live app after deployment, especially navigation, forms, dialogs, save/restore and campaign linking.

## Manual browser regression checklist

Use this after a change that affects the relevant area. Test the live deployed app rather than assuming a successful static check proves the interaction works.

### Core navigation

- [ ] Open every home-menu section and return using its Back to menu control.
- [ ] Confirm each section opens the correct screen and the home badges still display the expected counts.
- [ ] Check menu and back controls on desktop and mobile Safari.

### Feature controls and persistence

- [ ] Exercise the main tabs, search, filters, expand/collapse controls, dialogs and close buttons in the changed section.
- [ ] Create, edit, save and delete a representative record.
- [ ] Reload the app and confirm the saved record and relevant UI state persist.
- [ ] Check that controls in neighbouring sections still work after navigating between them.

### Campaign links

- [ ] Switch between at least two campaigns.
- [ ] Create or edit a session and add representative linked NPC, character, Location and encounter entries where applicable.
- [ ] Open linked records from the Campaign journal and verify they lead to the correct saved record.
- [ ] Confirm campaign-scoped NPCs, characters and Locations remain associated with the intended campaign.

### Backup and restore

- [ ] Export a backup and keep a copy outside the browser.
- [ ] Confirm the exported JSON contains the expected data, including party settings.
- [ ] Restore the backup on a test browser/device or after deliberately changing test records.
- [ ] Confirm campaigns, sessions, characters, encounters, party members, NPCs, Locations, spell groups/favourites, magical-item favourites and recent monsters are restored.
- [ ] Import an older version-1 backup without a `party` field and confirm the current party configuration is preserved.
- [ ] Try a malformed backup and confirm it is rejected without replacing existing data.

### Mobile Safari

- [ ] Repeat the critical navigation, modal, form, save and restore flows on iPhone Safari.
- [ ] Check keyboard focus, page scrolling, touch targets, horizontal tabs and dialogs at narrow widths.
- [ ] Background and restore Safari, then confirm the app and saved data remain available.

Record any failure with the build SHA and the exact section/control so it can be reproduced.


### Locations world builder

- Open Locations from the home menu; check Discover / Create / My Locations tabs and narrow mobile layout.
- Search and filter reference entries; import one and verify source attribution and campaign assignment.
- Create a minimal location with only a name; verify optional fields can remain blank and the record appears in My Locations.
- Edit campaign assignment and notes, delete a test location, and verify the home badge and Campaign linked-location picker update.
- Expand Shop stock & location generators and test the existing shop catalogue, shop generator, tavern generator and points-of-interest save flow.
- Verify existing dummy saved locations remain readable; reload and confirm new records persist. Test on mobile Safari.


### Locations Create specialist tools

- Open Create and confirm the old “Shop stock & location generators” toggle, secondary Locations heading and nested Back to menu button are no longer visible.
- Expand Shop catalogue & stock, search stock, save a catalogue shop and confirm it appears in My Locations under the campaign selected in the main Create form.
- Expand Generate a shop, generate and save a shop, and verify its proprietor, lore, stock and unusual finds are retained.
- Expand Create a tavern or inn, generate and save an establishment, and confirm its campaign assignment.
- Confirm the three specialist accordions can be opened independently, the basic location form still works, and My Locations remains the only saved-location list.
- Repeat the flows on mobile Safari and reload to verify persistence.


### Locations Discover hierarchy explorer

- Open Discover and confirm Faerûn shows the regional branches.
- Drill down through The North → Icewind Dale → Ten-Towns → Caer-Dineval and confirm Dinev’s Rest, Frostshrine and The Watchtower appear at the settlement level.
- Drill down through Ten-Towns → Bremen and confirm its inn, shop, tavern and local landmarks appear.
- Drill down through Heartlands → Shadowdale Town and confirm Druid’s Grove, House of the Lady and Morningdawn Hall appear.
- Use breadcrumbs to move back up; use search to find a deep entry and check that its full parent path is shown.
- Add a region, settlement and individual building to a test campaign. Confirm each appears in My Locations with its source and parent path, and that campaign assignment, notes, delete and home badge still work.
- Confirm the existing Create form, specialist shop/tavern tools, saved records and Campaign location links still work. Repeat on mobile Safari.
