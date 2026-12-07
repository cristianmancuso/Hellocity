// Personajes de Wordville y sus conversaciones.
// Cada opción: en (inglés), es (significado), ok (si es una respuesta que tiene sentido).
// Las incorrectas tienen "reaction": lo que el personaje dice/hace (algo gracioso).
// next: siguiente nodo · do(s): efecto en el juego · show(s): mostrar solo si se cumple.

const NPCS = [
  {
    id: "mayor", name: "Alcalde Bob", emoji: "🧓", x: 12, y: 5, voice: { pitch: 0.8, rate: 0.85 },
    hasNew: (s) => !s.met || (allDone(s) && !s.won),
    start: (s) => (!s.met ? "hi" : allDone(s) ? "win" : "again"),
    nodes: {
      hi: {
        say: "Hello! Welcome to Wordville! What is your name?", es: "¡Hola! ¡Bienvenido a Wordville! ¿Cómo te llamás?",
        options: [
          { en: "My name is Alex.", es: "Me llamo Alex.", ok: true, next: "hi2" },
          { en: "I am a banana.", es: "Soy una banana.", reaction: "A banana?! 🍌 Ha ha! You look like a person to me!" },
          { en: "Goodbye!", es: "¡Chau!", reaction: "Goodbye? But you just arrived! 😅" },
        ],
      },
      hi2: {
        say: "Nice to meet you, Alex! People in town need help. Can you help them?", es: "¡Encantado, Alex! La gente del pueblo necesita ayuda. ¿Podés ayudarlos?",
        options: [
          { en: "Yes, of course!", es: "¡Sí, claro!", ok: true, next: "hi3" },
          { en: "I am sleeping.", es: "Estoy durmiendo.", reaction: "Sleeping? Your eyes are open! 😂" },
          { en: "My cat is purple.", es: "Mi gato es violeta.", reaction: "Purple cat? 🐈‍⬛💜 Very nice... but that is not the question!" },
        ],
      },
      hi3: {
        say: "Great! First, go to the bakery and buy some bread.", es: "¡Genial! Primero, andá a la panadería y comprá pan.",
        options: [{ en: "Okay, thank you!", es: "¡Bueno, gracias!", ok: true, do: (s) => (s.met = true) }],
      },
      again: {
        say: "Hello again, Alex! Look for people with a yellow star.", es: "¡Hola de nuevo, Alex! Buscá a la gente con una estrella amarilla.",
        options: [{ en: "Thank you!", es: "¡Gracias!", ok: true }],
      },
      win: {
        say: "You helped everyone! You are the star of Wordville!", es: "¡Ayudaste a todos! ¡Sos la estrella de Wordville!",
        options: [{ en: "Thank you so much!", es: "¡Muchas gracias!", ok: true, do: (s) => { s.won = true; celebrate(); } }],
      },
    },
  },
  {
    id: "baker", name: "Panadero Paul", emoji: "👨‍🍳", x: 5, y: 6, voice: { pitch: 1, rate: 0.85 },
    hasNew: (s) => s.met && !s.bread,
    start: (s) => (!s.met ? "closed" : s.bread ? "done" : "hi"),
    nodes: {
      closed: {
        say: "Good morning! Talk to the mayor first. He is near the town hall.", es: "¡Buen día! Hablá primero con el alcalde. Está cerca de la municipalidad.",
        options: [{ en: "Okay!", es: "¡Bueno!", ok: true }],
      },
      hi: {
        say: "Good morning! What do you want?", es: "¡Buen día! ¿Qué querés?",
        options: [
          { en: "I want bread, please.", es: "Quiero pan, por favor.", ok: true, next: "price" },
          { en: "I want a cat, please.", es: "Quiero un gato, por favor.", reaction: "A cat?! This is a bakery, not a pet shop! 🐱" },
          { en: "I want to sleep.", es: "Quiero dormir.", reaction: "Sleep? Here? On the bread? 😴🥖" },
        ],
      },
      price: {
        say: "Of course! That is two coins.", es: "¡Claro! Son dos monedas.",
        options: [
          { en: "Here you go.", es: "Aquí tenés.", ok: true, next: "bye", do: (s) => { s.coins -= 2; s.bread = true; s.inv.push("🍞"); } },
          { en: "I am two.", es: "Tengo dos (años).", reaction: "You are two years old?! You are very tall for a baby! 👶" },
          { en: "No, thank you.", es: "No, gracias.", reaction: "But... you asked for bread! 🤔" },
        ],
      },
      bye: {
        say: "Thank you! Have a nice day!", es: "¡Gracias! ¡Que tengas un lindo día!",
        options: [
          { en: "You too! Bye!", es: "¡Vos también! ¡Chau!", ok: true },
          { en: "I am a nice day.", es: "Yo soy un lindo día.", reaction: "Ha ha! You are a funny person! ☀️" },
        ],
      },
      done: {
        say: "Enjoy your bread! It is fresh!", es: "¡Disfrutá tu pan! ¡Está fresco!",
        options: [{ en: "Thank you!", es: "¡Gracias!", ok: true }],
      },
    },
  },
  {
    id: "kid", name: "Timmy", emoji: "👦", x: 14, y: 9, voice: { pitch: 1.6, rate: 1 },
    hasNew: (s) => s.met && !s.kidFed,
    start: (s) => (s.kidFed ? "happy" : "hungry"),
    nodes: {
      hungry: {
        say: "I am so hungry...", es: "Tengo mucha hambre...",
        options: [
          { en: "Here, take my bread.", es: "Tomá, te doy mi pan.", ok: true, next: "thanks", show: (s) => s.inv.includes("🍞"),
            do: (s) => { s.inv.splice(s.inv.indexOf("🍞"), 1); s.kidFed = true; s.coins += 3; } },
          { en: "Wait here, I will be back.", es: "Esperá acá, ya vuelvo.", ok: true, show: (s) => !s.inv.includes("🍞") },
          { en: "You are a potato.", es: "Sos una papa.", reaction: "WAAAH! 😭 I am not a potato!" },
          { en: "I am hungry too.", es: "Yo también tengo hambre.", reaction: "Then we are two hungry people! 😩 Maybe the bakery can help..." },
        ],
      },
      thanks: {
        say: "Yummy! Thank you! Here are three coins!", es: "¡Qué rico! ¡Gracias! ¡Tomá tres monedas!",
        options: [
          { en: "You're welcome!", es: "¡De nada!", ok: true },
          { en: "I want more coins.", es: "Quiero más monedas.", reaction: "More?! 😮 I only have three!" },
        ],
      },
      happy: {
        say: "I am happy now! Thank you, Alex!", es: "¡Ahora estoy feliz! ¡Gracias, Alex!",
        options: [{ en: "See you later!", es: "¡Nos vemos!", ok: true }],
      },
    },
  },
  {
    id: "grandma", name: "Abuela Rose", emoji: "👵", x: 6, y: 12, voice: { pitch: 1.3, rate: 0.8 },
    hasNew: (s) => s.met && !s.dogBack && (!s.askedDog || s.dogFollow),
    start: (s) => (s.dogBack ? "happy" : s.dogFollow ? "found" : s.askedDog ? "waiting" : "lost"),
    nodes: {
      lost: {
        say: "Oh no! I lost my dog! He is small and brown.", es: "¡Ay no! ¡Perdí a mi perro! Es chiquito y marrón.",
        options: [
          { en: "Don't worry, I will help you!", es: "No te preocupes, ¡te voy a ayudar!", ok: true, next: "lost2" },
          { en: "I like your hat.", es: "Me gusta tu sombrero.", reaction: "My hat? 👒 My DOG is lost! Focus, please!" },
          { en: "Dogs are blue.", es: "Los perros son azules.", reaction: "Blue? 🟦 No, no! My dog is BROWN!" },
        ],
      },
      lost2: {
        say: "Thank you! His name is Max. I think he is near the lake.", es: "¡Gracias! Se llama Max. Creo que está cerca del lago.",
        options: [{ en: "Okay, I will find him!", es: "¡Bueno, lo voy a encontrar!", ok: true, do: (s) => (s.askedDog = true) }],
      },
      waiting: {
        say: "Did you find Max? He is near the lake.", es: "¿Encontraste a Max? Está cerca del lago.",
        options: [{ en: "Not yet, sorry.", es: "Todavía no, perdón.", ok: true }],
      },
      found: {
        say: "MAX! You found him! Thank you so much!", es: "¡MAX! ¡Lo encontraste! ¡Muchísimas gracias!",
        options: [
          { en: "You're welcome!", es: "¡De nada!", ok: true, next: "reward", do: (s) => { s.dogFollow = false; s.dogBack = true; s.coins += 5; } },
          { en: "He is my dog now.", es: "Ahora es mi perro.", reaction: "WHAT?! 😠 No, no, no! Max is MY dog!" },
        ],
      },
      reward: {
        say: "Here are five coins for you. You are very kind.", es: "Tomá cinco monedas. Sos muy amable.",
        options: [{ en: "Thank you! Bye, Max!", es: "¡Gracias! ¡Chau, Max!", ok: true }],
      },
      happy: {
        say: "Max and I are very happy!", es: "¡Max y yo estamos muy felices!",
        options: [{ en: "That's great!", es: "¡Qué bueno!", ok: true }],
      },
    },
  },
  {
    id: "dog", name: "Max", emoji: "🐕", x: 21, y: 13, voice: { pitch: 2, rate: 1.2 },
    hasNew: (s) => s.askedDog && !s.dogFollow && !s.dogBack,
    start: (s) => (s.dogBack ? "home" : s.dogFollow ? "follow" : s.askedDog ? "scared" : "woof"),
    nodes: {
      woof: { say: "Woof! Woof!", es: "¡Guau! ¡Guau!", options: [{ en: "Hello, dog!", es: "¡Hola, perro!", ok: true }] },
      scared: {
        say: "Woof... (Max looks scared)", es: "Guau... (Max parece asustado)",
        options: [
          { en: "Come here, Max!", es: "¡Vení, Max!", ok: true, do: (s) => (s.dogFollow = true) },
          { en: "Go away!", es: "¡Andate!", reaction: "Max runs in a circle and sits down again. 🌀🐕" },
          { en: "Sit down, please.", es: "Sentate, por favor.", reaction: "Max is already sitting! 🐕 Good boy... but you need him to come!" },
        ],
      },
      follow: { say: "Woof! (Max is happy)", es: "¡Guau! (Max está contento)", options: [{ en: "Let's go home!", es: "¡Vamos a casa!", ok: true }] },
      home: { say: "Woof woof! ❤️", es: "¡Guau guau! ❤️", options: [{ en: "Good boy!", es: "¡Buen perro!", ok: true }] },
    },
  },
  {
    id: "shop", name: "Tendera Mia", emoji: "👩‍💼", x: 19, y: 6, voice: { pitch: 1.2, rate: 0.9 },
    hasNew: (s) => s.met && !s.apple,
    start: (s) => (s.apple ? "done" : s.coins < 1 ? "poor" : "hi"),
    nodes: {
      hi: {
        say: "Hi! Welcome to the shop. Can I help you?", es: "¡Hola! Bienvenido a la tienda. ¿Te puedo ayudar?",
        options: [
          { en: "Yes, I need an apple.", es: "Sí, necesito una manzana.", ok: true, next: "color" },
          { en: "Yes, I need a dinosaur.", es: "Sí, necesito un dinosaurio.", reaction: "A dinosaur?! 🦖 We only sell small things!" },
          { en: "No, I am a robot.", es: "No, soy un robot.", reaction: "Beep boop? 🤖 Okay... hello, robot." },
        ],
      },
      color: {
        say: "Red or green?", es: "¿Roja o verde?",
        options: [
          { en: "Red, please.", es: "Roja, por favor.", ok: true, next: "pay" },
          { en: "Green, please.", es: "Verde, por favor.", ok: true, next: "pay" },
          { en: "Blue, please.", es: "Azul, por favor.", reaction: "Blue apples? 🍎🔵 Those don't exist!" },
        ],
      },
      pay: {
        say: "Here you are. That is one coin.", es: "Acá tenés. Es una moneda.",
        options: [
          { en: "Here you go. Thank you!", es: "Aquí tenés. ¡Gracias!", ok: true, do: (s) => { s.coins -= 1; s.apple = true; s.inv.push("🍎"); } },
          { en: "One coin? No way!", es: "¿Una moneda? ¡Ni loco!", reaction: "One coin is very cheap! 😤💰" },
        ],
      },
      poor: {
        say: "Sorry, you need one coin. Maybe someone can help you.", es: "Perdón, necesitás una moneda. Quizás alguien te pueda ayudar.",
        options: [{ en: "Okay, thanks.", es: "Bueno, gracias.", ok: true }],
      },
      done: { say: "Come back soon!", es: "¡Volvé pronto!", options: [{ en: "Bye!", es: "¡Chau!", ok: true }] },
    },
  },
];

const QUESTS = [
  { text: "Hablá con el alcalde 🧓", done: (s) => s.met },
  { text: "Comprá pan en la panadería 🍞", done: (s) => s.bread },
  { text: "Ayudá al nene con hambre 👦", done: (s) => s.kidFed },
  { text: "Encontrá el perro de la abuela 🐕", done: (s) => s.dogBack },
  { text: "Comprá una manzana 🍎", done: (s) => s.apple },
  { text: "Volvé a ver al alcalde ⭐", done: (s) => s.won },
];
const allDone = (s) => QUESTS.slice(0, 5).every((q) => q.done(s));
