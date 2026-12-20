const timeEl = document.getElementById('time');
const startBtn = document.getElementById('startBtn');
const lapBtn = document.getElementById('lapBtn');
const resetBtn = document.getElementById('resetBtn');
const lapsEl = document.getElementById('laps');

let startTime = 0;
let elapsed = 0;
let timerId = null;
let lapCount = 0;

function formatTime(ms) {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    return (
        String(minutes).padStart(2, '0') + ':' +
        String(seconds).padStart(2, '0') + '.' +
        String(centiseconds).padStart(2, '0')
    );
}

function tick() {
    elapsed = Date.now() - startTime;
    timeEl.textContent = formatTime(elapsed);
}

function start() {
    startTime = Date.now() - elapsed;
    timerId = setInterval(tick, 10);
    startBtn.textContent = '정지';
    startBtn.classList.add('running');
}

function stop() {
    clearInterval(timerId);
    timerId = null;
    startBtn.textContent = '시작';
    startBtn.classList.remove('running');
}

function toggleStart() {
    if (timerId) {
        stop();
    } else {
        start();
    }
}

function addLap() {
    if (!timerId) return;
    lapCount += 1;
    const li = document.createElement('li');
    li.innerHTML = `<span>기록 ${lapCount}</span><span>${formatTime(elapsed)}</span>`;
    lapsEl.prepend(li);
}

function reset() {
    stop();
    elapsed = 0;
    lapCount = 0;
    timeEl.textContent = formatTime(0);
    lapsEl.innerHTML = '';
}

startBtn.addEventListener('click', toggleStart);
lapBtn.addEventListener('click', addLap);
resetBtn.addEventListener('click', reset);
