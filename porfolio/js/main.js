// animaciones en index (pantalla de inicio)

// texto h1 animado
const frase = "El escritorio de oscarina.";
const elemento = document.getElementById("texto-animado");
const velocidad = 75;

let indice = 0;

function escribirTexto() {
  if (indice < frase.length) {
    elemento.textContent += frase.charAt(indice);
    indice++;
    setTimeout(escribirTexto, velocidad);
  }
}

escribirTexto();

//
