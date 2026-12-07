// The interface language (config.uiLang): 'en' (the default) or 'es' (Spanish, Colombia). The panel translates its
// own pages (panel/i18n.js); here: the tray menu's labels and the line that tells the model which language to answer in.
// Pure functions, tested in test/lang.test.mjs.

export const UI_LANGS = ['en', 'es'];
export const uiLangOf = (value) => (value === 'es' ? 'es' : 'en');

const MENU_ES = {
  'Open Panel…': 'Abrir panel…',
  'Ask About an Area…': 'Preguntar por un área…',
  'Stop': 'Detener',
  'Save Diagnostics…': 'Guardar diagnóstico…',
  'Quit Jarvis': 'Salir de Jarvis',
  'Not signed in': 'Sin sesión',
};
const MENU_PATTERNS = [
  [/^Show (.+)$/, 'Mostrar a $1'],
  [/^Ask (.+)…$/, 'Pregúntale a $1…'],
  [/^(.+) is working…$/, '$1 está trabajando…'],
  [/^Signing in to (.+)…$/, 'Iniciando sesión en $1…'],
  [/^Get Jarvis (.+)…$/, 'Obtener Jarvis $1…'],
  [/^Installing (.+)…$/, 'Instalando $1…'],
  [/^Install Update (.+) and Restart$/, 'Instalar la actualización $1 y reiniciar'],
];

/** A tray menu label in `lang`: unknown labels (a model's name, say) stay as they are. */
export function menuLabel(label, lang) {
  if (uiLangOf(lang) !== 'es' || typeof label !== 'string') return label;
  if (Object.hasOwn(MENU_ES, label)) return MENU_ES[label];
  for (const [re, to] of MENU_PATTERNS) if (re.test(label)) return label.replace(re, to);
  return label;
}

/** The tray menu's items with their labels in `lang` (separators and the rest unchanged). */
export const menuItems = (items, lang) => items.map((it) => (it?.label == null ? it : { ...it, label: menuLabel(it.label, lang) }));

/** The live-state line that sets the language of the answers; '' in English (the model follows the user then). */
export const replyLanguageLine = (lang) => (uiLangOf(lang) === 'es'
  ? '- Language: the user set the interface to Spanish. Reply in Spanish (Colombia), spoken and written, unless they ask for another language. Tool arguments, code and file names stay as they need to be.\n'
  : '');
