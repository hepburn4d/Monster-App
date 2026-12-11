#!/usr/bin/env node
/**
 * Lightweight static regression checks for Dungeon Master's Toolkit.
 * Uses only Node.js built-ins; no build step or third-party packages required.
 * Run from the repository root: node scripts/check-project.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDir, '..');
const errors = [];
const notes = [];
const fail = message => errors.push(message);
const pass = message => notes.push(message);

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['.git', 'node_modules'].includes(entry.name)) return [];
      return walk(full);
    }
    return [full];
  });
}

const htmlPath = path.join(root, 'index.html');
const navigationPath = path.join(root, 'navigation.js');
if (!fs.existsSync(htmlPath)) fail('index.html was not found at the repository root.');
if (!fs.existsSync(navigationPath)) fail('navigation.js was not found at the repository root.');

if (!errors.length) {
  const html = fs.readFileSync(htmlPath, 'utf8');
  const navigation = fs.readFileSync(navigationPath, 'utf8');

  // Check every locally loaded external script and retain the authored load order.
  const scriptSources = [...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi)]
    .map(match => match[1]);
  for (const source of scriptSources) {
    if (/^(?:https?:)?\/\//i.test(source) || source.startsWith('data:')) continue;
    const localPath = path.resolve(root, decodeURIComponent(source.split(/[?#]/, 1)[0]));
    if (!localPath.startsWith(root + path.sep) || !fs.existsSync(localPath)) {
      fail('Local script source is missing or outside the project: ' + source);
    }
  }

  const normalisedSources = scriptSources.map(source => source.split(/[?#]/, 1)[0].replace(/\\/g, '/'));
  const indexOf = source => normalisedSources.indexOf(source);
  if (indexOf('core/storage.js') < 0 || indexOf('app.js') < 0 ||
      indexOf('core/storage.js') > indexOf('app.js')) {
    fail('core/storage.js must be loaded before app.js.');
  }
  if (normalisedSources.at(-1) !== 'navigation.js') {
    fail('navigation.js must remain the final external application script.');
  } else {
    pass('Local script paths and critical script ordering are valid.');
  }

  // Exclude script bodies (notably the embedded monster JSON) from markup checks.
  const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, '');
  const ids = [...markup.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)].map(match => match[1]);
  const seen = new Set();
  const duplicates = new Set();
  for (const id of ids) {
    if (seen.has(id)) duplicates.add(id);
    seen.add(id);
  }
  if (duplicates.size) fail('Duplicate HTML IDs: ' + [...duplicates].join(', '));
  else pass('HTML IDs are unique (' + ids.length + ' IDs checked).');

  if (/\son[a-z]+\s*=\s*["']/i.test(markup)) {
    fail('Inline HTML event-handler attributes were found; use JavaScript listeners instead.');
  } else {
    pass('No inline HTML event-handler attributes found.');
  }

  // Keep home-menu destinations aligned with both navigation dispatch and screen markup.
  const routeContracts = {
    monsters: { screen: 'monsterScreen', call: "window.showAppScreen('monsterScreen')" },
    spells: { screen: 'spellScreen', call: 'window.openSpellScreen()' },
    items: { screen: 'itemsScreen', call: 'window.openItemScreen()' },
    shops: { screen: 'shopsScreen', call: 'window.openShopScreen()' },
    npcs: { screen: 'npcScreen', call: 'window.openNpcScreen()' },
    loot: { screen: 'lootScreen', call: 'window.openLootScreen()' },
    quickref: { screen: 'quickReferenceScreen', call: 'window.openQuickReference()' },
    campaign: { screen: 'campaignScreen', call: 'window.openCampaignScreen()' },
    players: { screen: 'playersScreen', call: 'window.openPlayer()' }
  };
  const menuRoutes = [...new Set([...markup.matchAll(/\bdata-screen\s*=\s*["']([^"']+)["']/gi)].map(match => match[1]))];
  const markupIds = new Set(ids);
  let routeFailures = 0;
  for (const route of menuRoutes) {
    const contract = routeContracts[route];
    if (!contract) {
      fail('Menu route "' + route + '" has no navigation contract in this check.');
      routeFailures++;
      continue;
    }
    if (!markupIds.has(contract.screen)) {
      fail('Menu route "' + route + '" targets missing screen #' + contract.screen + '.');
      routeFailures++;
    }
    if (!navigation.includes("case '" + route + "':") || !navigation.includes(contract.call)) {
      fail('Navigation handler for "' + route + '" no longer matches its expected action.');
      routeFailures++;
    }
  }
  for (const route of Object.keys(routeContracts)) {
    if (!menuRoutes.includes(route)) {
      fail('Expected home-menu route "' + route + '" is missing from index.html.');
      routeFailures++;
    }
  }
  if (!routeFailures) pass('Home-menu navigation contracts are present (' + menuRoutes.length + ' routes checked).');
}

// Syntax-check project JavaScript with the installed Node runtime.
const jsFiles = walk(root).filter(file => file.endsWith('.js') || file.endsWith('.mjs'));
let syntaxFailures = 0;
for (const file of jsFiles) {
  const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
  if (result.status !== 0) {
    syntaxFailures++;
    fail('JavaScript syntax error in ' + path.relative(root, file) + ':\n' + (result.stderr || result.stdout));
  }
}
if (!syntaxFailures) pass('JavaScript syntax is valid (' + jsFiles.length + ' files checked).');

for (const note of notes) console.log('PASS  ' + note);
for (const error of errors) console.error('FAIL  ' + error);
if (errors.length) {
  console.error('\n' + errors.length + ' regression check(s) failed.');
  process.exitCode = 1;
} else {
  console.log('\nAll static regression checks passed.');
}
