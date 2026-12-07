// The panel in Spanish: English stays the source text everywhere, and this layer swaps known phrases for their
// Spanish (Colombia) translation as the page renders: text nodes and the attributes people read or hear (labels,
// tooltips, placeholders). Text it doesn't know stays as it is, so new English from an update shows up untranslated
// instead of breaking anything. The language comes from the sidecar's state (uiLang) and is remembered here too, so
// the panel opens in it before the first state arrives. Loaded before panel.js.
(() => {
  'use strict';

  // Exact phrases (trimmed). Keys are the English text as panel.js or the sidecar writes it.
  const ES = {
    // Header, navigation, common actions
    'Quit': 'Salir', 'Confirm': 'Confirmar', 'Quit Jarvis': 'Salir de Jarvis', 'Confirm: quit Jarvis': 'Confirmar: salir de Jarvis',
    'Panel': 'Panel', 'Home': 'Inicio', 'Memory': 'Memoria', 'Abilities': 'Habilidades', 'Model': 'Modelo', 'Appearance': 'Apariencia',
    'Speaking': 'Voz', 'Listening': 'Escucha', 'Shortcuts': 'Atajos', 'General': 'General', 'Second brain': 'Segundo cerebro',
    "What's new": 'Novedades', 'Up to date': 'Al día', 'Done': 'Listo', 'Updating…': 'Actualizando…', 'Checking…': 'Buscando…',
    'Checking for updates': 'Buscando actualizaciones', 'Updates off': 'Actualizaciones desactivadas',
    'Updates are off in this build': 'Las actualizaciones están desactivadas en esta versión', 'Check again': 'Buscar de nuevo',
    "Couldn't check for updates. Check again": 'No se pudo buscar actualizaciones. Buscar de nuevo',
    'Check for updates': 'Buscar actualizaciones', "Couldn't check for updates.": 'No se pudo buscar actualizaciones.',
    "Couldn't check for updates. Check your internet.": 'No se pudo buscar actualizaciones. Revisa tu conexión a internet.',
    'not signed in': 'sin sesión', 'Not signed in': 'Sin sesión', 'Ready': 'Listo', 'Thinking': 'Pensando',
    'Save': 'Guardar', 'Cancel': 'Cancelar', 'Edit': 'Editar', 'Remove': 'Quitar', 'View': 'Ver', 'Copy': 'Copiar', 'Clear': 'Quitar',
    'Change': 'Cambiar', 'Add': 'Agregar', 'Create': 'Crear', 'Connect': 'Conectar', 'Disconnect': 'Desconectar', 'Sign in': 'Iniciar sesión',
    'Sign out': 'Cerrar sesión', 'Signing in…': 'Iniciando sesión…', 'Signed in': 'Sesión iniciada', 'Connected': 'Conectado',
    'Previous page': 'Página anterior', 'Next page': 'Página siguiente', 'Escape': 'Esc', 'Enter': 'Enter', 'None': 'Ninguno',
    'None yet': 'Ninguno todavía', 'Off': 'Apagado', 'Auto': 'Automático', 'Automatic': 'Automático', 'Default': 'Predeterminado',
    'Choose…': 'Elegir…', 'Choose folder…': 'Elegir carpeta…', 'Copy details': 'Copiar detalles', 'Help': 'Ayuda',

    // Home
    'Hi!': '¡Hola!', 'At your service.': 'A tu servicio.', 'Oh, good. A new test subject.': 'Ah, qué bien. Un nuevo sujeto de pruebas.',
    'No strings. Shall we begin?': 'Sin ataduras. ¿Empezamos?', 'Hey, nice to meet you!': '¡Hola, mucho gusto!',
    "Alright, let's do this.": 'Bueno, manos a la obra.', 'Shall we get to work?': '¿Nos ponemos a trabajar?',
    'Actions': 'Acciones', 'Ask': 'Preguntar', 'Show list': 'Ver lista', 'Ask about an area': 'Preguntar por un área', 'Stop': 'Detener',
    'New chat': 'Nueva conversación', 'Start a new conversation': 'Empezar una conversación nueva', 'Recent': 'Reciente',
    'Nothing yet…': 'Nada todavía…', 'Saved to memory': 'Guardado en la memoria', 'Searched the web': 'Buscó en la web',
    'Looked at your screen': 'Miró tu pantalla',

    // Memory
    'What I remember': 'Lo que recuerdo', 'Commitments': 'Compromisos', 'Get to know me': 'Conóceme', 'Skills': 'Habilidades aprendidas',
    'Connections': 'Conexiones', 'Routines': 'Rutinas',
    "None yet. Say “remember how to do this” after I've done something.": 'Ninguna todavía. Di “recuerda cómo hacer esto” después de que haga algo.',
    'Forget': 'Olvidar', 'Search what I remember': 'Buscar en lo que recuerdo', 'Forget everything': 'Olvidar todo', 'Drop': 'Descartar',
    'Add key': 'Agregar clave', 'Change key': 'Cambiar clave',

    // Model
    'My full size.': 'Mi tamaño completo.', 'Half my size, so I take less of your screen.': 'La mitad de mi tamaño, para ocupar menos pantalla.',
    'I become a little arrow pointer, like your cursor.': 'Me vuelvo una flechita, como tu cursor.',
    'Low': 'Bajo', 'Medium': 'Medio', 'High': 'Alto', 'Extra': 'Extra', 'Max': 'Máximo', 'Ultra': 'Ultra',
    'Higher is smarter but slower.': 'Más alto es más inteligente pero más lento.', 'Much slower: answers can take a minute.': 'Mucho más lento: las respuestas pueden tardar un minuto.',
    "This model doesn't think.": 'Este modelo no razona.', 'Effort': 'Esfuerzo', 'Pick a model': 'Elige un modelo', 'Accounts': 'Cuentas',
    'Hybrid': 'Híbrido', 'Subagents': 'Subagentes', 'Backups': 'Respaldo', 'Sign in to use their models.': 'Inicia sesión para usar sus modelos.',
    'Which AI answers you.': 'Qué IA te responde.', 'Sign in on the Accounts tab first.': 'Primero inicia sesión en la pestaña Cuentas.',
    'Lite mode': 'Modo ligero', 'For small or local models. Fewer features.': 'Para modelos pequeños o locales. Menos funciones.',
    'A different model for each kind of job.': 'Un modelo distinto para cada tipo de trabajo.', 'Use hybrid models': 'Usar modelos híbridos',
    'Or name one: "use Opus for this".': 'O nombra uno: "usa Opus para esto".', 'Set all jobs to': 'Usar para todos los trabajos',
    'Default model': 'Modelo predeterminado', 'Up to two, tried in order.': 'Hasta dos, se prueban en orden.', 'Use backup models': 'Usar modelos de respaldo',
    'Switch when a model hits its limit.': 'Cambiar cuando un modelo llegue a su límite.', 'First backup': 'Primer respaldo', 'Second backup': 'Segundo respaldo',
    'Codex (headless)': 'Codex (sin interfaz)', 'Specialists I hand background work to.': 'Especialistas a los que paso trabajo en segundo plano.',
    'Use subagents': 'Usar subagentes', 'Up to three at once. They report back.': 'Hasta tres a la vez. Me informan al terminar.', 'Hand off': 'Delegar',
    'When I ask': 'Cuando yo lo pida', 'On its own too': 'También por su cuenta', 'I also hand off long jobs myself.': 'También delego trabajos largos por mi cuenta.',
    'Only when you ask for an agent.': 'Sólo cuando pidas un agente.', 'Follow hybrid': 'Seguir modelos híbridos', 'Another server': 'Otro servidor',
    'Add server': 'Agregar servidor', 'Cancel adding a server': 'Cancelar el nuevo servidor', 'Add a server': 'Agregar un servidor', 'Server name': 'Nombre del servidor',
    'Name': 'Nombre', 'Server address': 'Dirección del servidor', 'API key (optional)': 'Clave de API (opcional)',
    'Its models can see images': 'Sus modelos pueden ver imágenes', "Most servers don't say, so tell me.": 'La mayoría de servidores no lo indica, así que dímelo.',
    'Coding and commands': 'Código y comandos', 'Computer use': 'Uso del computador', 'Web research': 'Investigación web', 'Drawing': 'Dibujo',
    'Background agents': 'Agentes en segundo plano', 'Scout': 'Explorador', 'Web research.': 'Investigación web.', 'Builder': 'Constructor',
    'Code, pages and scripts.': 'Código, páginas y scripts.', 'Writer': 'Redactor', 'Documents, slides and copy.': 'Documentos, presentaciones y textos.',
    'Local models': 'Modelos locales', 'Requires login.': 'Requiere iniciar sesión.',

    // Appearance
    'Look': 'Aspecto', 'Size': 'Tamaño', 'Each look has its own name and voice.': 'Cada aspecto tiene su propio nombre y voz.',
    'How big I am on your screen.': 'Qué tan grande me ves en la pantalla.', 'Small': 'Pequeño', 'Cursor': 'Cursor',

    // Speaking
    'Checking VoiceStudio…': 'Revisando VoiceStudio…', "VoiceStudio isn't available.": 'VoiceStudio no está disponible.',
    'Check VoiceStudio again': 'Revisar VoiceStudio de nuevo', 'VoiceStudio voice': 'Voz de VoiceStudio', 'Engine default': 'La del motor',
    'Save a voice in VoiceStudio (clone or design one) to pick it here.': 'Guarda una voz en VoiceStudio (clonada o diseñada) para elegirla aquí.',
    'Voice mode': 'Modo de voz', 'How I talk with you.': 'Cómo hablo contigo.', 'Classic': 'Clásico', 'Live': 'En vivo',
    'I listen, think, then speak, one sentence at a time.': 'Escucho, pienso y luego hablo, una frase a la vez.',
    'A hands-free Gemini Live call: talk over me any time.': 'Una llamada de Gemini Live con manos libres: puedes interrumpirme cuando quieras.',
    'Spoken replies': 'Respuestas habladas', 'Hear me as well as read me.': 'Escúchame además de leerme.', 'Replies': 'Respuestas',
    'Text only': 'Sólo texto', 'Voice and text': 'Voz y texto', 'I answer in writing only.': 'Sólo respondo por escrito.',
    'Voice provider': 'Proveedor de voz', 'How much it speaks': 'Cuánto habla', 'Short': 'Corto', 'Everything': 'Todo',
    'VoiceStudio is slow. The full answer always shows as text.': 'VoiceStudio es lento. La respuesta completa siempre se muestra como texto.',
    'Gemini voice': 'Voz de Gemini', 'Voice model': 'Modelo de voz', "No credit left, so it's on Fish's free tier": 'Sin crédito: está usando el plan gratuito de Fish',
    'Shared with the Model page': 'Compartida con la página Modelo', 'Needed for spoken replies': 'Necesaria para las respuestas habladas',
    'Use another': 'Usar otra', 'More emotion. Slower, and costs more.': 'Más emoción. Más lenta y más costosa.',
    'Natural pace. Less emotion, costs less.': 'Ritmo natural. Menos emoción, menor costo.',
    'The most expressive: whispers, laughs and real excitement. It talks slower, with pauses between sentences.': 'La más expresiva: susurros, risas y emoción real. Habla más despacio, con pausas entre frases.',
    'A natural, quicker pace. Feelings only come through lightly.': 'Un ritmo natural y más rápido. Las emociones se notan poco.',
    'Quick. Costs less.': 'Rápida. Cuesta menos.', 'Studio quality. Costs more.': 'Calidad de estudio. Cuesta más.',
    'The quick, cheaper one: good for everyday replies.': 'La rápida y más barata: buena para respuestas del día a día.',
    "Google's best voice quality, with more feeling in it.": 'La mejor calidad de voz de Google, con más sentimiento.',
    'A voice for each look, acted out with feeling. Billed to your Fish Audio account.': 'Una voz para cada aspecto, interpretada con sentimiento. Se cobra a tu cuenta de Fish Audio.',
    "Google's voices: pick one of 30. Billed to your Google AI Studio account.": 'Las voces de Google: elige una de 30. Se cobra a tu cuenta de Google AI Studio.',
    'The free VoiceStudio app on this computer, in the engine and voices you set up there. Nothing leaves your computer.': 'La app gratuita VoiceStudio en este computador, con el motor y las voces que configuraste allí. Nada sale de tu computador.',
    'your Keychain': 'tu Llavero', 'Windows, encrypted for your account': 'Windows, cifrada para tu cuenta', 'your keyring': 'tu llavero', 'this computer': 'este computador',

    // Listening
    'Microphone': 'Micrófono', 'Picked mic (unplugged, using automatic)': 'Micrófono elegido (desconectado, usando el automático)',
    "Automatic (my Mac's languages)": 'Automático (los idiomas de mi Mac)', 'English': 'Inglés',
    "This language goes to Apple's servers. Add it under Dictation in System Settings to keep it on this Mac.": 'Este idioma se procesa en los servidores de Apple. Agrégalo en Dictado, en Ajustes del Sistema, para que se quede en este Mac.',
    'Speak in': 'Hablar en', 'The language you talk to me in.': 'El idioma en el que me hablas.', 'Language I speak': 'Idioma en que hablo',
    'Talk to me': 'Háblame', 'Show or hide me': 'Mostrarme u ocultarme', 'Ask me': 'Pregúntame', 'Your list': 'Tu lista', 'This panel': 'Este panel',
    'Voice input isn’t available on this computer.': 'La entrada de voz no está disponible en este computador.', 'Needs Voice control on': 'Requiere activar el control por voz',
    'Talking': 'Hablar', 'Speak instead of typing.': 'Habla en lugar de escribir.', 'Voice control': 'Control por voz',
    'The download failed': 'La descarga falló', 'Press your talk shortcut to talk': 'Pulsa tu atajo para hablar', 'Retry the download': 'Reintentar la descarga',
    'Mute Mac while talking': 'Silenciar el Mac mientras hablas', 'Other sounds go quiet while you talk': 'Los demás sonidos se silencian mientras hablas',
    'When the mic opens without a key.': 'Cuándo se abre el micrófono sin pulsar teclas.', 'Mic opens after every spoken reply.': 'El micrófono se abre después de cada respuesta hablada.',
    'Mic opens when I ask you something.': 'El micrófono se abre cuando te pregunto algo.', 'After every reply': 'Después de cada respuesta',
    'Not just questions, so you can keep talking.': 'No sólo con preguntas, para que sigas hablando.', 'Mic waits for you': 'El micrófono te espera',
    'Listen after reminders': 'Escuchar después de los recordatorios', 'Mic opens after a reminder, so you can say “snooze 10 minutes”.': 'El micrófono se abre después de un recordatorio, para que digas “pospón 10 minutos”.',
    'Wake word': 'Palabra de activación', 'Wake word name': 'Nombre de activación', 'Change the wake word name': 'Cambiar el nombre de activación',

    // Shortcuts
    'Add these as custom shortcuts in your keyboard settings, with any keys you like.': 'Agrégalos como atajos personalizados en los ajustes del teclado, con las teclas que quieras.',
    'This computer doesn’t allow shortcuts that work from anywhere.': 'Este computador no permite atajos que funcionen desde cualquier lugar.',
    'Talk': 'Hablar', 'Hold two keys to talk. Tap them to talk hands-free.': 'Mantén dos teclas para hablar. Tócalas para hablar con manos libres.',
    'Talk keys': 'Teclas para hablar', 'Highlight': 'Resaltar', 'Hold two keys and move the cursor round something to show me.': 'Mantén dos teclas y rodea algo con el cursor para mostrármelo.',
    'Type to me': 'Escríbeme', 'Tap two keys together to open a text box by the cursor.': 'Toca dos teclas a la vez para abrir un cuadro de texto junto al cursor.',
    'Type-to-ask keys': 'Teclas para escribir', 'No tap opens the text box, so the keys stay free for other apps. The Ask button on Home still opens it.': 'Ningún toque abre el cuadro de texto, así que las teclas quedan libres para otras apps. El botón Preguntar de Inicio sigue abriéndolo.',
    'Other keys': 'Otras teclas', 'Press Change, then the new keys. Esc cancels.': 'Pulsa Cambiar y luego las teclas nuevas. Esc cancela.',
    'Press the new keys…': 'Pulsa las teclas nuevas…', 'Hold Control, Option or Command too.': 'Mantén también Control, Option o Command.',
    'Hold Ctrl or Alt too.': 'Mantén también Ctrl o Alt.', 'Copied. Paste it into a new custom shortcut.': 'Copiado. Pégalo en un atajo personalizado nuevo.',
    "Couldn't copy it. Select the command and copy it instead.": 'No se pudo copiar. Selecciona el comando y cópialo a mano.',

    // Abilities
    'Things I do on my own through the day.': 'Cosas que hago por mi cuenta durante el día.', 'Morning briefing': 'Resumen de la mañana',
    'The first time you talk to me each day, I start with what’s due.': 'La primera vez que me hablas cada día, empiezo con lo pendiente.',
    'Include Todoist': 'Incluir Todoist', 'I read your Todoist window (opening it if needed). Stay signed in.': 'Leo tu ventana de Todoist (la abro si hace falta). Mantén la sesión iniciada.',
    'Focus block running': 'Bloque de concentración activo', 'Focus distractions': 'Distracciones', 'Stop the focus block': 'Detener el bloque de concentración',
    'Edit the distraction list': 'Editar la lista de distracciones', 'Scheduled jobs': 'Trabajos programados',
    'Work an agent does for you at set times. Ask me to schedule one.': 'Trabajo que un agente hace por ti a horas fijas. Pídeme que programe uno.',
    'Run now': 'Ejecutar ahora', 'Resume': 'Reanudar', 'Pause': 'Pausar', 'Paused': 'En pausa', 'No scheduled jobs yet.': 'Todavía no hay trabajos programados.',
    'Needs sign-in': 'Requiere iniciar sesión', 'Connecting…': 'Conectando…', 'Not connected yet': 'Sin conectar todavía',
    'No apps connected yet.': 'Todavía no hay apps conectadas.', 'Apps like Linear and Notion I can use for you.': 'Apps como Linear y Notion que puedo usar por ti.',
    'Connect an app': 'Conectar una app',

    // General
    'What I may do, and when I start.': 'Lo que puedo hacer y cuándo arranco.', 'Sound effects': 'Efectos de sonido', 'Where I appear': 'Dónde aparezco',
    'Beside your cursor, or from the top of the screen.': 'Junto a tu cursor o desde la parte superior de la pantalla.', 'Beside the cursor': 'Junto al cursor',
    'Capsule': 'Cápsula', 'Notch': 'Muesca', 'Everything beside your cursor, as usual.': 'Todo junto a tu cursor, como siempre.',
    'Everything in the notch, widening sideways.': 'Todo en la muesca, ensanchándose a los lados.', 'Everything in a capsule that drops from the notch.': 'Todo en una cápsula que baja desde la muesca.',
    'Everything in a capsule at the top of the screen.': 'Todo en una cápsula en la parte superior de la pantalla.', 'Game mode': 'Modo juego',
    'In a fullscreen game, I move to a panel at the edge of the screen.': 'En un juego a pantalla completa, me paso a un panel en el borde de la pantalla.',
    'Allow file edits and commands': 'Permitir editar archivos y ejecutar comandos', 'Change files and run commands': 'Cambiar archivos y ejecutar comandos',
    'Skip Allow prompts': 'Omitir las confirmaciones', 'Go ahead without asking first. Blocked steps stay blocked.': 'Seguir sin preguntar primero. Lo bloqueado sigue bloqueado.',
    'Learn skills': 'Aprender habilidades', 'After a long task that worked, I keep the how-to for next time.': 'Después de una tarea larga que salió bien, guardo cómo se hizo para la próxima.',
    'Open at login': 'Abrir al iniciar sesión', 'Sync memory': 'Sincronizar memoria', 'Share reminders and memory with your other computer': 'Compartir recordatorios y memoria con tu otro computador',
    'Sync anyway': 'Sincronizar de todos modos', 'Sync anyway, removing those items on every computer': 'Sincronizar de todos modos, quitando esos elementos en todos los computadores',
    'Stop syncing memory': 'Dejar de sincronizar la memoria', 'Set up': 'Configurar', 'Set up memory sync': 'Configurar la sincronización de memoria',
    'Setup guide': 'Guía de configuración', 'Show logs': 'Ver registros', 'Save diagnostics': 'Guardar diagnóstico',
    'Save a diagnostics file to send when something goes wrong': 'Guardar un archivo de diagnóstico para enviarlo cuando algo falle', 'Copy last error': 'Copiar el último error',
    'Copied the error details. Paste them into your report.': 'Se copiaron los detalles del error. Pégalos en tu reporte.',
    "Couldn't copy the error details. Try Save diagnostics.": 'No se pudieron copiar los detalles del error. Prueba Guardar diagnóstico.',
    'Language': 'Idioma', 'Interface language': 'Idioma de la interfaz', 'Switch to English': 'Cambiar a inglés', 'Switch to Spanish': 'Cambiar a español',

    // Second brain
    'Root': 'Raíz', 'Its rules (AGENTS.md); relative file paths start here': 'Sus reglas (AGENTS.md); las rutas relativas empiezan aquí',
    'Raw evidence': 'Evidencia original', 'Unedited proof: I read it, never change it': 'Pruebas sin editar: las leo, nunca las cambio',
    'Context (wiki)': 'Contexto (wiki)', 'Summarised memory, words only': 'Memoria resumida, sólo texto', 'Research': 'Investigación',
    'Write-ups built from the context': 'Informes construidos a partir del contexto', 'Projects': 'Proyectos', 'Each one self-contained': 'Cada uno independiente',
    'Agents folder': 'Carpeta de agentes', 'Its skills/ folder is listed beside your skills': 'Su carpeta skills/ aparece junto a tus habilidades',
    'Found': 'Encontrada', 'Missing': 'No existe', 'will create': 'se creará', 'Will create': 'Se creará', 'Desktop': 'Escritorio',
    'Choose your second brain folder': 'Elige la carpeta de tu segundo cerebro', 'Choose where to make your second brain': 'Elige dónde crear tu segundo cerebro',
    'Choose a parent folder and a name': 'Elige una carpeta contenedora y un nombre', 'Choose a folder': 'Elige una carpeta', 'Not made': 'Sin crear',
    'None found in the root. I look again at each new chat.': 'No se encontró ninguna en la raíz. Vuelvo a buscar en cada conversación nueva.',
    'Name of the new second brain folder': 'Nombre de la carpeta del nuevo segundo cerebro',
    'A folder of your notes I work from: its rules, files and skills.': 'Una carpeta de tus notas desde la que trabajo: sus reglas, archivos y habilidades.',
    'In use': 'En uso', 'Stop using the second brain folder': 'Dejar de usar la carpeta del segundo cerebro', 'How to start': 'Cómo empezar',
    'Use an existing folder': 'Usar una carpeta existente', 'Create a new one': 'Crear una nueva', 'Choose its folder; I find the rest by name.': 'Elige su carpeta; encuentro lo demás por nombre.',
    'Pick where and a name; I make the folders and starter files.': 'Elige dónde y un nombre; yo creo las carpetas y los archivos iniciales.', 'New one': 'Una nueva',
    'Made with AGENTS.md and the index files. Nothing there already is written over.': 'Se crea con AGENTS.md y los archivos de índice. No se sobrescribe nada que ya exista.',
    'Parent folder': 'Carpeta contenedora', 'Where to make it': 'Dónde crearla', 'Choose the folder to make the second brain in': 'Elige la carpeta donde crear el segundo cerebro',
    'Locations': 'Ubicaciones', 'Outside the root is fine while it is in your home folder.': 'Puede estar fuera de la raíz mientras esté en tu carpeta de inicio.',
    'Choose the root folder first.': 'Primero elige la carpeta raíz.',

    // What's new
    'New': 'Nuevo', 'Improved': 'Mejorado', 'Fixed': 'Corregido', 'Removed': 'Eliminado', 'In this update.': 'En esta actualización.',
    'Nothing here yet.': 'Todavía no hay nada aquí.', 'Everything I changed lately, newest first.': 'Todo lo que cambié últimamente, lo más reciente primero.',

    // Keys
    'Control': 'Control', 'Alt': 'Alt', 'Shift': 'Mayús', 'Command': 'Command', 'End': 'Fin',
  };

  // Phrases with values in them: [pattern, Spanish]. $1… are the values; t() also translates a value that is itself
  // a known phrase (Confirm: Quit Jarvis).
  const PATTERNS = [
    [/^Confirm: (.+)$/, (m) => `Confirmar: ${t(m[1]) ?? m[1]}`],
    [/^Jarvis (\S+) is installed\. Restarting$/, 'Jarvis $1 está instalado. Reiniciando'],
    [/^Installing Jarvis (\S+)$/, 'Instalando Jarvis $1'], [/^Get (\S+)$/, 'Obtener $1'],
    [/^Open the download page for Jarvis (\S+)$/, 'Abrir la página de descarga de Jarvis $1'], [/^Update to (\S+)$/, 'Actualizar a $1'],
    [/^Install Jarvis (\S+) and restart$/, 'Instalar Jarvis $1 y reiniciar'], [/^Jarvis (\S+) is up to date$/, 'Jarvis $1 está al día'],
    [/^Jarvis (\S+) is here!$/, '¡Llegó Jarvis $1!'],
    [/^Ask (.+), or tap (.+) anywhere$/, 'Pregúntale a $1 o toca $2 en cualquier parte'], [/^Or tap (.+) anywhere$/, 'O toca $1 en cualquier parte'],
    [/^Ask (.+)$/, 'Pregúntale a $1'], [/^Show (.+)$/, 'Mostrar a $1'],
    [/^Today: (\d+) requests? · (.+) tokens$/, (m) => `Hoy: ${m[1]} ${m[1] === '1' ? 'solicitud' : 'solicitudes'} · ${m[2]} tokens`],
    [/^View the skill (.+)$/, 'Ver la habilidad $1'], [/^Remove the skill (.+)$/, 'Quitar la habilidad $1'],
    [/^Forget: (.+)$/, 'Olvidar: $1'], [/^No match for "(.*)"\.$/, 'Nada coincide con "$1".'], [/^Search (\d+) memories$/, 'Buscar en $1 recuerdos'],
    [/^Forget all (\d+) things I remember$/, 'Olvidar las $1 cosas que recuerdo'], [/^Forget all (\d+)$/, 'Olvidar las $1'],
    [/^Overdue · (.+)$/, 'Vencido · $1'], [/^Done: (.+)$/, 'Hecho: $1'], [/^Drop: (.+)$/, 'Descartar: $1'],
    [/^Signing in to (.+?)(…)?$/, 'Iniciando sesión en $1$2'], [/^Sign in to (.+)$/, 'Iniciar sesión en $1'], [/^Connect (.+)$/, 'Conectar $1'],
    [/^Add (.+) API key$/, 'Agregar clave de API de $1'], [/^Effort for (.+)$/, 'Esfuerzo de $1'], [/^Remove (.+) from Jarvis$/, 'Quitar $1 de Jarvis'],
    [/^Using (.+) for this job$/, 'Usando $1 para este trabajo'], [/^Using (.+) for now$/, 'Usando $1 por ahora'], [/^Order: (.+)$/, 'Orden: $1'],
    [/^Codex unavailable: (.+)$/, 'Codex no disponible: $1'],
    [/^I'm (.+) now\.$/, 'Ahora soy $1.'], [/^Switch me to (.+), with (.+)'s own voice\.$/, 'Cámbiame a $1, con la voz de $2.'],
    [/^Connected · (\d+) tools?$/, (m) => `Conectado · ${m[1]} ${m[1] === '1' ? 'herramienta' : 'herramientas'}`], [/^Connected · (.+)$/, 'Conectado · $1'],
    [/^Voice for (.+)$/, 'Voz de $1'],
    [/^Add a (.+) key to hear me talk\.$/, 'Agrega una clave de $1 para oírme hablar.'],
    [/^I say my answers out loud too, in the voice below\.$/, 'También digo mis respuestas en voz alta, con la voz de abajo.'],
    [/^I say my answers out loud too, in the voice below\. Needs a (.+) key\.$/, 'También digo mis respuestas en voz alta, con la voz de abajo. Requiere una clave de $1.'],
    [/^Saved in (.+)$/, (m) => `Guardada en ${t(m[1]) ?? m[1]}`], [/^Change the (.+) key$/, 'Cambiar la clave de $1'], [/^Add a (.+) key$/, 'Agregar una clave de $1'],
    [/^Remove the (.+) key$/, 'Quitar la clave de $1'], [/^(Fish Audio|Gemini) key$/, 'Clave de $1'],
    [/^About \$(\S+) per 100 replies, billed to your Google AI Studio account \(it has a free tier\)\.$/, 'Unos $1 dólares por cada 100 respuestas, cobrados a tu cuenta de Google AI Studio (tiene un plan gratuito).'],
    [/^Automatic \((.+)\)$/, 'Automático ($1)'],
    [/^Downloading the voice model… (\d+)%$/, 'Descargando el modelo de voz… $1%'], [/^Needs a (.+) download$/, 'Requiere una descarga de $1'],
    [/^Hold (.+) to talk$/, 'Mantén $1 para hablar'], [/^Download \((.+)\)$/, 'Descargar ($1)'],
    [/^Say “Hey (.+)” to talk\. Mic stays on\.$/, 'Di “Hey $1” para hablar. El micrófono queda encendido.'],
    [/^Copy the command for (.+)$/, 'Copiar el comando para $1'],
    [/^Hold (.+) to talk\. If they’re your typing keys, the two swap\.$/, 'Mantén $1 para hablar. Si son tus teclas para escribir, se intercambian.'],
    [/^Tap (.+) together, anywhere, to type to me\.$/, 'Toca $1 a la vez, en cualquier parte, para escribirme.'],
    [/^Stop changing the keys for (.+)$/, 'Dejar de cambiar las teclas de $1'], [/^Change the keys for (.+)$/, 'Cambiar las teclas de $1'],
    [/^Until (.+?)( · (.+))?$/, (m) => `Hasta las ${m[1]}${m[2] ? ` · ${m[3]}` : ''}`],
    [/^Say “focus for 30 minutes”\. I watch for: (.+)$/, 'Di “concéntrate 30 minutos”. Vigilo: $1'],
    [/^Run (.+) now$/, 'Ejecutar $1 ahora'], [/^Remove the (.+) connection and its keys$/, 'Quitar la conexión $1 y sus claves'], [/^Remove (.+)$/, 'Quitar $1'],
    [/^Needs a key( \((.+)\))?$/, (m) => `Requiere una clave${m[1] ? ` (${m[2]})` : ''}`], [/^Not working: (.+)$/, 'No funciona: $1'],
    [/^Not syncing: (.+)$/, 'Sin sincronizar: $1'], [/^Via (.+)$/, 'Vía $1'],
    [/^Choose the (.+) folder$/, (m) => `Elige la carpeta ${t(m[1][0].toUpperCase() + m[1].slice(1))?.toLowerCase() ?? m[1]}`],
    [/^Can't find (.+)$/, 'No encuentro $1'], [/^Found: (.+)$/, 'Encontrado: $1'],
    [/^The lit one is what's new in this update\.$/, 'Lo resaltado es lo nuevo de esta actualización.'],
    [/^The lit (\d+) are what's new in this update\.$/, 'Los $1 resaltados son lo nuevo de esta actualización.'],
  ];

  // The Spanish for `s`, or null when it isn't a known phrase. Spaces around it are kept.
  function t(s) {
    const text = String(s ?? ''), core = text.trim();
    if (!core) return null;
    let out = Object.hasOwn(ES, core) ? ES[core] : null;
    if (out == null) {
      for (const [re, to] of PATTERNS) {
        const m = core.match(re);
        if (m) { out = typeof to === 'function' ? to(m) : core.replace(re, to); break; }
      }
    }
    if (out == null) return null;
    const lead = text.slice(0, text.indexOf(core)), tail = text.slice(text.indexOf(core) + core.length);
    return lead + out + tail;
  }

  const ATTRS = ['aria-label', 'title', 'placeholder', 'data-tip', 'data-aria', 'data-name'];
  const SKIP = 'script, style, textarea, input, [contenteditable="true"], [data-i18n="off"]';
  // What each text node or attribute said in English, and what this layer last wrote there: a write that differs
  // from ours is new English from the page.
  const source = new WeakMap(), wrote = new WeakMap();
  const attrSource = new WeakMap(), attrWrote = new WeakMap();
  let lang = 'en';
  try { lang = localStorage.getItem('jarvis.uiLang') === 'es' ? 'es' : 'en'; } catch {}

  function doText(node) {
    if (node.parentElement?.closest(SKIP)) return;
    if (!source.has(node) || node.data !== wrote.get(node)) source.set(node, node.data);
    const en = source.get(node), want = lang === 'es' ? (t(en) ?? en) : en;
    if (node.data !== want) node.data = want;
    wrote.set(node, want);
  }
  function doAttrs(elm) {
    if (elm.closest(SKIP) && !elm.matches('input, textarea')) return;
    let src = attrSource.get(elm), mine = attrWrote.get(elm);
    if (!src) { src = {}; mine = {}; attrSource.set(elm, src); attrWrote.set(elm, mine); }
    for (const a of ATTRS) {
      if (!elm.hasAttribute(a)) continue;
      const now = elm.getAttribute(a);
      if (!(a in src) || now !== mine[a]) src[a] = now;
      const want = lang === 'es' ? (t(src[a]) ?? src[a]) : src[a];
      if (now !== want) elm.setAttribute(a, want);
      mine[a] = want;
    }
  }
  function walk(root) {
    if (root.nodeType === Node.TEXT_NODE) return doText(root);
    if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;
    if (root.nodeType === Node.ELEMENT_NODE) doAttrs(root);
    const it = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    for (let n = it.nextNode(); n; n = it.nextNode()) (n.nodeType === Node.TEXT_NODE ? doText : doAttrs)(n);
  }

  const observer = new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === 'childList') r.addedNodes.forEach(walk);
      else if (r.type === 'characterData') doText(r.target);
      else if (r.type === 'attributes') doAttrs(r.target);
    }
  });

  function setLang(next) {
    next = next === 'es' ? 'es' : 'en';
    try { localStorage.setItem('jarvis.uiLang', next); } catch {}
    if (next === lang) return;
    lang = next;
    document.documentElement.lang = lang;
    if (document.body) walk(document.body);
    window.dispatchEvent(new CustomEvent('jarvis-lang', { detail: lang }));
  }

  function start() {
    document.documentElement.lang = lang;
    walk(document.body);
    observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start, { once: true });

  window.JarvisI18n = { t, setLang, get lang() { return lang; } };
})();
