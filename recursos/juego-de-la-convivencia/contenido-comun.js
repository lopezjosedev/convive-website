/* =====================================================================
   EL JUEGO DE LA CONVIVENCIA · CONVIVE — CONTENIDO COMÚN
   Lo que comparten TODAS las ediciones: reglas, guía para el adulto,
   tipos de acción, sorpresas del dado y dimensiones por defecto.
   Cada edición (carpeta /ediciones) puede reemplazar cualquiera de estos
   datos con los suyos. Solo textos: no hay lógica en este archivo.
   ===================================================================== */
window.CONVIVE_COMUN = {
  "textos": {
    "marca": "CONVIVE",
    "titulo": "El juego de la convivencia",
    "tituloPartes": [
      "El juego de",
      "la convivencia"
    ],
    "eslogan": "Ver, comprender, actuar.",
    "necesitan": [
      "El tablero impreso",
      "Una ficha para cada jugador: moneda, botón u objeto chico",
      "Un celular para el dado digital",
      "10 a 15 minutos tranquilos"
    ],
    "preparacion": [
      {
        "icono": "tablero",
        "texto": "El tablero impreso en A4",
        "accion": "tablero"
      },
      {
        "icono": "fichas",
        "texto": "Una ficha para cada jugador: moneda, botón u objeto chico",
        "accion": null
      },
      {
        "icono": "celular",
        "texto": "Este celular es el dado digital",
        "accion": null
      },
      {
        "icono": "instrucciones",
        "texto": "Las instrucciones para leer juntos",
        "accion": "instrucciones"
      }
    ],
    "archivos": {
      "tablero": "tablero/tablero-convive.jpg",
      "tableroImprimir": "tablero/tablero-convive-300.png",
      "instrucciones": "tablero/instrucciones-300.png",
      "instruccionesImprimir": "tablero/instrucciones-300.png"
    },
    "botones": {
      "tablero": "Ver",
      "instrucciones": "Ver",
      "pronto": "Muy pronto",
      "descargar": "Descargar el tablero"
    },
    "comoSeJuega": [
      "Todos ponen su ficha en INICIO. Empieza el más chico.",
      "En tu turno, elegí el dado: «para chicos» o «para adultos». Tocá «Tirar el dado»: sale un número y una tarjeta.",
      "Avanzá tu ficha tantas casillas como diga el número.",
      "Hacé lo que pide la tarjeta: contar, completar, elegir o imaginar.",
      "¡Atención, el dado tiene sorpresas! A veces te pide avanzar, retroceder o hacer avanzar a un compañero que vos elijas.",
      "¿Caíste al pie de una escalera? ¡Subí por el atajo!",
      "¿Caíste en una casilla que brilla? Es un casillero de la buena convivencia: tocá el botón ✨ y descubrí qué tiene de especial.",
      "Cuando una ficha llega a la LLEGADA, termina el recorrido y lo festejan juntos. No hay ganadores: llegar es de todos."
    ],
    "orientaciones": [
      "Elegí un momento tranquilo. Jugá con curiosidad, no como si tomaras un examen. No completes las respuestas ni las uses para retar o comparar.",
      "Vos también jugás: en tu turno elegí el «Dado para adultos». Contá algo tuyo con sinceridad y brevedad; no uses tu turno para dar consejos ni comparar.",
      "No respondas por tu hijo ni lo fuerces a contar algo.",
      "Escuchá sin corregir ni presionar. No hace falta responder todas las tarjetas ni recorrer todos los temas.",
      "Si una tarjeta lo angustia o lo pone mal, no insistas: puede pasar el turno o pueden terminar el juego.",
      "Si cuenta algo preocupante, agradecé que lo haya contado. Más tarde, con calma, preguntá qué pasó, si volvió a pasar, quién pudo ayudar y qué necesita. No hace falta hacer todas esas preguntas durante el juego.",
      "Si aparece una situación de maltrato, priorizá su seguridad y acordá con tu hijo y con la escuela cómo acompañarlo. Ante un riesgo inmediato, priorizá la protección.",
      "Que no cuente nada no significa que no haya pasado nada. Este juego invita a conversar: no diagnostica ni evalúa."
    ],
    "aviso": "Es un juego para conversar en familia. No es un test, no da puntajes y no guarda respuestas.",
    "pasar": "¡Está bien! Pasar también es parte del juego.",
    "sinCambio": "No quedan otras tarjetas de este tipo. Si querés, podés pasar.",
    "agotado": "Ya salieron todas las tarjetas de esta edición.",
    "agotadoAdulto": "Ya salieron todas las tarjetas para adultos. Pueden seguir con el dado para chicos.",
    "modoChico": "Dado para chicos",
    "modoAdulto": "Dado para adultos",
    "versionAdulto": "Versión adultos",
    "temasPendientes": "Hoy no llegaron a aparecer todos los temas del juego. Si tienen ganas, pueden seguir con algunas tarjetas más, sin obligación.",
    "cierreTitulo": "¡Llegamos! Gracias por compartir este recorrido",
    "enlaces": {
      "sitio": "https://sistemaconvive.com",
      "recursos": "https://sistemaconvive.com/recursos"
    },
    "firma": "Un recurso de CONVIVE",
    "conoceMas": "Conocé más",
    "principioTitulo": "Acá no se compite: se colabora",
    "principio": "Todos juegan en el mismo equipo. Cuando una ficha llega a la LLEGADA, llegamos todos juntos.",
    "cierrePrincipio": "En este juego no hay ganadores: cuando una ficha llegó, llegamos todos."
  },
  "coloresTipo": {
    "contar": "#1AA5A2",
    "completar": "#4A9FD8",
    "elegir": "#8E7CC3",
    "imaginar": "#F2B134"
  },
  "tiposDescripcion": {
    "contar": "Recordá y contá algo que pasó.",
    "completar": "Terminá la frase.",
    "elegir": "Una palabra, un color o una opción.",
    "imaginar": "Cómo te gustaría que fuera."
  },
  "tipos": {
    "contar": "Para contar",
    "completar": "Para completar",
    "elegir": "Para elegir",
    "imaginar": "Para imaginar",
    "mostrar": "Para mostrar"
  },
  "probabilidadSorpresa": 0.25,
  "sorpresas": [
    {
      "id": "S-01",
      "tipo": "avanzar",
      "texto": "¡Viento a favor! Avanzá 2 casillas más."
    },
    {
      "id": "S-02",
      "tipo": "avanzar",
      "texto": "Atajo por el patio: avanzá 3 casillas más."
    },
    {
      "id": "S-03",
      "tipo": "avanzar",
      "texto": "¡Sonó el timbre! Avanzá 1 casilla más."
    },
    {
      "id": "S-04",
      "tipo": "companero",
      "texto": "Elegí a un compañero de juego: avanza 2 casillas."
    },
    {
      "id": "S-05",
      "tipo": "companero",
      "texto": "¡Trabajo en equipo! Elegí a quien esté más atrás: avanza 3 casillas."
    },
    {
      "id": "S-06",
      "tipo": "retroceder",
      "texto": "Te olvidaste la mochila en el aula: volvé 1 casilla a buscarla."
    },
    {
      "id": "S-07",
      "tipo": "retroceder",
      "texto": "Te quedaste charlando en el recreo: volvé 2 casillas."
    }
  ],
  "casilleroConvivencia": {
    "titulo": "Casillero de la buena convivencia",
    "intro": "¡Esta casilla brilla porque acá se juega en equipo!",
    "cierre": "Cuando terminen, todas las fichas avanzan 1 casilla."
  },
  "dimensiones": [
    {
      "id": "pertenencia",
      "nombre": "Pertenencia",
      "color": "#1AA5A2"
    },
    {
      "id": "amistades",
      "nombre": "Amistades",
      "color": "#FF7A5C"
    },
    {
      "id": "malestar",
      "nombre": "Malestar y exclusión",
      "color": "#8E7CC3"
    },
    {
      "id": "proteccion",
      "nombre": "Protección y ayuda",
      "color": "#F2B134"
    },
    {
      "id": "prosocialidad",
      "nombre": "Prosocialidad",
      "color": "#6DBE8B"
    },
    {
      "id": "conflictos",
      "nombre": "Conflictos",
      "color": "#4A9FD8"
    }
  ]
};
