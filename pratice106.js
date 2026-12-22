const guessInput = document.getElementById('guessInput');
const submitBtn = document.getElementById('submitBtn');
const resetBtn = document.getElementById('resetBtn');
const message = document.getElementById('message');
const history = document.getElementById('history');

let answer = [];

function generateAnswer() {
    const digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    for (let i = digits.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [digits[i], digits[j]] = [digits[j], digits[i]];
    }
    return digits.slice(0, 3);
}

function setMessage(text, type) {
    message.textContent = text;
    message.className = 'message' + (type ? ' ' + type : '');
}

function checkGuess(guess) {
    let strikes = 0;
    let balls = 0;
    guess.forEach((digit, index) => {
        if (digit === answer[index]) {
            strikes += 1;
        } else if (answer.includes(digit)) {
            balls += 1;
        }
    });
    return { strikes, balls };
}

function addHistory(guessText, strikes, balls) {
    const item = document.createElement('li');
    const result = strikes === 3 ? '홈런!' : `${strikes}스트라이크 ${balls}볼`;
    item.innerHTML = `<span>${guessText}</span><span>${result}</span>`;
    history.prepend(item);
}

function submitGuess() {
    const value = guessInput.value.trim();
    if (!/^\d{3}$/.test(value)) {
        setMessage('서로 다른 숫자 3개를 입력하세요.', 'error');
        return;
    }
    const guess = value.split('').map(Number);
    if (new Set(guess).size !== 3) {
        setMessage('중복되지 않는 숫자 3개를 입력하세요.', 'error');
        return;
    }

    const { strikes, balls } = checkGuess(guess);
    addHistory(value, strikes, balls);

    if (strikes === 3) {
        setMessage('정답입니다! 🎉', 'win');
        submitBtn.disabled = true;
    } else {
        setMessage(`${strikes} 스트라이크, ${balls} 볼`);
    }

    guessInput.value = '';
    guessInput.focus();
}

function resetGame() {
    answer = generateAnswer();
    history.innerHTML = '';
    guessInput.value = '';
    submitBtn.disabled = false;
    setMessage('');
    guessInput.focus();
}

submitBtn.addEventListener('click', submitGuess);
resetBtn.addEventListener('click', resetGame);
guessInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') submitGuess();
});

resetGame();
