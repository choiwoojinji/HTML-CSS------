const passwordInput = document.getElementById('password-input');
const strengthFill = document.getElementById('strength-fill');
const strengthText = document.getElementById('strength-text');

const rules = {
    length: { el: document.getElementById('rule-length'), test: (v) => v.length >= 8 },
    case: { el: document.getElementById('rule-case'), test: (v) => /[a-z]/.test(v) && /[A-Z]/.test(v) },
    number: { el: document.getElementById('rule-number'), test: (v) => /[0-9]/.test(v) },
    special: { el: document.getElementById('rule-special'), test: (v) => /[^a-zA-Z0-9]/.test(v) },
};

passwordInput.addEventListener('input', () => {
    const value = passwordInput.value;
    let metCount = 0;

    Object.values(rules).forEach((rule) => {
        const met = rule.test(value);
        rule.el.classList.toggle('met', met);
        if (met) metCount += 1;
    });

    const percent = value.length === 0 ? 0 : (metCount / 4) * 100;
    strengthFill.style.width = `${percent}%`;

    strengthFill.classList.remove('weak', 'medium', 'strong');

    if (value.length === 0) {
        strengthText.textContent = '비밀번호를 입력해주세요.';
    } else if (metCount <= 1) {
        strengthFill.classList.add('weak');
        strengthText.textContent = '약함';
    } else if (metCount <= 3) {
        strengthFill.classList.add('medium');
        strengthText.textContent = '보통';
    } else {
        strengthFill.classList.add('strong');
        strengthText.textContent = '강함';
    }
});
