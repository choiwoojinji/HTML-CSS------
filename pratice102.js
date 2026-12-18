const choicesContainer = document.getElementById('rps-choices');
const choiceButtons = Array.from(choicesContainer.querySelectorAll('.rps-choice'));
const resultEl = document.getElementById('rps-result');
const playerScoreEl = document.getElementById('player-score');
const computerScoreEl = document.getElementById('computer-score');

const choices = ['rock', 'paper', 'scissors'];
const labels = {
    rock: '바위',
    paper: '보',
    scissors: '가위',
};

let playerScore = 0;
let computerScore = 0;

function getComputerChoice() {
    return choices[Math.floor(Math.random() * choices.length)];
}

function judge(player, computer) {
    if (player === computer) return 'draw';
    const playerWins =
        (player === 'rock' && computer === 'scissors') ||
        (player === 'paper' && computer === 'rock') ||
        (player === 'scissors' && computer === 'paper');
    return playerWins ? 'win' : 'lose';
}

function clearHighlights() {
    choiceButtons.forEach((button) => button.classList.remove('win', 'lose'));
}

choiceButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const playerChoice = button.dataset.choice;
        const computerChoice = getComputerChoice();
        const outcome = judge(playerChoice, computerChoice);

        clearHighlights();

        if (outcome === 'win') {
            playerScore += 1;
            playerScoreEl.textContent = playerScore;
            button.classList.add('win');
            resultEl.textContent = `${labels[playerChoice]} 승! (컴퓨터: ${labels[computerChoice]})`;
        } else if (outcome === 'lose') {
            computerScore += 1;
            computerScoreEl.textContent = computerScore;
            button.classList.add('lose');
            resultEl.textContent = `${labels[playerChoice]} 패배... (컴퓨터: ${labels[computerChoice]})`;
        } else {
            resultEl.textContent = `비겼어요! (둘 다 ${labels[playerChoice]})`;
        }
    });
});
