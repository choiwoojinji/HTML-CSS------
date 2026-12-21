const minutesInput = document.getElementById('minutesInput');
const secondsInput = document.getElementById('secondsInput');
const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');

let remaining = 60;
let timerId = null;

function formatTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
}

function render() {
    display.textContent = formatTime(remaining);
    display.classList.toggle('ending', remaining <= 10);
}

function tick() {
    remaining -= 1;
    render();
    if (remaining <= 0) {
        stop();
    }
}

function start() {
    if (timerId) return;
    remaining = Number(minutesInput.value) * 60 + Number(secondsInput.value);
    if (remaining <= 0) return;
    render();
    minutesInput.disabled = true;
    secondsInput.disabled = true;
    startBtn.disabled = true;
    timerId = setInterval(tick, 1000);
}

function stop() {
    clearInterval(timerId);
    timerId = null;
    minutesInput.disabled = false;
    secondsInput.disabled = false;
    startBtn.disabled = false;
}

function reset() {
    stop();
    remaining = Number(minutesInput.value) * 60 + Number(secondsInput.value);
    render();
}

startBtn.addEventListener('click', start);
resetBtn.addEventListener('click', reset);
minutesInput.addEventListener('change', reset);
secondsInput.addEventListener('change', reset);

render();
