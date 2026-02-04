let timeLeft = 25 * 60;
let timer = null;

function startTimer() {
    if (timer !== null) return;

    timer = setInterval(() => {
        if (timeLeft <= 0) {
            clearInterval(timer);
            timer = null;
            alert("25 minutes completed 💖");
        } else {
            timeLeft--;
            updateDisplay();
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timer);
    timer = null;
}

function resetTimer() {
    clearInterval(timer);
    timer = null;
    timeLeft = 25 * 60;
    updateDisplay();
}

function updateDisplay() {
    let m = Math.floor(timeLeft / 60);
    let s = timeLeft % 60;
    document.getElementById("display").innerText =
        `${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`;
}

function toggleMode() {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");
}
