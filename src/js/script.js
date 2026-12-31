const hrs = document.getElementById("hour");
const min = document.getElementById("min");
const sec = document.getElementById("sec");

const pad = (n) => String(n).padStart(2, "0");

function render() {
    const now = new Date();
    hrs.textContent = pad(now.getHours());
    min.textContent = pad(now.getMinutes());
    sec.textContent = pad(now.getSeconds());
}

// Draw immediately, then re-draw right after every full second so the
// display never lags behind the system clock or skips a second.
function tick() {
    render();
    setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
}

tick();
