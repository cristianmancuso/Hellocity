// Contenido de las unidades. Para agregar una unidad, sumá un objeto a UNITS.
const UNITS = [
  {
    id: "saludos", title: "Saludos", icon: "👋", color: "#58cc02",
    words: [
      { en: "Hello", es: "Hola", img: "👋" },
      { en: "Goodbye", es: "Chau", img: "🙋" },
      { en: "Thank you", es: "Gracias", img: "🙏" },
      { en: "Good morning", es: "Buen día", img: "🌅" },
      { en: "Good night", es: "Buenas noches", img: "🌙" },
      { en: "Friend", es: "Amigo", img: "🤝" },
    ],
    sentences: [
      { en: "Hello my friend", es: "Hola, mi amigo" },
      { en: "Good morning to you", es: "Buen día para vos" },
      { en: "Thank you very much", es: "Muchas gracias" },
    ],
  },
  {
    id: "comida", title: "Comida", icon: "🍎", color: "#ff9600",
    words: [
      { en: "Apple", es: "Manzana", img: "🍎" },
      { en: "Bread", es: "Pan", img: "🍞" },
      { en: "Water", es: "Agua", img: "💧" },
      { en: "Cheese", es: "Queso", img: "🧀" },
      { en: "Milk", es: "Leche", img: "🥛" },
      { en: "Pizza", es: "Pizza", img: "🍕" },
    ],
    sentences: [
      { en: "I want some water", es: "Quiero agua" },
      { en: "I like pizza", es: "Me gusta la pizza" },
      { en: "The bread is good", es: "El pan está rico" },
    ],
  },
  {
    id: "colores", title: "Colores", icon: "🎨", color: "#ce82ff",
    words: [
      { en: "Red", es: "Rojo", img: "🟥" },
      { en: "Blue", es: "Azul", img: "🟦" },
      { en: "Green", es: "Verde", img: "🟩" },
      { en: "Yellow", es: "Amarillo", img: "🟨" },
      { en: "Black", es: "Negro", img: "⬛" },
      { en: "White", es: "Blanco", img: "⬜" },
    ],
    sentences: [
      { en: "The apple is red", es: "La manzana es roja" },
      { en: "I like the color blue", es: "Me gusta el color azul" },
      { en: "The grass is green", es: "El pasto es verde" },
    ],
  },
  {
    id: "numeros", title: "Números", icon: "🔢", color: "#1cb0f6",
    words: [
      { en: "One", es: "Uno", img: "1️⃣" },
      { en: "Two", es: "Dos", img: "2️⃣" },
      { en: "Three", es: "Tres", img: "3️⃣" },
      { en: "Four", es: "Cuatro", img: "4️⃣" },
      { en: "Five", es: "Cinco", img: "5️⃣" },
      { en: "Ten", es: "Diez", img: "🔟" },
    ],
    sentences: [
      { en: "I have two apples", es: "Tengo dos manzanas" },
      { en: "She is five years old", es: "Ella tiene cinco años" },
      { en: "One cup of milk", es: "Una taza de leche" },
    ],
  },
];
