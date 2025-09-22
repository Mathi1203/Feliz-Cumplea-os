// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Estas son las mañanitas", time: 8 },
  { text: "Que cantaba el Rey David", time: 12 },
  { text: "Hoy por ser día de tu Santo", time: 16 },
  { text: "Te las cantamos aquí", time: 20 },
  { text: "Despierta, mi bien, despierta", time: 23 },
  { text: "Mira que ya amaneció", time: 27 },
  { text: "Ya los pajaritos cantan", time: 33 },
  { text: "La luna ya se metió", time: 38 },
  { text: "Qué linda está la mañana", time: 45 },
  { text: "En que vengo a saludarte", time: 49 },
  { text: "Venimos todos con gusto", time: 53 },
  { text: "Y placer a felicitarte", time: 57 },
  { text: "El día en que tú naciste", time: 63 },
  { text: "Nacieron todas las flores", time: 68 },
  { text: "En la pila del bautismo", time: 72 },
  { text: "Cantaron los ruiseñores", time: 76 },
  { text: "Ya viene amaneciendo", time: 82 },
  { text: "Ya la luz del día nos dio", time: 86 },
  { text: "Levántate de mañana, mira que ya amaneció", time: 91 },
  { text: "Si yo pudiera bajarte, las estrellas y un lucero", time: 116 },
  { text: "Para poder demostrarte lo mucho que yo te quiero", time: 124 },
  { text: "Con jazmines y flores este día quiero adornar", time: 134 },
  { text: "Hoy por ser día de tu santo", time: 143 },
  { text: "Te venimos a cantar", time: 149 }
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 219 segundos (219,000 milisegundos)
setTimeout(ocultarTitulo, 219000);