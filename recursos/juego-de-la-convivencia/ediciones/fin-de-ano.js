/* =====================================================================
   EDICIÓN: Versión fin de año — «Lo que las notas no cuentan»
   Banco v0.8: 52 tarjetas (36 centrales + 16 complementarias). Base: 48 tarjetas (v0.7 con 14 preguntas para contar reescritas como abiertas) (36 centrales + 12 complementarias).

   Para crear una edición nueva: copiá este archivo con otro nombre
   (p. ej. amistades.js), cambiá id, nombre, lema, textos, desafíos y
   tarjetas, y sumala en ediciones/indice.js.
   - tarjetas: id único, dimension, tipo, prioridad (central |
     complementaria), titulo, consigna y explora (uso adulto, no se muestra).
   - consignaAdulto: versión de la misma tarjeta para el «Dado para adultos»
     (BORRADOR para revisar). Si falta, esa tarjeta no sale para adultos.
   - Si la edición usa otras dimensiones, agregá "dimensiones": [...].
   ===================================================================== */
window.CONVIVE_EDICIONES = window.CONVIVE_EDICIONES || {};
window.CONVIVE_EDICIONES["fin-de-ano"] = {
  "id": "fin-de-ano",
  "nombre": "Versión fin de año",
  "lema": "Lo que las notas no cuentan",
  "textos": {
    "bienvenida": "Cada fin de año recibimos un boletín que nos cuenta cuánto aprendieron nuestros hijos. Pero ¿qué sabemos de cómo vivieron sus vínculos? CONVIVE te invita a descubrirlo en su propio idioma: jugando.",
    "bienvenida2": "Imprimí el tablero, elegí una ficha y tirá el dado digital. No hace falta responder todo. Lo importante es compartir, escuchar y conocer un poco más de su año escolar.",
    "cierre": "Hoy conocimos un poco más de aquello que las notas no cuentan. Si algo importante quedó pendiente, pueden seguir conversando otro día."
  },
  "desafios": [
    {
      "id": "C-01",
      "texto": "Ronda de buenas noticias: cada uno cuenta algo lindo que le pasó en la escuela este año."
    },
    {
      "id": "C-02",
      "texto": "Cada uno dice algo que le sale bien a la persona que tiene a su derecha."
    },
    {
      "id": "C-03",
      "texto": "Cada uno cuenta quién fue muy bueno con él o con ella este año en la escuela."
    },
    {
      "id": "C-04",
      "texto": "Inventen juntos una regla para que nadie quede afuera en el recreo."
    },
    {
      "id": "C-05",
      "texto": "Elijan entre todos una palabra para despedir este año escolar."
    },
    {
      "id": "C-06",
      "texto": "Choque de manos o abrazo de equipo entre todos los jugadores."
    }
  ],
  "tarjetas": [
    {
      "id": "V07-PER-01",
      "dimension": "pertenencia",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Mi lugar en el grupo",
      "consigna": "¿Cómo te sentiste en tu grupo este año: bien adentro, un poco afuera o fue cambiando?",
      "consignaAdulto": "Cuando ibas a la escuela, ¿cómo te sentías en tu grupo: bien adentro, un poco afuera o fue cambiando?",
      "explora": "Integración percibida"
    },
    {
      "id": "V07-PER-02",
      "dimension": "pertenencia",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "¿Con quién juego?",
      "consigna": "Cuando llega el recreo, ¿cómo hacés para encontrar con quién jugar o estar?",
      "consignaAdulto": "¿Cómo eran tus recreos de chico? ¿Con quién estabas y a qué jugaban?",
      "explora": "Acceso al grupo y autonomía"
    },
    {
      "id": "V07-PER-03",
      "dimension": "pertenencia",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Un momento incómodo",
      "consigna": "¿Hubo algún momento en el que te sentiste incómodo con tu grupo? Si lo hubo, ¿qué hiciste?",
      "consignaAdulto": "Contá algún momento de tu escuela en que te sentiste incómodo con tu grupo. ¿Qué hiciste?",
      "explora": "Malestar y respuesta ante la incomodidad"
    },
    {
      "id": "V07-PER-04",
      "dimension": "pertenencia",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Ser yo",
      "consigna": "¿Cómo creés que te describirían tus compañeros? ¿Y cómo sos vos cuando estás con ellos?",
      "consignaAdulto": "En la escuela, ¿sentías que podías ser como eras con tus compañeros? Contá cómo era.",
      "explora": "Autenticidad y aceptación"
    },
    {
      "id": "V07-PER-05",
      "dimension": "pertenencia",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Un lugar en el juego",
      "consigna": "Cuando querés sumarte a un juego o a una conversación, ¿qué suele pasar?",
      "consignaAdulto": "De chico, cuando querías sumarte a un juego o a una charla, ¿qué solía pasar?",
      "explora": "Acceso e inclusión"
    },
    {
      "id": "V07-PER-06",
      "dimension": "pertenencia",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Un día acompañado",
      "consigna": "¿En qué momentos de la escuela te sentís más acompañado y en cuáles menos?",
      "consignaAdulto": "¿En qué momentos de la escuela te sentías más acompañado y en cuáles menos?",
      "explora": "Variaciones situacionales de pertenencia"
    },
    {
      "id": "V07-PER-07",
      "dimension": "pertenencia",
      "tipo": "completar",
      "prioridad": "complementaria",
      "titulo": "Completá la frase",
      "consigna": "Me siento parte de mi grupo cuando…",
      "consignaAdulto": "En la escuela me sentía parte de mi grupo cuando…",
      "explora": "Condiciones de pertenencia"
    },
    {
      "id": "V07-PER-08",
      "dimension": "pertenencia",
      "tipo": "contar",
      "prioridad": "complementaria",
      "titulo": "Mapa del recreo",
      "consigna": "¿En qué lugar del recreo pasás más tiempo? ¿Con quién estás y qué hacen ahí?",
      "consignaAdulto": "¿En qué lugar del patio de tu escuela pasabas más tiempo? ¿Con quién estabas y qué hacían?",
      "explora": "Espacios y vínculos cotidianos"
    },
    {
      "id": "V07-AMI-01",
      "dimension": "amistades",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Mis amigos",
      "consigna": "¿Con quiénes disfrutaste más estar este año? ¿Qué les gustaba hacer juntos?",
      "consignaAdulto": "¿Quiénes eran tus mejores amigos en la escuela? ¿Qué les gustaba hacer juntos?",
      "explora": "Vínculos significativos"
    },
    {
      "id": "V07-AMI-02",
      "dimension": "amistades",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Una nueva amistad",
      "consigna": "¿De quién te gustaría hacerte más amigo el año que viene? ¿Por qué?",
      "consignaAdulto": "¿Hubo alguien de la escuela de quien te hiciste amigo cuando menos lo esperabas? Contá cómo fue.",
      "explora": "Deseo de ampliar vínculos"
    },
    {
      "id": "V07-AMI-03",
      "dimension": "amistades",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Confianza",
      "consigna": "Cuando algo te preocupa, ¿con quién de tus compañeros lo podés hablar? Contá cómo es esa persona o qué hacés si no encontrás a nadie.",
      "consignaAdulto": "De chico, ¿había algún compañero con quien podías hablar cuando algo te preocupaba? Contá cómo era.",
      "explora": "Confianza y apoyo entre pares"
    },
    {
      "id": "V07-AMI-04",
      "dimension": "amistades",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Amigos que cambian",
      "consigna": "¿Hubo alguna amistad que cambió mucho este año? Si querés, contá qué pasó.",
      "consignaAdulto": "¿Hubo alguna amistad de la escuela que cambió mucho? Si querés, contá qué pasó.",
      "explora": "Estabilidad y cambios vinculares"
    },
    {
      "id": "V07-AMI-05",
      "dimension": "amistades",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Elegir juntos",
      "consigna": "Cuando estás con tus amigos, ¿cómo deciden a qué jugar o qué hacer?",
      "consignaAdulto": "Con tus amigos de la escuela, ¿cómo decidían a qué jugar o qué hacer?",
      "explora": "Reciprocidad y participación"
    },
    {
      "id": "V07-AMI-06",
      "dimension": "amistades",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Amistad con condiciones",
      "consigna": "¿Qué pasa en tu grupo cuando alguien no quiere hacer lo que hacen los demás? Contá alguna vez que te haya pasado a vos.",
      "consignaAdulto": "¿Alguna vez sentiste que tenías que hacer algo que no querías para seguir siendo amigo de alguien? Contá cómo lo viviste.",
      "explora": "Condicionamiento y autonomía"
    },
    {
      "id": "V07-AMI-07",
      "dimension": "amistades",
      "tipo": "completar",
      "prioridad": "complementaria",
      "titulo": "Completá la frase",
      "consigna": "Sé que puedo contar con un amigo cuando…",
      "consignaAdulto": "En la escuela, sabía que podía contar con un amigo cuando…",
      "explora": "Expectativas de cuidado"
    },
    {
      "id": "V07-AMI-08",
      "dimension": "amistades",
      "tipo": "imaginar",
      "prioridad": "complementaria",
      "titulo": "Mi equipo ideal",
      "consigna": "Imaginá un recreo con amigos en el que todos la pasan bien. ¿Cómo sería?",
      "consignaAdulto": "Si pudieras volver a un recreo de tu infancia con tus amigos, ¿a cuál volverías? ¿Cómo era?",
      "explora": "Preferencias y necesidades vinculares"
    },
    {
      "id": "V07-MAL-01",
      "dimension": "malestar",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Bromas que no divierten",
      "consigna": "¿Hubo alguna broma o comentario sobre vos que no te dio gracia? Si pasó, ¿qué hicieron después los demás?",
      "consignaAdulto": "¿Te tocó alguna vez en la escuela una broma o un comentario que no te dio gracia? ¿Qué hicieron los demás?",
      "explora": "Maltrato verbal y respuesta de pares"
    },
    {
      "id": "V07-MAL-02",
      "dimension": "malestar",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Quedar afuera",
      "consigna": "¿Qué pasa en tu grado cuando alguien quiere sumarse a un juego o a un grupo? ¿Cómo te fue a vos cuando quisiste sumarte?",
      "consignaAdulto": "Contá una vez, de chico, en que quisiste estar con otros y no te dejaron participar. ¿Qué te ayudó?",
      "explora": "Exclusión en situaciones concretas"
    },
    {
      "id": "V07-MAL-03",
      "dimension": "malestar",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "El trato que recibo",
      "consigna": "En tu grado, ¿cómo se tratan cuando están enojados? ¿Qué pasa cuando alguien empuja o lastima a otro?",
      "consignaAdulto": "¿Cómo se manejaban en tu escuela las peleas o los empujones? ¿Qué hacían los adultos?",
      "explora": "Maltrato físico"
    },
    {
      "id": "V07-MAL-04",
      "dimension": "malestar",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "La amistad cambia",
      "consigna": "Contá qué pasa en tu grupo cuando alguien se enoja y deja de hablarle a otro, y cómo lo viviste vos.",
      "consignaAdulto": "¿Alguien dejó de hablarte o de juntarse con vos alguna vez en la escuela? ¿Cómo te sentiste y qué hiciste?",
      "explora": "Retiro del vínculo o trato del silencio"
    },
    {
      "id": "V07-MAL-05",
      "dimension": "malestar",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "También en el celular",
      "consigna": "¿Cómo son los chats o los juegos en línea con tus compañeros? ¿Qué cosas te gustan y qué cosas te hacen sentir mal ahí?",
      "consignaAdulto": "¿Alguna vez un mensaje o un chat te hizo sentir mal? ¿Qué hiciste?",
      "explora": "Maltrato digital; no aplica si no usa"
    },
    {
      "id": "V07-MAL-06",
      "dimension": "malestar",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Cuando no para",
      "consigna": "¿Qué cosas de tus compañeros te molestan? ¿Qué hacés cuando algo sigue pasando aunque pediste que pare?",
      "consignaAdulto": "¿Hubo algo en tu escuela que te molestaba y siguió pasando aunque querías que parara? ¿Cómo terminó?",
      "explora": "Repetición y dificultad para detener el daño"
    },
    {
      "id": "V07-MAL-07",
      "dimension": "malestar",
      "tipo": "completar",
      "prioridad": "complementaria",
      "titulo": "Completá la frase",
      "consigna": "Algo que me gustaría que mis compañeros dejaran de hacer es…",
      "consignaAdulto": "Algo que me hubiera gustado que mis compañeros dejaran de hacer es…",
      "explora": "Límites y malestar"
    },
    {
      "id": "V07-MAL-08",
      "dimension": "malestar",
      "tipo": "imaginar",
      "prioridad": "complementaria",
      "titulo": "La máquina del tiempo",
      "consigna": "Si pudieras cambiar una situación difícil con tus compañeros de este año, ¿qué cambiarías? Podés pasar.",
      "consignaAdulto": "Si pudieras volver a una situación difícil de tu escuela, ¿qué cambiarías?",
      "explora": "Experiencias que quisiera reparar"
    },
    {
      "id": "V07-PRO-01",
      "dimension": "proteccion",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Equipo de rescate",
      "consigna": "Si tuviste un problema con compañeros este año, ¿a quién le pediste ayuda, si se la pediste a alguien?",
      "consignaAdulto": "De chico, cuando tenías un problema con compañeros, ¿a quién le pedías ayuda? ¿Te sirvió?",
      "explora": "Búsqueda efectiva de apoyo"
    },
    {
      "id": "V07-PRO-02",
      "dimension": "proteccion",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Un adulto de confianza",
      "consigna": "¿A qué adulto de la escuela le contarías algo que te preocupa?",
      "consignaAdulto": "¿Hubo un maestro o una maestra en quien confiabas? ¿Qué hacía para que te sintieras así?",
      "explora": "Adulto protector percibido"
    },
    {
      "id": "V07-PRO-03",
      "dimension": "proteccion",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Cuando pedí ayuda",
      "consigna": "Si alguna vez pediste ayuda en la escuela por un problema con compañeros, ¿qué pasó después?",
      "consignaAdulto": "Contá una vez en que pediste ayuda en la escuela. ¿Qué pasó después?",
      "explora": "Respuesta adulta y eficacia percibida"
    },
    {
      "id": "V07-PRO-04",
      "dimension": "proteccion",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Lo difícil de contar",
      "consigna": "¿Qué cosas hacen difícil contarle a un adulto que alguien te está tratando mal?",
      "consignaAdulto": "De chico, ¿qué te hacía difícil contarle a un adulto que algo te pasaba?",
      "explora": "Barreras para pedir ayuda"
    },
    {
      "id": "V07-PRO-05",
      "dimension": "proteccion",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Un compañero que ayuda",
      "consigna": "¿Quién te ayudó este año cuando estabas pasando un mal momento? ¿Qué hizo?",
      "consignaAdulto": "¿Algún compañero te ayudó cuando estabas pasando un mal momento? Contá qué hizo.",
      "explora": "Protección entre pares"
    },
    {
      "id": "V07-PRO-06",
      "dimension": "proteccion",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Mi familia",
      "consigna": "¿Qué te gustaría que hiciéramos en casa si tuvieras un problema con compañeros?",
      "consignaAdulto": "¿Qué te hubiera gustado que hicieran en tu casa cuando tenías un problema en la escuela?",
      "explora": "Preferencias de acompañamiento familiar"
    },
    {
      "id": "V07-PRO-07",
      "dimension": "proteccion",
      "tipo": "completar",
      "prioridad": "complementaria",
      "titulo": "Completá la frase",
      "consigna": "Me resulta más fácil pedir ayuda cuando…",
      "consignaAdulto": "De chico, me resultaba más fácil pedir ayuda cuando…",
      "explora": "Condiciones de seguridad para revelar"
    },
    {
      "id": "V07-PRO-08",
      "dimension": "proteccion",
      "tipo": "elegir",
      "prioridad": "complementaria",
      "titulo": "Mi red de ayuda",
      "consigna": "Nombrá a las personas a las que podrías pedir ayuda si algo te preocupa en la escuela.",
      "consignaAdulto": "Nombrá a las personas a las que hoy le pedís ayuda cuando algo te preocupa.",
      "explora": "Red de apoyo disponible"
    },
    {
      "id": "V07-SOC-01",
      "dimension": "prosocialidad",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Un buen gesto",
      "consigna": "Contá algo que hiciste este año para que un compañero se sintiera mejor.",
      "consignaAdulto": "Contá algo que hiciste en la escuela para que un compañero se sintiera mejor.",
      "explora": "Conductas de cuidado propias"
    },
    {
      "id": "V07-SOC-02",
      "dimension": "prosocialidad",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Lo que vi",
      "consigna": "¿Viste alguna vez que se burlaran de un compañero o lo dejaran afuera? Si pasó, ¿qué hiciste?",
      "consignaAdulto": "¿Viste alguna vez en la escuela que se burlaran de un compañero o lo dejaran afuera? ¿Qué hiciste?",
      "explora": "Rol del espectador y conducta real"
    },
    {
      "id": "V07-SOC-03",
      "dimension": "prosocialidad",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "El miedo a meterse",
      "consigna": "Si alguien está siendo molestado en tu grupo, ¿qué hace que sea fácil o difícil ayudarlo?",
      "consignaAdulto": "De chico, ¿qué te hacía fácil o difícil ayudar a alguien que estaba siendo molestado?",
      "explora": "Barreras grupales y miedo a intervenir"
    },
    {
      "id": "V07-SOC-04",
      "dimension": "prosocialidad",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Cuando todos se ríen",
      "consigna": "¿Qué pasa en tu grado cuando alguien hace una broma que no le causa gracia a todos? ¿Qué hacés vos?",
      "consignaAdulto": "¿Alguna vez te reíste de una broma porque los demás se reían, aunque no te parecía graciosa? Contá qué pasó.",
      "explora": "Presión de pares y refuerzo del maltrato"
    },
    {
      "id": "V07-SOC-05",
      "dimension": "prosocialidad",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Cómo nos tratamos",
      "consigna": "¿Cómo te das cuenta cuando algo que hiciste o dijiste hizo sentir mal a un compañero? Contá alguna vez que te haya pasado.",
      "consignaAdulto": "Contá algo que le hiciste o le dijiste a un compañero de la escuela y que hoy harías distinto. ¿Qué cambiarías?",
      "explora": "Reconocimiento del impacto propio"
    },
    {
      "id": "V07-SOC-06",
      "dimension": "prosocialidad",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Invitar a alguien",
      "consigna": "¿Qué suelen hacer en tu grupo cuando alguien se queda solo o no encuentra con quién jugar?",
      "consignaAdulto": "En tu grupo de la escuela, ¿qué hacían cuando alguien se quedaba solo?",
      "explora": "Normas de inclusión y cuidado colectivo"
    },
    {
      "id": "V07-SOC-07",
      "dimension": "prosocialidad",
      "tipo": "completar",
      "prioridad": "complementaria",
      "titulo": "Completá la frase",
      "consigna": "Una forma de ayudar a alguien que está solo es…",
      "consignaAdulto": "Una forma de ayudar a alguien que está solo es…",
      "explora": "Repertorio de ayuda"
    },
    {
      "id": "V07-SOC-08",
      "dimension": "prosocialidad",
      "tipo": "imaginar",
      "prioridad": "complementaria",
      "titulo": "Un lugar más",
      "consigna": "Imaginá que un compañero quiere sumarse a un juego y nadie le hace lugar. Mostrá o contá qué podrías hacer.",
      "consignaAdulto": "Imaginá que ves a un chico al que nadie suma a un juego. ¿Qué harías hoy?",
      "explora": "Alternativas de intervención"
    },
    {
      "id": "V07-CON-01",
      "dimension": "conflictos",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Un desacuerdo",
      "consigna": "¿Recordás alguna discusión que tuviste con un compañero este año? ¿Cómo terminó?",
      "consignaAdulto": "Contá una pelea con un amigo de la escuela. ¿Cómo la arreglaron?",
      "explora": "Resolución de desacuerdos reales"
    },
    {
      "id": "V07-CON-02",
      "dimension": "conflictos",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Poder decir que no",
      "consigna": "Cuando un compañero quiere que hagas algo que vos no querés, ¿qué suele pasar si le decís que no?",
      "consignaAdulto": "De chico, ¿qué pasaba cuando le decías que no a un amigo?",
      "explora": "Respeto por los límites"
    },
    {
      "id": "V07-CON-03",
      "dimension": "conflictos",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Después de una pelea",
      "consigna": "Cuando hay una pelea entre amigos, ¿cómo suelen arreglarse en tu grupo?",
      "consignaAdulto": "En tu grupo de la escuela, ¿cómo se arreglaban después de una pelea?",
      "explora": "Reparación y dinámicas grupales"
    },
    {
      "id": "V07-CON-04",
      "dimension": "conflictos",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "No estamos de acuerdo",
      "consigna": "¿Qué suele pasar en tu grupo cuando alguien piensa distinto de los demás?",
      "consignaAdulto": "¿Qué pasaba en tu grupo de la escuela cuando alguien pensaba distinto de los demás?",
      "explora": "Tolerancia al desacuerdo"
    },
    {
      "id": "V07-CON-05",
      "dimension": "conflictos",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Un problema pendiente",
      "consigna": "¿Qué cosas quedaron sin resolver con tus compañeros este año? ¿Cómo te gustaría que se resuelvan?",
      "consignaAdulto": "¿Qué problema con un compañero de la escuela te quedó sin resolver? ¿Cómo te hubiera gustado que terminara?",
      "explora": "Conflictos persistentes"
    },
    {
      "id": "V07-CON-06",
      "dimension": "conflictos",
      "tipo": "contar",
      "prioridad": "central",
      "titulo": "Aprender de lo que pasó",
      "consigna": "¿Hubo algún problema con un compañero que hoy resolverías de otra manera? ¿Cómo?",
      "consignaAdulto": "¿Hubo algún problema en la escuela que hoy resolverías de otra manera? ¿Cómo?",
      "explora": "Aprendizaje y alternativas de resolución"
    },
    {
      "id": "V07-CON-07",
      "dimension": "conflictos",
      "tipo": "imaginar",
      "prioridad": "complementaria",
      "titulo": "La varita mágica",
      "consigna": "Si pudieras cambiar algo de cómo se tratan en tu grado, ¿qué cambiarías?",
      "consignaAdulto": "Si pudieras cambiar algo de cómo se trataban en tu escuela, ¿qué cambiarías?",
      "explora": "Necesidades de mejora colectiva"
    },
    {
      "id": "V07-CON-08",
      "dimension": "conflictos",
      "tipo": "completar",
      "prioridad": "complementaria",
      "titulo": "Completá la frase",
      "consigna": "Cuando alguien hace algo que me molesta, me gustaría poder…",
      "consignaAdulto": "Cuando alguien hace algo que me molesta, me gustaría poder…",
      "explora": "Asertividad y recursos personales"
    },
    {
      "id": "V08-PER-09",
      "dimension": "pertenencia",
      "tipo": "elegir",
      "prioridad": "complementaria",
      "titulo": "Una palabra para mi grado",
      "consigna": "Elegí una palabra para tu grado este año: unido, divertido, peleador, tranquilo o cambiante. ¿Por qué esa?",
      "consignaAdulto": "Elegí una palabra para tu grado de la escuela: unido, divertido, peleador, tranquilo o cambiante. ¿Por qué esa?",
      "explora": "Percepción del clima del grupo"
    },
    {
      "id": "V08-AMI-09",
      "dimension": "amistades",
      "tipo": "elegir",
      "prioridad": "complementaria",
      "titulo": "Mi superpoder de amigo",
      "consigna": "Elegí tu superpoder como amigo: escuchar, hacer reír, defender, compartir o ayudar. ¿Cuándo lo usaste este año?",
      "consignaAdulto": "Elegí cuál era tu superpoder como amigo en la escuela: escuchar, hacer reír, defender, compartir o ayudar.",
      "explora": "Recursos personales en la amistad"
    },
    {
      "id": "V08-MAL-09",
      "dimension": "malestar",
      "tipo": "elegir",
      "prioridad": "complementaria",
      "titulo": "El recreo en colores",
      "consigna": "Elegí un color para tus recreos de este año. ¿Por qué ese color?",
      "consignaAdulto": "Elegí un color para los recreos de tu infancia. ¿Por qué ese color?",
      "explora": "Clima emocional del recreo"
    },
    {
      "id": "V08-CON-09",
      "dimension": "conflictos",
      "tipo": "elegir",
      "prioridad": "complementaria",
      "titulo": "Semáforo de las peleas",
      "consigna": "Cuando hubo peleas en tu grado, ¿qué pasó más: pararon, hablaron o pidieron ayuda?",
      "consignaAdulto": "En tu escuela, cuando había peleas, ¿qué pasaba más: paraban, hablaban o pedían ayuda?",
      "explora": "Estrategias del grupo ante el conflicto"
    }
  ]
};
