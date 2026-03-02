const btnNo = document.getElementById('btnNo');
const btnSi = document.getElementById('btnSi');
const mensajeExtra = document.getElementById('mensajeExtra');
const titulo = document.getElementById('pregunta');
const containerCorazones = document.getElementById('corazones-container');

let contadorNo = 0;

// Lógica para el botón "No"
btnNo.addEventListener('click', () => {
    if (contadorNo % 2 === 0) {
        mensajeExtra.innerText = "¡Porfiiis! 🥺";
    } else {
        mensajeExtra.innerText = "¡Di que sí! 🙏";
    }
    
    // El botón Sí crece para que sea más fácil darle click
    let tamañoActual = parseFloat(window.getComputedStyle(btnSi).fontSize);
    btnSi.style.fontSize = (tamañoActual + 5) + "px";
    btnSi.style.padding = (tamañoActual + 2) + "px " + (tamañoActual * 2) + "px";
    
    contadorNo++;
});

// Lógica para el botón "Sí"
btnSi.addEventListener('click', () => {
    titulo.innerText = "¡YEEII! ❤️";
    mensajeExtra.innerText = "¡te quiero mucho melany!";
    btnNo.style.display = 'none';
    btnSi.style.display = 'none';

    // Lanzar lluvia de corazones
    setInterval(crearCorazon, 150);
});

function crearCorazon() {
    const corazon = document.createElement('div');
    corazon.classList.add('corazon');
    corazon.innerText = '❤️';
    
    // Posición horizontal aleatoria
    corazon.style.left = Math.random() * 100 + "vw";
    
    // Tamaño aleatorio para variedad
    corazon.style.fontSize = (Math.random() * 20 + 20) + "px";
    
    // Duración de la animación aleatoria
    corazon.style.animationDuration = (Math.random() * 2 + 3) + "s";

    containerCorazones.appendChild(corazon);

    // Borrar el corazón después de que termine la animación para no saturar la memoria
    setTimeout(() => {
        corazon.remove();
    }, 5000);
}