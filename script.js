// Fecha objetivo: 24 de Mayo de 2026 a las 3:00 PM (15:00)
// Nota: Los meses en JavaScript se indexan desde 0 (Enero=0, Mayo=4)
const eventDate = new Date(2026, 4, 24, 15, 0, 0).getTime();

const countdownTarget = setInterval(() => {
    const now = new Date().getTime();
    const difference = eventDate - now;

    // Cálculo del tiempo restante en días, horas, minutos y segundos
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    // Si la fecha aún no se ha cumplido
    if (difference > 0) {
        document.getElementById("days").innerText = days < 10 ? "0" + days : days;
        document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
        document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
        document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;
    } else {
        // Mensaje interactivo una vez que llega el día del evento
        clearInterval(countdownTarget);
        document.querySelector(".countdown-container").innerHTML = 
            "<p class='countdown-title' style='color: #4a90e2; font-size: 1.1rem; font-weight: bold; margin: 10px 0;'>🎉 ¡Llegó el gran día de Liam! 👶</p>";
    }
}, 1000);
