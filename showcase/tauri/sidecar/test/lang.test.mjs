// The interface language: the tray menu's labels, the answer-language line, and the panel's Spanish layer
// (panel/i18n.js), run in a small stand-in for the page.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { menuItems, menuLabel, replyLanguageLine, uiLangOf } from '../lang.mjs';

// ---------- lang.mjs ----------
assert.equal(uiLangOf('es'), 'es');
assert.equal(uiLangOf('en'), 'en');
assert.equal(uiLangOf(undefined), 'en');
assert.equal(uiLangOf('fr'), 'en', 'an unknown language falls back to English');

assert.equal(menuLabel('Open Panel…', 'es'), 'Abrir panel…');
assert.equal(menuLabel('Open Panel…', 'en'), 'Open Panel…', 'English labels stay');
assert.equal(menuLabel('Show Jarvis', 'es'), 'Mostrar a Jarvis');
assert.equal(menuLabel('Ask Jarvis…', 'es'), 'Pregúntale a Jarvis…');
assert.equal(menuLabel('Ask About an Area…', 'es'), 'Preguntar por un área…', 'the exact label wins over the Ask pattern');
assert.equal(menuLabel('Jarvis is working…', 'es'), 'Jarvis está trabajando…');
assert.equal(menuLabel('Install Update 0.3.0 and Restart', 'es'), 'Instalar la actualización 0.3.0 y reiniciar');
assert.equal(menuLabel('Claude Sonnet 5.5 · Anthropic', 'es'), 'Claude Sonnet 5.5 · Anthropic', 'a model name is left alone');

const items = [{ id: 'status', label: 'Not signed in', enabled: false }, { sep: true }, { id: 'quit', label: 'Quit Jarvis' }];
assert.deepEqual(menuItems(items, 'es'), [{ id: 'status', label: 'Sin sesión', enabled: false }, { sep: true }, { id: 'quit', label: 'Salir de Jarvis' }]);
assert.deepEqual(menuItems(items, 'en'), items);
assert.equal(items[0].label, 'Not signed in', 'the items passed in are not changed');

assert.equal(replyLanguageLine('en'), '', 'English adds nothing to the live state');
assert.match(replyLanguageLine('es'), /^- Language: .*Spanish \(Colombia\).*\n$/);

// ---------- panel/i18n.js ----------
// Enough of a page for the layer: it only needs t() and setLang here; translating the DOM is checked in the panel.
const file = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../../panel/i18n.js');
const store = new Map();
const win = {
  localStorage: { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)) },
  CustomEvent: class { constructor(type, o) { this.type = type; this.detail = o?.detail; } },
  dispatchEvent() {},
};
const doc = { body: null, documentElement: { lang: 'en' }, addEventListener() {} };
const ctx = vm.createContext({ window: win, document: doc, MutationObserver: class { observe() {} }, localStorage: win.localStorage, CustomEvent: win.CustomEvent, Node: {}, NodeFilter: {} });
vm.runInContext(fs.readFileSync(file, 'utf8'), ctx);
const { t } = win.JarvisI18n;

assert.equal(t('Quit'), 'Salir');
assert.equal(t('  Memory '), '  Memoria ', 'spaces around a phrase are kept');
assert.equal(t('Something new from an update'), null, 'unknown text is left to the page');
assert.equal(t(''), null);
assert.equal(t('Confirm: Quit Jarvis'), 'Confirmar: Salir de Jarvis', 'a known value inside a pattern is translated too');
assert.equal(t('Confirm: forget the cat'), 'Confirmar: forget the cat', 'user text inside a pattern stays as it is');
assert.equal(t('Today: 1 request · 2k tokens'), 'Hoy: 1 solicitud · 2k tokens');
assert.equal(t('Today: 3 requests · 9k tokens'), 'Hoy: 3 solicitudes · 9k tokens');
assert.equal(t('Ask Jarvis, or tap ⌃⌥ anywhere'), 'Pregúntale a Jarvis o toca ⌃⌥ en cualquier parte');
assert.equal(t('Ask about an area'), 'Preguntar por un área', 'an exact phrase wins over a pattern');
assert.equal(t('Saved in your Keychain'), 'Guardada en tu Llavero');
assert.equal(t('Connected · 1 tool'), 'Conectado · 1 herramienta');
assert.equal(t('Choose the raw evidence folder'), 'Elige la carpeta evidencia original');
assert.equal(t('Switch to Spanish'), 'Cambiar a español');

// The choice is remembered for the next time the panel opens, and the page says its language.
assert.equal(win.JarvisI18n.lang, 'en');
win.JarvisI18n.setLang('es');
assert.equal(win.JarvisI18n.lang, 'es');
assert.equal(store.get('jarvis.uiLang'), 'es');
assert.equal(doc.documentElement.lang, 'es');
win.JarvisI18n.setLang('xx');
assert.equal(win.JarvisI18n.lang, 'en', 'anything else is English');
console.log('lang ok');
