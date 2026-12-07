// Historietas. Cada viñeta tiene una frase con un hueco (___) y opciones.
// La opción correcta sigue la historia; las incorrectas provocan algo raro
// y explican qué significa la palabra elegida.
//
// scene: fondo y personajes de la viñeta (emojis)
// speaker: quién habla. line: frase en inglés con ___
// wrong.reaction: lo que pasa (escena rara) · wrong.fx: animación (spin|shake|grow|float)
const STORIES = [
  {
    id: "cafe", title: "Tom en el café", cover: "☕", color: "#ff9600",
    intro: "Tom tiene sed y entra a un café en Nueva York…",
    panels: [
      {
        bg: "linear-gradient(#ffe8c2,#ffd08a)", scene: ["🧑", "🏪"],
        narration: "Tom entra al café. El mozo lo mira.",
        speaker: "🧑 Tom", line: "___!", es: "¡Hola!",
        options: [
          { word: "Hello", es: "Hola", ok: true },
          { word: "Goodbye", es: "Chau", reaction: "El mozo lo saluda… y Tom se va por la puerta sin entrar. 🚪💨", sceneWrong: ["🚶‍♂️💨", "🏪"], fx: "shake" },
          { word: "Cheese", es: "Queso", reaction: "¡Todos posan para una foto! 📸 (en inglés se dice “cheese” al sacar fotos)", sceneWrong: ["😁", "📸", "😁"], fx: "grow" },
        ],
      },
      {
        bg: "linear-gradient(#fff3d6,#ffe2a8)", scene: ["🧑", "🤵"],
        narration: "El mozo pregunta: “What do you want?” (¿Qué querés?)",
        speaker: "🧑 Tom", line: "I want some ___.", es: "Quiero un poco de agua.",
        options: [
          { word: "water", es: "agua", ok: true },
          { word: "red", es: "rojo", reaction: "El mozo le trae un balde de pintura roja. 🪣🔴 Tom no sabe qué hacer.", sceneWrong: ["😳", "🪣", "🤵"], fx: "shake" },
          { word: "friend", es: "amigo", reaction: "El mozo se emociona y le da un abrazo gigante. 🤗", sceneWrong: ["🤗", "🤵"], fx: "grow" },
          { word: "cat", es: "gato", reaction: "¡Aparece un gato en la mesa! 🐈 Tom estornuda.", sceneWrong: ["🤧", "🐈", "🤵"], fx: "spin" },
        ],
      },
      {
        bg: "linear-gradient(#e0f4ff,#b8e3ff)", scene: ["🧑", "🥤", "🤵"],
        narration: "El mozo trae el agua.",
        speaker: "🧑 Tom", line: "___ you!", es: "¡Gracias!",
        options: [
          { word: "Thank", es: "agradecer (thank you = gracias)", ok: true },
          { word: "Hate", es: "odiar", reaction: "El mozo se ofende y se lleva el agua. 😤🥤", sceneWrong: ["😰", "🤵💢"], fx: "shake" },
          { word: "Kiss", es: "besar", reaction: "El mozo se pone rojo como un tomate. 😳🍅", sceneWrong: ["🧑", "😳"], fx: "float" },
        ],
      },
      {
        bg: "linear-gradient(#e6ffd4,#c3f59a)", scene: ["😋", "🍕", "🤵"],
        narration: "Tom tiene hambre. Mira el menú.",
        speaker: "🧑 Tom", line: "I like ___. One, please!", es: "Me gusta la pizza. ¡Una, por favor!",
        options: [
          { word: "pizza", es: "pizza", ok: true },
          { word: "shoes", es: "zapatos", reaction: "El mozo le sirve un zapato en el plato. 👟🍽️ ¡Puaj!", sceneWrong: ["🤢", "👟", "🤵"], fx: "spin" },
          { word: "rain", es: "lluvia", reaction: "¡Empieza a llover adentro del café! 🌧️☔", sceneWrong: ["☔", "🌧️", "🤵"], fx: "float" },
        ],
      },
      {
        bg: "linear-gradient(#f0e0ff,#d8b8ff)", scene: ["😊", "👋", "🤵"],
        narration: "Tom comió rico. Es hora de irse.",
        speaker: "🧑 Tom", line: "___! See you tomorrow!", es: "¡Chau! ¡Nos vemos mañana!",
        options: [
          { word: "Goodbye", es: "Chau / Adiós", ok: true },
          { word: "Hello", es: "Hola", reaction: "Tom vuelve a entrar… y la historia empieza de nuevo. 🔁😵", sceneWrong: ["😵‍💫", "🔁"], fx: "spin" },
          { word: "Help", es: "Ayuda", reaction: "¡Llegan los bomberos corriendo! 🚒👩‍🚒", sceneWrong: ["🚒", "👩‍🚒", "😅"], fx: "shake" },
        ],
      },
    ],
    ending: "¡Tom pidió en inglés sin problemas! 🎉",
  },
  {
    id: "parque", title: "Luna y el perro perdido", cover: "🐶", color: "#1cb0f6",
    intro: "Luna está en el parque y encuentra un perrito solo…",
    panels: [
      {
        bg: "linear-gradient(#d4f7ff,#a6e8ff)", scene: ["👧", "🐶", "🌳"],
        narration: "Hay un perrito llorando debajo de un árbol.",
        speaker: "👧 Luna", line: "Oh! A little ___!", es: "¡Oh! ¡Un perrito!",
        options: [
          { word: "dog", es: "perro", ok: true },
          { word: "car", es: "auto", reaction: "Luna busca un auto debajo del árbol… el perro la mira confundido. 🚗❓", sceneWrong: ["🤔", "🚗", "🐶❓"], fx: "shake" },
          { word: "banana", es: "banana", reaction: "Una banana gigante cae del árbol. 🍌💥", sceneWrong: ["😵", "🍌", "🌳"], fx: "grow" },
        ],
      },
      {
        bg: "linear-gradient(#fff5c8,#ffe680)", scene: ["👧", "🐶"],
        narration: "El perrito tiene un collar de un color.",
        speaker: "👧 Luna", line: "His collar is ___.", es: "Su collar es azul.",
        hint: "🟦",
        options: [
          { word: "blue", es: "azul", ok: true },
          { word: "happy", es: "feliz", reaction: "El collar empieza a sonreír y cantar. 😁🎶", sceneWrong: ["😨", "🎶😁"], fx: "float" },
          { word: "green", es: "verde", reaction: "Luna mira de nuevo… ¡el collar es azul, no verde! 🟦≠🟩", sceneWrong: ["🧐", "🟦"], fx: "shake" },
        ],
      },
      {
        bg: "linear-gradient(#e4ffe0,#b6f2a8)", scene: ["👧", "🐶", "🏷️"],
        narration: "El collar dice un número de teléfono y una dirección.",
        speaker: "👧 Luna", line: "The house is number ___.", es: "La casa es el número cinco.",
        hint: "🏠5️⃣",
        options: [
          { word: "five", es: "cinco", ok: true },
          { word: "two", es: "dos", reaction: "Luna toca la puerta de la casa 2… abre un pato. 🦆", sceneWrong: ["👧", "🚪", "🦆"], fx: "spin" },
          { word: "dance", es: "bailar", reaction: "Luna y el perro se ponen a bailar en la calle. 💃🐕🎵", sceneWrong: ["💃", "🕺🐶"], fx: "grow" },
        ],
      },
      {
        bg: "linear-gradient(#ffe0ec,#ffb8d1)", scene: ["👵", "🐶", "👧", "🏠"],
        narration: "¡La dueña abre la puerta! Está muy feliz.",
        speaker: "👵 Abuela", line: "My dog! You are a good ___!", es: "¡Mi perro! ¡Sos una buena amiga!",
        options: [
          { word: "friend", es: "amigo/amiga", ok: true },
          { word: "sandwich", es: "sándwich", reaction: "Luna se mira al espejo… ¿es un sándwich? 🥪😱", sceneWrong: ["🥪", "😱"], fx: "spin" },
          { word: "bad", es: "malo/mala", reaction: "La abuela la reta sin razón y Luna se pone triste. 😢", sceneWrong: ["😠", "😢"], fx: "shake" },
        ],
      },
    ],
    ending: "¡Luna devolvió al perrito! 🐶❤️",
  },
];
