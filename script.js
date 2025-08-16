
let numeroAzar = Math.floor(Math.random() * 100) + 1;
let numeroEntrada = document.getElementById("numeroEntrada");
let mensaje = document.getElementById("mensaje");
let intento = document.getElementById("intento");
let intentos = 0;


function revisarResultado(){
    intentos++;
    intento.innerHTML = `Intento número: ${intentos}`;

    let numeroIngresado = parseInt(numeroEntrada.value);
    
    if (numeroIngresado < 1 || numeroIngresado > 100 || isNaN(numeroIngresado)) {
        mensaje.innerHTML = "Por favor, ingresa un número entre 1 y 100.";
        return;
    }

    if (numeroIngresado === numeroAzar) {
        mensaje.innerHTML = "¡Felicidades! Has adivinado el número.";
        mensaje.style.color = "blue";
        numeroEntrada.disabled = true;

    }else if (numeroIngresado < numeroAzar) {
        mensaje.innerHTML = "¡Mas alto! Intenta de nuevo.";
        mensaje.style.color = "green";
    } else {
        mensaje.innerHTML = "¡Mas bajo! Intenta de nuevo.";
        mensaje.style.color = "red";
    }
}