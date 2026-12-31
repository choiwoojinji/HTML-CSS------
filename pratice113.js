const questions = [
    { q: 'HTML의 h1 태그는 무엇을 의미하나요?', options: ['가장 큰 제목', '하이퍼링크', '이미지 삽입', '표 생성'], answer: 0 },
    { q: 'CSS에서 요소 사이 간격을 줄 때 쓰는 속성은?', options: ['color', 'margin', 'font-size', 'display'], answer: 1 },
    { q: 'JavaScript에서 변수를 선언하는 키워드가 아닌 것은?', options: ['let', 'const', 'var', 'func'], answer: 3 },
    { q: 'flexbox에서 가로 정렬을 담당하는 속성은?', options: ['justify-content', 'align-items', 'flex-wrap', 'position'], answer: 0 },
    { q: '이벤트를 등록할 때 사용하는 메서드는?', options: ['addEventListener', 'getElementById', 'querySelector', 'setTimeout'], answer: 0 },
];

const quizBox = document.getElementById('quizBox');
const quizResult = document.getElementById('quizResult');
const quizQuestion = document.getElementById('quizQuestion');
const quizOptions = document.getElementById('quizOptions');
const quizProgress = document.getElementById('quizProgress');
const quizScore = document.getElementById('quizScore');
const nextBtn = document.getElementById('nextBtn');
const resultText = document.getElementById('resultText');
const retryBtn = document.getElementById('retryBtn');

let currentIndex = 0;
let score = 0;
let answered = false;

function loadQuestion() {
    const current = questions[currentIndex];
    quizQuestion.textContent = current.q;
    quizProgress.textContent = `${currentIndex + 1} / ${questions.length}`;
    quizOptions.innerHTML = '';
    answered = false;
    nextBtn.disabled = true;

    current.options.forEach((option, i) => {
        const btn = document.createElement('div');
        btn.className = 'quiz-option';
        btn.textContent = option;
        btn.addEventListener('click', () => selectOption(btn, i));
        quizOptions.appendChild(btn);
    });
}

function selectOption(btn, index) {
    if (answered) return;
    answered = true;

    const current = questions[currentIndex];
    const optionEls = [...quizOptions.children];

    optionEls.forEach((el) => el.classList.add('disabled'));

    if (index === current.answer) {
        btn.classList.add('correct');
        score++;
        quizScore.textContent = `점수: ${score}`;
    } else {
        btn.classList.add('wrong');
        optionEls[current.answer].classList.add('correct');
    }

    nextBtn.disabled = false;
}

nextBtn.addEventListener('click', () => {
    currentIndex++;
    if (currentIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    quizBox.style.display = 'none';
    quizResult.style.display = 'block';
    resultText.textContent = `${questions.length}문제 중 ${score}문제 정답! (${Math.round((score / questions.length) * 100)}점)`;
}

retryBtn.addEventListener('click', () => {
    currentIndex = 0;
    score = 0;
    quizScore.textContent = '점수: 0';
    quizBox.style.display = 'block';
    quizResult.style.display = 'none';
    loadQuestion();
});

loadQuestion();
