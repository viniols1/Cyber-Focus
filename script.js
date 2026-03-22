const displayTempo = document.getElementById('tempo');
const btnIniciar = document.getElementById('btn-iniciar');
const btnPausar = document.getElementById('btn-pausar');
const btnReiniciar = document.getElementById('btn-reiniciar');

let tempoEmSegundos = 25 * 60; 
let intervaloId = null;

function mostrarTempo() {
    const minutos = Math.floor(tempoEmSegundos / 60);
    const segundos = tempoEmSegundos % 60;
    
    const tempoFormatado = `${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;
    displayTempo.textContent = tempoFormatado;
}

function iniciarCronometro() {
    if (intervaloId) return; 

    intervaloId = setInterval(() => {
        if (tempoEmSegundos > 0) {
            tempoEmSegundos -= 1; 
            mostrarTempo();       
        } else {
            pausarCronometro();
            alert("Tempo esgotado! Bom trabalho.");
        }
    }, 1000); 
}

function pausarCronometro() {
    clearInterval(intervaloId); 
    intervaloId = null;
}

function reiniciarCronometro() {
    pausarCronometro();
    tempoEmSegundos = 25 * 60;
    mostrarTempo();
}

btnIniciar.addEventListener('click', iniciarCronometro);
btnPausar.addEventListener('click', pausarCronometro);
btnReiniciar.addEventListener('click', reiniciarCronometro);

mostrarTempo();