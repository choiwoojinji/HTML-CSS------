const timeEl = document.getElementById('clock-time');
const dateEl = document.getElementById('clock-date');
const alarmInput = document.getElementById('alarm-input');
const alarmSetBtn = document.getElementById('alarm-set');
const alarmStatus = document.getElementById('alarm-status');

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

let alarmTime = null;
let alarmRinging = false;

function pad(num) {
    return String(num).padStart(2, '0');
}

function updateClock() {
    const now = new Date();

    const hours = pad(now.getHours());
    const minutes = pad(now.getMinutes());
    const seconds = pad(now.getSeconds());
    timeEl.textContent = `${hours}:${minutes}:${seconds}`;

    dateEl.textContent = `${now.getFullYear()}년 ${now.getMonth() + 1}월 ${now.getDate()}일 ${WEEKDAYS[now.getDay()]}요일`;

    checkAlarm(now);
}

function checkAlarm(now) {
    if (!alarmTime || alarmRinging) return;

    const current = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
    if (current === alarmTime) {
        alarmRinging = true;
        alarmStatus.textContent = `⏰ 알람 시간입니다! (${alarmTime})`;
        alarmStatus.classList.add('ringing');
    }
}

alarmSetBtn.addEventListener('click', () => {
    if (!alarmInput.value) return;

    alarmTime = alarmInput.value;
    alarmRinging = false;
    alarmStatus.classList.remove('ringing');
    alarmStatus.textContent = `${alarmTime}에 알람이 설정되었습니다`;
});

updateClock();
setInterval(updateClock, 1000);
