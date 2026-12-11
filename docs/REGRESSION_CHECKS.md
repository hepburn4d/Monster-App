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
