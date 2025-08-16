# 🎯 Juego de Adivinar el Número

Este es un sencillo juego en JavaScript donde el jugador debe adivinar un número aleatorio entre 1 y 100.  
El programa indica si el número ingresado es más alto o más bajo que el número objetivo y lleva un conteo de intentos.

## 🚀 Características
- Genera un número aleatorio entre **1 y 100**.
- El jugador ingresa un número y recibe pistas:
  - 📈 **"Más alto"** si el número es menor al objetivo.
  - 📉 **"Más bajo"** si el número es mayor al objetivo.
  - 🏆 **Mensaje de victoria** si acierta.
- Muestra el número de intentos realizados.
- Desactiva la entrada al adivinar correctamente.

## 📂 Archivos necesarios
- **HTML**: Contiene la estructura del juego con la caja de texto y botones.
- **JavaScript**: Lógica del juego (`revisarResultado()`).
- **CSS** *(opcional)*: Para personalizar estilos.

## 💻 Uso
1. Abre el archivo HTML en un navegador.
2. Ingresa un número entre 1 y 100 en el campo de texto.
3. Haz clic en el botón para comprobar tu intento.
4. Sigue las pistas hasta adivinar el número.

## 📜 Lógica del Código
```javascript
let numeroAzar = Math.floor(Math.random() * 100) + 1; // Número secreto
let intentos = 0;

function revisarResultado() {
    intentos++;
    let numeroIngresado = parseInt(document.getElementById("numeroEntrada").value);

    if (numeroIngresado < 1 || numeroIngresado > 100 || isNaN(numeroIngresado)) {
        mensaje.innerHTML = "Por favor, ingresa un número entre 1 y 100.";
        return;
    }

    if (numeroIngresado === numeroAzar) {
        mensaje.innerHTML = "¡Felicidades! Has adivinado el número.";
        numeroEntrada.disabled = true;
    } else if (numeroIngresado < numeroAzar) {
        mensaje.innerHTML = "¡Más alto! Intenta de nuevo.";
    } else {
        mensaje.innerHTML = "¡Más bajo! Intenta de nuevo.";
    }
}
