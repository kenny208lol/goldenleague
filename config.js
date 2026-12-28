/*
  GoldenLeague · Configuración central
  Edita este archivo para cambiar TODO el contenido de la página:
  marca, colores, textos, torneos (banners y llaves), equipos, calendario y reglas.
*/
window.GL_CONFIG = {
  site: {
    title: "GoldenLeague · FastLight",
    brandA: "Golden",
    brandB: "League",
    logoSymbol: "✦",
    footer: "© 2026 GoldenLeague. No afiliado a Riot Games.",
    snow: true,
    // Pega aquí tu invitación, por ejemplo "https://discord.gg/xxxxxxx"
    discord: "https://discord.gg/x27QEAEt8E",
    snowAmount: 45
  },

  theme: {
    void: "#07040d",
    void2: "#120a1f",
    void3: "#1c1030",
    violet: "#9b4dff",
    magenta: "#d43dff",
    ice: "#9fe3ff",
    gold: "#e8b64c",
    gold2: "#f6d98a",
    text: "#ece6f5",
    muted: "#a99cbf"
  },

  /* Reglas para crear equipos */
  rules: {
    teamsOpen: false, // false = por ahora nadie puede crear equipos desde la página
    teamSize: 5, // titulares
    subs: 2,     // suplentes
    iconMaxKB: 5120,
    regions: ["LAS", "LAN", "BR"] // regiones disponibles al crear un equipo
  },

  /*
    Base de datos (Supabase). La clave "publishable" es pública por diseño:
    los permisos los controla la propia base. Nunca pongas aquí una clave "secret" o "service_role".
    El estado y las plazas de cada competición también se guardan en la tabla "competitions".
  */
  backend: {
    url: "https://zwnxqhexmfsaejaxuhbw.supabase.co",
    key: "sb_publishable_ldI-ITBSwn6JlclFrj4_4A_rQSCp4Ub"
  },

  nav: {
    cta: { label: "Liga FastLight", href: "./fastlight.html" },
    // ocultos por ahora: { label: "GoldenCups", href: "#torneos" }, { label: "Equipos", href: "#equipos" }
    links: [
      { label: "Liga", href: "#liga" },
      { label: "Camino al trono", href: "#camino" },
      { label: "Calendario", href: "#calendario" },
      { label: "FastLight", href: "./fastlight.html", bolt: true },
      { label: "Drafts", href: "./drafts.html" }
    ]
  },

  hero: {
    image: "./img/hero.jpg",
    eyebrow: "Edición 2 · Inscripciones desde el 30 de diciembre",
    titleLine1: "GoldenLeague",
    titleLine2: "FastLight",
    fastlight: true, // GoldenLeague en dorado y FastLight en celeste con rayo
    lead: "Se viene el segundo filtro para GoldenLeague: 14 equipos, series al mejor de 3 y un reglamento más estricto. Del 1.º al 3.º se llevan el PASS directo y del 4.º al 7.º juegan el repechaje. La liga arranca en enero.",
    primary: { label: "Ver Liga FastLight", href: "./fastlight.html" },
    secondary: { label: "Ver la liga", href: "#liga" },
    countdownTo: "2026-12-30T00:00:00-03:00", // apertura de inscripciones de la Edición 2 (hora de Argentina)
    countdownLabel: "Las inscripciones abren en",
    countdownDone: "¡Inscripciones abiertas!", // reemplaza a la cuenta atrás cuando llega a cero
    showCountdown: true
  },

  stats: [],

  sections: {
    tournaments: { show: false, title: "Torneos", accent: "GoldenCups", text: "Desliza para ver todos los torneos. Si ya tienes tu equipo de 5, inscríbelo con un clic." },
    league: { show: true, title: "Liga", accent: "GoldenLeague", text: "La liga principal de la comunidad. Ya hay 4 equipos con PASS de la primera FastLight: Triple Alianza, Triple Falcon, Apicultores Hive y Kestrel Esports, ganador del repechaje. En la Edición 2 se reparten más lugares.", emptyText: "Todavía no hay equipos en la liga." },
    teams: { show: false, title: "Equipos", accent: "de la liga", text: "Elige tu región, sube el icono de tu equipo e invita a 5 titulares y 2 suplentes." },
    throne: { show: true, title: "Camino al", accent: "trono", text: "Así van las llaves de cada torneo. Los ganadores de cada cruce aparecen en dorado.", tbd: "Por definir", emptyText: "Aún no hay equipos inscritos. La llave se completa a medida que se inscriben." },
    schedule: { show: true, title: "Calendario", accent: "", text: "Todos los partidos se retransmiten en directo (hora de Argentina).", emptyText: "El calendario se publica cuando cierre la inscripción y esté el fixture." },
    join: { show: false, eyebrow: "Únete a GoldenLeague", title: "¿Te atreves a entrar en el Vacío?", text: "Crea tu cuenta, invita a tus compañeros y elige tu torneo.", button: "Crear cuenta" }
  },

  /*
    Liga: para cargar un resultado, agrega una línea en "matches" con los nombres exactos de los equipos:
      { a: "Poros del Sur", b: "Lobos de Invierno", sa: 2, sb: 1 }
    La tabla (jugados, victorias, empates, derrotas y puntos) se calcula sola.
    status: "open" | "live" | "soon" | "closed" (solo "open" acepta inscripciones).
  */
  league: {
    id: "liga", name: "Liga GoldenLeague", status: "soon", capacity: 16,
    points: { win: 3, draw: 1, loss: 0 },
    matches: [],
    // Equipos con PASS: ocupan un lugar en la tabla aunque no tengan cuenta en la página
    qualified: [
      { name: "Triple Alianza", tag: "TA", color: "#cd8a4b" },
      { name: "Triple Falcon", tag: "TF", color: "#9fe3ff" },
      { name: "Apicultores Hive", tag: "APIH", color: "#e8b64c" },
      { name: "Kestrel Esports", tag: "KES", color: "#2ee6d0" }
    ]
  },

  /*
    Páginas de Ayuda, Privacidad y Términos (se abren desde el pie).
    Cada bloque es ["Título", "Texto"]. Son un texto base: revísalos antes de publicar.
  */
  info: {
    ayuda: { title: "Ayuda", updated: "", blocks: [
      ["¿Cómo creo mi cuenta?", "Haz clic en Entrar y elige Crear cuenta. Necesitas tu nombre de LoL con su etiqueta (por ejemplo Nombre#LAS), un email y una contraseña de al menos 8 caracteres. Para volver a entrar se usa el email."],
      ["Olvidé mi contraseña", "Haz clic en Entrar y luego en ¿Olvidaste tu contraseña? Escribe tu email y abre el enlace que te enviamos para elegir una nueva. Si no lo ves, revisa el correo no deseado."],
      ["¿Cómo armo un equipo?", "En Equipos, haz clic en Crear equipo. Elige región, nombre, TAG e icono, e invita a 4 titulares más (contigo son 5) y hasta 2 suplentes. Solo puedes invitar a jugadores registrados."],
      ["Me invitaron a un equipo, ¿dónde acepto?", "En el sobre que aparece arriba cuando inicias sesión. No figuras en el equipo hasta que aceptes. Solo puedes estar en un equipo a la vez."],
      ["¿Cómo me inscribo en un torneo?", "El capitán, con 5 titulares confirmados, hace clic en el botón del torneo. La inscripción en las GoldenCups es inmediata si quedan plazas."],
      ["¿Cómo entro a la liga?", "El capitán envía una solicitud y el organizador la acepta o la rechaza. El equipo aparece en la tabla cuando se acepta."],
      ["¿Cómo se puntúa en la liga?", "Victoria 3 puntos, empate 1 y derrota 0. Los resultados los carga el organizador."],
      ["Mi equipo ya no figura inscrito", "Si un equipo baja de 5 titulares confirmados, pierde sus inscripciones. Completa el equipo y vuelve a inscribirlo."],
      ["Necesito más ayuda", "Escríbenos en el Discord con el botón Unirse al Discord."]
    ] },
    privacidad: { title: "Privacidad", updated: "27 de noviembre de 2026", blocks: [
      ["Qué datos guardamos", "Tu email, tu contraseña (cifrada, nadie del equipo puede leerla), tu nombre de LoL, los equipos que creas o integras con su icono, las invitaciones, las inscripciones y los resultados."],
      ["Qué es público", "Cualquier visitante puede ver los nombres de LoL, los equipos, sus iconos y jugadores confirmados, las inscripciones aceptadas y los resultados. Tu email no se muestra en la página."],
      ["Para qué los usamos", "Solo para tu cuenta y para organizar la liga y los torneos. No vendemos tus datos ni mostramos publicidad."],
      ["Dónde se guardan", "En Supabase, un proveedor de base de datos y autenticación, en servidores de Estados Unidos. La página además carga tipografías de Google Fonts y una librería desde jsDelivr, y la sección Drafts carga los campeones y sus imágenes desde Riot Data Dragon, de Riot Games; esos servicios reciben datos técnicos como tu dirección IP."],
      ["En tu navegador", "Guardamos en tu navegador lo necesario para mantener tu sesión iniciada y, si usas Drafts, los enlaces y el estado de tus drafts. No usamos herramientas de seguimiento ni de publicidad."],
      ["Tus derechos", "Puedes pedir ver, corregir o borrar tu cuenta y tus datos escribiendo al organizador en el Discord. Al borrar la cuenta se eliminan también los equipos de los que eres capitán."],
      ["Menores de edad", "Si eres menor de edad, participa solo con permiso de tu madre, padre o tutor."],
      ["Cambios", "Si cambiamos esta política, publicaremos la nueva versión aquí con su fecha."]
    ] },
    terminos: { title: "Términos", updated: "27 de noviembre de 2026", blocks: [
      ["Aceptación", "Al crear una cuenta o participar en GoldenLeague aceptas estos términos."],
      ["Tu cuenta", "Usa tu propio nombre de LoL y datos reales. Eres responsable de tu contraseña. No crees cuentas para hacerte pasar por otra persona."],
      ["Equipos", "No uses nombres, etiquetas ni imágenes ofensivos o que no tengas derecho a usar. El organizador puede pedir cambios o eliminarlos."],
      ["Juego limpio", "Están prohibidos las trampas, los programas no permitidos, compartir cuentas, jugar con la cuenta de otra persona, arreglar partidos y acosar o insultar."],
      ["Liga y torneos", "El organizador decide qué equipos entran a la liga, fija fechas y reglas, carga los resultados y resuelve los reclamos. Puede suspender o descalificar a quien incumpla estos términos."],
      ["Premios", "Las condiciones de cada premio las informa el organizador antes de la competición."],
      ["Disponibilidad", "La página puede tener interrupciones o cambios. Las competiciones pueden reprogramarse o cancelarse, y se avisará en el Discord."],
      ["Riot Games", "GoldenLeague es un proyecto de la comunidad, no está afiliado ni respaldado por Riot Games. League of Legends y Riot Games son marcas de Riot Games, Inc. También debes cumplir las condiciones de Riot."]
    ] }
  },

  /* Adornos: deja una ruta vacía ("") para quitar esa pieza */
  decor: {
    logo: "./img/ascenso/logo.svg",
    heroIcon: "./img/ascenso/icono-portada.svg",
    sectionIcon: "./img/ascenso/icono-seccion.svg",
    pageBackground: "./img/ascenso/fondo-pagina.svg",
    joinBackground: "./img/ascenso/fondo-unirse.svg",
    bannerTournaments: "", // sacado por ahora; para volver a ponerlo: "./img/ascenso/banner-inscripciones.svg"
    bannerSchedule: "" // sacado por ahora; para volver a ponerlo: "./img/ascenso/banner-final.svg"
  },

  throne: {
    trophyImage: "./img/trophy.png",
    trophyAlt: "Trofeo dorado con un cristal del Vacío"
  },

  /*
    status: "live" | "open" | "soon" | "closed"
    Solo los torneos "open" aceptan inscripciones.
    bracket: opcional. Si no existe, la llave se genera con los equipos inscritos.
    En los marcadores usa null para partidos sin jugar.
  */
  tournaments: [
    {
      id: "trofeo-vacio", status: "soon", statusLabel: "Próximamente",
      name: "Trofeo del Vacío", banner: "./img/banner-void.jpg", accent: "#9b4dff",
      description: "El torneo principal 5v5 en la Grieta del Invocador. Solo los más fuertes sobreviven al Vacío.",
      format: "5v5 · BO3", prize: "3.000€", rank: "Platino+", dateLabel: "Final", date: "24 Dic",
      filled: 0, capacity: 8,
      bracket: {
        rounds: [
          { name: "Cuartos", matches: [
            { a: "Escarcha Abisal", b: "Lobos de Invierno", sa: 2, sb: 0 },
            { a: "Kai'Navidad", b: "Poros Gélidos", sa: 2, sb: 1 },
            { a: "Grieta Boreal", b: "Heraldos del Vacío", sa: 1, sb: 2 },
            { a: "Copos Letales", b: "Trineo Oscuro", sa: null, sb: null }
          ]},
          { name: "Semifinales", matches: [
            { a: "Escarcha Abisal", b: "Kai'Navidad", sa: null, sb: null },
            { a: "Heraldos del Vacío", b: "Por definir", sa: null, sb: null }
          ]},
          { name: "Gran final · 24 Dic", final: true, matches: [
            { a: "Por definir", b: "Por definir", sa: null, sb: null }
          ]}
        ]
      }
    },
    {
      id: "aram-nieves", status: "soon", statusLabel: "Próximamente",
      name: "ARAM de las Nieves", banner: "./img/banner-aram.jpg", accent: "#9fe3ff",
      description: "Caos en el Abismo de los Lamentos con skins de Pueblo Nevado. Todos los rangos.",
      format: "5v5 · BO1", prize: "1.200€", rank: "Abierto", dateLabel: "Inicio", date: "28 Dic",
      filled: 0, capacity: 16
    },
    {
      id: "copa-pueblo-nevado", status: "soon", statusLabel: "Próximamente",
      name: "Copa Pueblo Nevado", banner: "./img/banner-pueblo.jpg", accent: "#e8b64c",
      description: "Torneo festivo en la Grieta para celebrar el fin de año. Cada victoria abre un regalo.",
      format: "5v5 · BO1", prize: "1.800€", rank: "Oro+", dateLabel: "Inicio", date: "30 Dic",
      filled: 0, capacity: 8
    },
    {
      id: "copa-verano", status: "soon", statusLabel: "Próximamente",
      name: "Copa de Verano", banner: "./img/banner-summer.jpg", accent: "#ff9a5c",
      description: "Cuando se derrita la nieve, la Grieta se calienta. Torneo de mitad de temporada.",
      format: "5v5 · BO3", prize: "800€", rank: "Abierto", dateLabel: "Inicio", date: "Jun 2027",
      filled: 0, capacity: 16
    }
  ],

  /* Equipos clasificados fijos (los equipos creados por usuarios se añaden solos) */
  teams: [
    { name: "Escarcha Abisal", tag: "EAB", color: "#9b4dff", region: "EUW", wins: 6, losses: 1, roster: ["Frost", "Nyx", "Voidr", "Kael", "Brr"] },
    { name: "Kai'Navidad", tag: "KAI", color: "#d43dff", region: "EUW", wins: 6, losses: 1, roster: ["Ruu", "Snow", "Kaiz", "Elf", "Mist"] },
    { name: "Heraldos del Vacío", tag: "HDV", color: "#e8b64c", region: "EUW", wins: 5, losses: 2, roster: ["Rift", "Hex", "Zyra", "Vel", "Ono"] },
    { name: "Copos Letales", tag: "CPL", color: "#9fe3ff", region: "EUW", wins: 5, losses: 2, roster: ["Flake", "Ice", "Rho", "Tundra", "Gel"] },
    { name: "Trineo Oscuro", tag: "TRO", color: "#ff6b8a", region: "EUW", wins: 4, losses: 3, roster: ["Sled", "Noct", "Grim", "Holly", "Fen"] },
    { name: "Grieta Boreal", tag: "GBO", color: "#7ef0b0", region: "EUW", wins: 4, losses: 3, roster: ["Aur", "Bor", "Lux", "Pine", "Yeti"] },
    { name: "Poros Gélidos", tag: "POR", color: "#b8c6ff", region: "EUW", wins: 3, losses: 4, roster: ["Poro", "Fluff", "Cub", "Nev", "Glow"] },
    { name: "Lobos de Invierno", tag: "LDI", color: "#f6d98a", region: "EUW", wins: 3, losses: 4, roster: ["Wolf", "Fang", "Howl", "Ash", "Kin"] }
  ],

  /* Formato: { day: "18", month: "Dic", a: "Equipo A", b: "Equipo B", time: "19:00" } (separator: "✦" opcional) */
  schedule: []
};
