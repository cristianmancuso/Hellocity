// =============== Lecciones de la Language School (inglés de Estados Unidos) ===============
// Cada lección: páginas con explicación (en español) + ejemplos (inglés con audio y traducción) + un quiz.
// En el quiz la primera opción es la correcta (se mezclan al mostrarse).
// Al aprobarla se gana una medalla y se abre un barrio nuevo de la ciudad.

const JUNIOR_LESSONS = {
  l1: [
    "Imaginá que llegás a clase. Podés decir <b>Hi!</b> para saludar. A la mañana también podés decir <b>Good morning!</b>.",
    "Llegás a la noche: <b>Good evening!</b> o <b>Hi!</b>. Si te vas a dormir, decí <b>Good night!</b>.",
    "Para decir tu nombre, empezá con <b>I'm…</b>. Si querés preguntar el nombre de alguien, decí <b>What's your name?</b>",
    "Si te preguntan <b>How are you?</b>, podés decir <b>Good, thanks!</b>. Cuando te vas, decí <b>Bye!</b>.",
  ],
  l2: [
    "Con <b>I am</b> podés decir quién sos o cómo te sentís. <b>I am happy</b> quiere decir «Estoy feliz».",
    "Elegí la pareja: <b>I am</b>, <b>he / she / it is</b>, <b>you / we / they are</b>.",
    "<b>I'm</b> es una forma corta de decir <b>I am</b>. Escuchá cómo suenan las demás.",
    "Si querés decir «no», agregá <b>not</b>. Por ejemplo: <b>I'm not tired</b> es «No estoy cansado».",
    "Probá cambiar el orden: <b>You are a student</b> pasa a <b>Are you a student?</b>",
  ],
  l3: [
    "Imaginá que pedís algo en una tienda. Empezá con <b>Can I get…?</b> y terminá con <b>please</b>.",
    "Una banana es <b>a banana</b> y una manzana es <b>an apple</b>. Para pedir un poco de leche, decí <b>some milk</b>.",
    "Mirá la etiqueta. Si querés saber cuánto cuesta, preguntá <b>How much is it?</b>",
    "Si en la caja te dicen <b>Have a nice day!</b>, podés responder <b>You too!</b>, que significa «¡Igualmente!».",
  ],
  l4: [
    "¿Ves un perro? Decí <b>There is a dog</b>. Si ves dos o más, usá <b>There are</b>.",
    "Contá del 1 al 10 en inglés. Tocá 🔊 y repetí cada grupo.",
    "Un auto es <b>one car</b>. Dos autos son <b>two cars</b>. Escuchá qué sonido se agrega al final.",
    "Para preguntar si hay algo, empezá con <b>Is there…?</b> para una cosa o <b>Are there…?</b> para varias.",
  ],
  l5: [
    "Imaginá que guiás a un amigo. <b>Left</b> es izquierda, <b>right</b> es derecha y <b>straight</b> es derecho.",
    "Ubicá un lugar: <b>next to</b> es «al lado», <b>behind</b> es «detrás» e <b>in front of</b> es «delante».",
    "Si te perdés, empezá con <b>Excuse me</b> y preguntá <b>Where is…?</b>, o sea «¿Dónde está…?».",
  ],
  l6: [
    "Hoy jugás. Ayer jugaste. En inglés, <b>play</b> se convierte en <b>played</b> cuando contás lo que hiciste ayer.",
    "Algunas palabras cambian más. Para decir «fui», usá <b>went</b>. Para decir «comí», usá <b>ate</b>.",
    "Para preguntar por algo que pasó, empezá con <b>Did you…?</b>. Para decir que no lo hiciste, usá <b>didn't</b>.",
  ],
  l7: [
    "¿Tenés un plan para mañana? Podés contarlo empezando con <b>I'm going to…</b>.",
    "Si decidís ayudar en ese momento, podés decir <b>I'll help</b>, que quiere decir «Voy a ayudar».",
    "¿Cuándo vas a hacerlo? <b>Tomorrow</b> es «mañana» y <b>later</b> es «más tarde».",
  ],
  l8: [
    "Imaginá tres perros. Uno es <b>big</b>, otro es <b>bigger</b> y el más grande de todos es <b>the biggest</b>.",
    "Con una palabra larga como <b>expensive</b>, poné <b>more</b> adelante para decir «más caro».",
    "Para «bueno», «mejor» y «el mejor» usá <b>good</b>, <b>better</b> y <b>the best</b>.",
  ],
  l9: [
    "A veces dos palabras juntas dicen algo distinto. <b>Wake up</b> quiere decir «despertarse».",
    "Pensá en el colectivo. <b>Get on</b> es subir y <b>get off</b> es bajar.",
    "Si perdiste algo, <b>look for</b> significa buscarlo. En una tienda, <b>try on</b> significa probarte ropa.",
  ],
  l10: [
    "Imaginá que viajás en avión. <b>Passport</b> es el pasaporte y <b>gate</b> es la puerta por donde subís.",
    "Cuando llegás al hotel, <b>check in</b> es registrarte. <b>Room key</b> es la llave de la habitación.",
    "Si necesitás ayuda, podés preguntar <b>Could you help me?</b>",
  ],
};

const LESSONS = [
  {
    id: "l1", title: "Saludos y presentarse", medal: "👋", medalName: "Medalla del Saludo", opens: null,
    pages: [
      { title: "Saludar", text: "En Estados Unidos lo más común es <b>Hi!</b> o <b>Hey!</b> (informal). <b>Hello</b> sirve siempre y es un poco más formal. Muy típico: <b>How's it going?</b> (¿cómo va?).",
        ex: [["Hi!", "¡Hola!"], ["Hey, how's it going?", "¡Ey! ¿Cómo va?"], ["Good morning!", "¡Buen día!"], ["Good afternoon!", "¡Buenas tardes!"], ["Good evening!", "¡Buenas noches! (al llegar)"]] },
      { title: "¡Cuidado con Good night!", text: "<b>Good night</b> NO es para saludar: solo se usa para <b>despedirse</b> a la noche. Para saludar de noche se dice <b>Good evening</b> o simplemente <b>Hi</b>.",
        ex: [["Good night! See you tomorrow.", "¡Buenas noches! Nos vemos mañana. (despedida)"], ["Good evening, sir!", "¡Buenas noches, señor! (saludo)"]] },
      { title: "Presentarse", text: "Para decir tu nombre: <b>I'm…</b> (lo más natural) o <b>My name is…</b>. Para preguntar: <b>What's your name?</b> Y al conocer a alguien: <b>Nice to meet you!</b>",
        ex: [["I'm Alex.", "Soy Alex."], ["My name is Alex.", "Me llamo Alex."], ["What's your name?", "¿Cómo te llamás?"], ["Nice to meet you!", "¡Encantado de conocerte!"], ["Nice to meet you, too!", "¡Encantado también!"]] },
      { title: "¿Cómo estás? y despedirse", text: "<b>How are you?</b> casi siempre se responde <b>Good, thanks! And you?</b> o <b>I'm fine, thank you.</b> Para despedirse lo más usado es <b>Bye!</b> y <b>See you later!</b>",
        ex: [["How are you?", "¿Cómo estás?"], ["Good, thanks! And you?", "¡Bien, gracias! ¿Y vos?"], ["Bye!", "¡Chau!"], ["See you later!", "¡Nos vemos!"], ["Have a nice day!", "¡Que tengas un lindo día!"]] },
    ],
    quiz: [
      { q: "Son las 9 de la mañana. ¿Cómo saludás?", options: ["Good morning!", "Good night!", "Bye!"], why: "A la mañana: Good morning." },
      { q: "Alguien te dice: “What's your name?”", options: ["I'm Alex.", "Good, thanks!", "See you later!"], why: "Te preguntan el nombre: I'm… / My name is…" },
      { q: "¿Cómo se dice “Encantado de conocerte”?", options: ["Nice to meet you!", "How are you?", "Good evening!"], why: "Nice to meet you = encantado de conocerte." },
      { q: "Te preguntan: “How's it going?”", options: ["Good, thanks!", "My name is Lisa.", "Good night!"], why: "How's it going? = ¿cómo va? → Good, thanks!" },
      { q: "Son las 11 de la noche y te vas a dormir. ¿Qué decís?", options: ["Good night!", "Good morning!", "Good afternoon!"], why: "Good night es solo para despedirse." },
    ],
  },
  {
    id: "l2", title: "El verbo TO BE (ser / estar)", medal: "⭐", medalName: "Medalla del Verbo To Be", opens: "west",
    pages: [
      { title: "¿Qué es TO BE?", text: "<b>To be</b> es el verbo más importante del inglés. Significa <b>ser</b> y también <b>estar</b>: el inglés no los diferencia.",
        ex: [["I am a student.", "Soy estudiante. (ser)"], ["I am happy.", "Estoy feliz. (estar)"], ["The coffee is hot.", "El café está caliente."]] },
      { title: "Sus tres formas: am, is, are", text: "Cambia según la persona:<br>• <b>I</b> → <b>am</b><br>• <b>he / she / it</b> → <b>is</b> (<i>it</i> es para cosas y animales)<br>• <b>you / we / they</b> → <b>are</b>",
        ex: [["I am Alex.", "Yo soy Alex."], ["You are my friend.", "Vos sos mi amigo."], ["He is a teacher.", "Él es profesor."], ["She is tired.", "Ella está cansada."], ["It is a dog.", "Es un perro."], ["We are students.", "Nosotros somos estudiantes."], ["They are at the store.", "Ellos están en la tienda."]] },
      { title: "La forma corta (¡así se habla!)", text: "En Estados Unidos casi siempre se usa la forma corta: <b>I'm, you're, he's, she's, it's, we're, they're</b>. Significa exactamente lo mismo.",
        ex: [["I'm hungry.", "Tengo hambre."], ["She's my sister.", "Ella es mi hermana."], ["They're really nice.", "Son muy buena onda."]] },
      { title: "Negativo: agregá NOT", text: "Para negar, poné <b>not</b> después del verbo. Formas cortas: <b>isn't</b> (is not) y <b>aren't</b> (are not). Ojo: <b>I am not</b> se acorta <b>I'm not</b>.",
        ex: [["I'm not tired.", "No estoy cansado."], ["He isn't here.", "Él no está acá."], ["We aren't late.", "No llegamos tarde."]] },
      { title: "Preguntas: dalo vuelta", text: "Para preguntar, el verbo va <b>adelante</b>: <i>You are</i> → <b>Are you…?</b> Se responde corto: <b>Yes, I am. / No, I'm not.</b>",
        ex: [["Are you a student?", "¿Sos estudiante?"], ["Yes, I am.", "Sí, lo soy."], ["Is she your friend?", "¿Ella es tu amiga?"], ["No, she isn't.", "No, no lo es."]] },
    ],
    quiz: [
      { q: "Completá: “She ___ a teacher.”", options: ["is", "am", "are"], why: "Con she va is." },
      { q: "Completá: “I ___ happy.”", options: ["am", "is", "are"], why: "Con I siempre va am." },
      { q: "Completá: “They ___ my friends.”", options: ["are", "is", "am"], why: "Con they va are." },
      { q: "¿Cómo se dice “Nosotros estamos cansados”?", options: ["We're tired.", "We is tired.", "Us are tired."], why: "We + are → We're." },
      { q: "Completá la pregunta: “___ you a student?”", options: ["Are", "Is", "Am"], why: "Con you va are, y en preguntas va adelante." },
      { q: "¿Cuál es el negativo de “He is here”?", options: ["He isn't here.", "He not is here.", "He aren't here."], why: "is + not = isn't." },
      { q: "Te preguntan: “Are you hungry?” y sí tenés hambre.", options: ["Yes, I am.", "Yes, I is.", "Yes, you are."], why: "Respuesta corta: Yes, I am." },
    ],
  },
  {
    id: "l3", title: "Pedir y comprar", medal: "💵", medalName: "Medalla del Shopping", opens: "east",
    pages: [
      { title: "Pedir algo", text: "En Estados Unidos al pedir es muy común <b>Can I get…?</b> (¿me das…?). También <b>I'd like…</b> (me gustaría, educado). <b>I want…</b> suena muy directo. Y siempre: <b>please</b> y <b>thanks!</b>",
        ex: [["Can I get a coffee, please?", "¿Me das un café, por favor?"], ["I'd like a muffin, please.", "Me gustaría un muffin, por favor."], ["Thanks!", "¡Gracias!"]] },
      { title: "a, an, some", text: "<b>a</b> = un/una antes de sonido consonante (a banana). <b>an</b> = antes de vocal (an apple). <b>some</b> = algo de / unos (cosas que no se cuentan o plurales: some milk, some eggs).",
        ex: [["a banana", "una banana"], ["an apple", "una manzana"], ["some milk", "algo de leche"], ["some eggs", "unos huevos"]] },
      { title: "Plata: dollars y cents", text: "La moneda es el <b>dollar</b> ($). <b>$3.50</b> se dice <b>three fifty</b> o <b>three dollars and fifty cents</b>. Para preguntar el precio: <b>How much is it?</b> Al pagar: <b>Here you go.</b>",
        ex: [["How much is it?", "¿Cuánto cuesta?"], ["It's five dollars.", "Son cinco dólares."], ["That's three fifty.", "Son tres con cincuenta."], ["Here you go.", "Aquí tenés."]] },
      { title: "Frases de la caja", text: "En la caja te van a preguntar cosas como <b>Did you find everything?</b> (¿encontraste todo?) y <b>Paper or plastic?</b> (¿bolsa de papel o de plástico?). Al irte: <b>Have a nice day!</b>",
        ex: [["Did you find everything okay?", "¿Encontraste todo bien?"], ["Paper or plastic?", "¿Bolsa de papel o de plástico?"], ["Have a nice day!", "¡Que tengas un lindo día!"], ["You too!", "¡Vos también!"]] },
    ],
    quiz: [
      { q: "¿Cuál es la forma más natural de pedir un café en EE.UU.?", options: ["Can I get a coffee, please?", "Coffee! Now!", "I am a coffee."], why: "Can I get… please? es lo más usado." },
      { q: "Completá: “I'd like ___ apple.”", options: ["an", "a", "some"], why: "apple empieza con vocal: an apple." },
      { q: "¿Cómo preguntás el precio?", options: ["How much is it?", "How are you?", "What's your name?"], why: "How much is it? = ¿cuánto cuesta?" },
      { q: "Completá: “Can I get ___ milk?”", options: ["some", "a", "an"], why: "La leche no se cuenta: some milk." },
      { q: "La cajera te dice “Have a nice day!”. ¿Qué respondés?", options: ["Thanks, you too!", "Good night!", "I'm not."], why: "Thanks, you too! = ¡Gracias, vos también!" },
    ],
  },
  {
    id: "l4", title: "There is / There are y los números", medal: "🔢", medalName: "Medalla de los Números", opens: "south",
    pages: [
      { title: "Hay = there is / there are", text: "<b>There is</b> = hay (una cosa). <b>There are</b> = hay (varias). Forma corta: <b>there's</b>.",
        ex: [["There's a gas station on Main Street.", "Hay una estación de servicio en la calle Main."], ["There are four tires.", "Hay cuatro ruedas."], ["There's a dog in the park!", "¡Hay un perro en el parque!"]] },
      { title: "Los números del 1 al 10", text: "one, two, three, four, five, six, seven, eight, nine, ten.",
        ex: [["one, two, three", "uno, dos, tres"], ["four, five, six", "cuatro, cinco, seis"], ["seven, eight", "siete, ocho"], ["nine, ten", "nueve, diez"]] },
      { title: "Plurales", text: "Normalmente se agrega <b>-s</b>: one car → two cars. Si termina en x, s, ch se agrega <b>-es</b>: one box → two boxes.",
        ex: [["one car, two cars", "un auto, dos autos"], ["one tire, four tires", "una rueda, cuatro ruedas"], ["one box, three boxes", "una caja, tres cajas"]] },
      { title: "Preguntar", text: "<b>Is there…?</b> / <b>Are there…?</b> = ¿hay…? Respuestas: <b>Yes, there is. / No, there isn't. / Yes, there are. / No, there aren't.</b><br><b>How many … are there?</b> = ¿cuántos … hay?",
        ex: [["Is there a bathroom here?", "¿Hay un baño acá?"], ["No, there isn't.", "No, no hay."], ["How many cars are there?", "¿Cuántos autos hay?"], ["There are three cars.", "Hay tres autos."]] },
    ],
    quiz: [
      { q: "Completá: “There ___ two cars.”", options: ["are", "is", "am"], why: "Varias cosas: there are." },
      { q: "Completá: “There ___ a dog in the park.”", options: ["is", "are", "be"], why: "Una cosa: there is." },
      { q: "¿Qué número es “seven”?", options: ["7", "6", "9"], why: "seven = 7." },
      { q: "¿Cómo se dice “Hay cuatro ruedas”?", options: ["There are four tires.", "There is four tires.", "It are four tire."], why: "Varias: there are + four tires." },
      { q: "Te preguntan “Is there a bathroom here?” y no hay.", options: ["No, there isn't.", "No, there aren't.", "No, I'm not."], why: "Is there…? → No, there isn't." },
    ],
  },
  {
    id: "l5", title: "Direcciones en la ciudad", medal: "🧭", medalName: "Medalla del Explorador", opens: "north",
    pages: [
      { title: "Izquierda, derecha, derecho", text: "<b>left</b> = izquierda · <b>right</b> = derecha · <b>straight</b> = derecho. En EE.UU. las ciudades se miden en <b>blocks</b> (cuadras): <b>Go two blocks and turn left.</b>",
        ex: [["Turn left.", "Doblá a la izquierda."], ["Turn right.", "Doblá a la derecha."], ["Go straight for two blocks.", "Seguí derecho dos cuadras."]] },
      { title: "¿Dónde está?", text: "<b>next to</b> = al lado de · <b>behind</b> = detrás de · <b>in front of</b> = delante de · <b>across from</b> = enfrente de · <b>on the corner</b> = en la esquina.",
        ex: [["The bank is next to the school.", "El banco está al lado de la escuela."], ["The keys are behind the bench.", "Las llaves están detrás del banco (asiento)."], ["The bus stop is in front of City Hall.", "La parada está delante de la municipalidad."], ["The diner is on the corner.", "El diner está en la esquina."]] },
      { title: "Preguntar el camino", text: "Para pedir ayuda a un desconocido empezá con <b>Excuse me…</b> (disculpe). Después: <b>Where is…?</b> o <b>How do I get to…?</b>. Puntos cardinales: <b>north, south, east, west</b>.",
        ex: [["Excuse me, where is City Hall?", "Disculpe, ¿dónde está la municipalidad?"], ["It's in the north.", "Está en el norte."], ["How do I get to the supermarket?", "¿Cómo llego al supermercado?"], ["It's across from the coffee shop.", "Está enfrente de la cafetería."]] },
    ],
    quiz: [
      { q: "¿Qué significa “behind”?", options: ["detrás de", "delante de", "al lado de"], why: "behind = detrás de." },
      { q: "¿Cómo se dice “Doblá a la derecha”?", options: ["Turn right.", "Turn left.", "Go straight."], why: "right = derecha." },
      { q: "¿Cómo le preguntás a un desconocido dónde está el banco?", options: ["Excuse me, where is the bank?", "How much is the bank?", "Are you the bank?"], why: "Excuse me + Where is…?" },
      { q: "“The diner is on the corner.” significa…", options: ["El diner está en la esquina.", "El diner está detrás.", "El diner está cerrado."], why: "on the corner = en la esquina." },
      { q: "¿Qué es un “block”?", options: ["una cuadra", "un edificio", "una calle"], why: "block = cuadra." },
    ],
  },
];
const lessonDone = (s, id) => !!(s.lessons && s.lessons[id]);

// Ropa/personajes que se desbloquean al subir de nivel
const SKINS = [
  { id: "classic", name: "Clásico", level: 1, look: { hair: "#5d3a1a", shirt: "#41a6f6", pants: "#333c57" } },
  { id: "red", name: "Remera roja", level: 2, look: { hair: "#5d3a1a", shirt: "#b13e53", pants: "#333c57" } },
  { id: "cap", name: "Gorra de béisbol", level: 3, look: { hair: "#5d3a1a", shirt: "#f4f4f4", pants: "#3b5dc9", hat: "#b13e53" } },
  { id: "girl", name: "Pelo largo", level: 4, look: { hair: "#ffcd75", shirt: "#38b764", pants: "#333c57", long: true } },
  { id: "suit", name: "Traje", level: 5, look: { hair: "#1a1c2c", shirt: "#1a1c2c", pants: "#1a1c2c" } },
  { id: "star", name: "Estrella de rock", level: 6, look: { hair: "#a7f070", shirt: "#7a3e9d", pants: "#1a1c2c", long: true } },
];
