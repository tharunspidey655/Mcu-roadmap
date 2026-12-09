const doomRelease = new Date(
    "2026-12-18T00:00:00+05:30"
).getTime();

function updateDoomCountdown() {

    const now = new Date().getTime();

    const distance = Math.max(0, doomRelease - now);

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (distance / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (distance / 1000) % 60
    );

    document.getElementById("doom-days")
        .textContent = String(days).padStart(2, "0");

    document.getElementById("doom-hours")
        .textContent = String(hours).padStart(2, "0");

    document.getElementById("doom-minutes")
        .textContent = String(minutes).padStart(2, "0");

    document.getElementById("doom-seconds")
        .textContent = String(seconds).padStart(2, "0");

    if (distance === 0) {
        document.getElementById("doom-message")
            .textContent = "DOOMSDAY HAS ARRIVED!";
    }
}

updateDoomCountdown();

setInterval(updateDoomCountdown, 1000);