let numeroAleatorio = Math.floor(Math.random() * 100) + 1;
let intentos = 0;
let maxIntentos = 10;
let intentosPrevios = [];

const input = document.getElementById("guess");
const btnCheck = document.getElementById("check");
const btnReiniciar = document.getElementById("reiniciar");
const mensaje = document.querySelector(".mensaje");
const intentosTxt = document.querySelector(".intentos");
const anteriores = document.querySelector(".anteriores");

btnCheck.addEventListener("click", verificarIntento);
btnReiniciar.addEventListener("click", reiniciarJuego);

function verificarIntento() {
  const intento = Number(input.value);

  if (!intento || intento < 1 || intento > 100) {
    mensaje.textContent = "⚠️ Ingresa un número válido entre 1 y 100.";
    return;
  }

  intentos++;
  intentosPrevios.push(intento);

  if (intento === numeroAleatorio) {
    mensaje.textContent = "🎉 ¡Felicidades! Adivinaste el número.";
    finDelJuego();
  } else if (intentos === maxIntentos) {
    mensaje.textContent = "💀 ¡Se acabaron los intentos! El número era " + numeroAleatorio;
    finDelJuego();
  } else {
    mensaje.textContent = intento < numeroAleatorio ? "📉 Te quedaste corto." : "📈 Te pasaste.";
  }

  intentosTxt.textContent = `Intento ${intentos} de ${maxIntentos}`;
  anteriores.textContent = "Números probados: " + intentosPrevios.join(", ");
  input.value = "";
  input.focus();
}

function finDelJuego() {
  input.disabled = true;
  btnCheck.disabled = true;
  btnReiniciar.style.display = "inline-block";
}

function reiniciarJuego() {
  numeroAleatorio = Math.floor(Math.random() * 100) + 1;
  intentos = 0;
  intentosPrevios = [];
  mensaje.textContent = "";
  intentosTxt.textContent = "";
  anteriores.textContent = "";
  input.disabled = false;
  btnCheck.disabled = false;
  btnReiniciar.style.display = "none";
  input.value = "";
  input.focus();
}