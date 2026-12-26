const form = document.getElementById('signupForm');
const username = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password');
const passwordConfirm = document.getElementById('passwordConfirm');
const submitBtn = document.getElementById('submitBtn');
const result = document.getElementById('result');

const rules = {
    username: {
        test: (value) => value.trim().length >= 2,
        message: '이름은 2자 이상 입력해주세요.',
    },
    email: {
        test: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
        message: '올바른 이메일 형식이 아닙니다.',
    },
    password: {
        test: (value) => value.length >= 8,
        message: '비밀번호는 8자 이상이어야 합니다.',
    },
    passwordConfirm: {
        test: (value) => value === password.value && value.length > 0,
        message: '비밀번호가 일치하지 않습니다.',
    },
};

function validateField(input, ruleKey) {
    const errorEl = document.getElementById(`${ruleKey}Error`);
    const rule = rules[ruleKey];
    const isValid = rule.test(input.value);

    errorEl.textContent = isValid ? '' : rule.message;
    input.classList.toggle('invalid', !isValid);
    input.classList.toggle('valid', isValid);

    return isValid;
}

function validateAll() {
    const checks = [
        validateField(username, 'username'),
        validateField(email, 'email'),
        validateField(password, 'password'),
        validateField(passwordConfirm, 'passwordConfirm'),
    ];
    const allValid = checks.every(Boolean);
    submitBtn.disabled = !allValid;
    return allValid;
}

[username, email, password, passwordConfirm].forEach((input) => {
    input.addEventListener('input', validateAll);
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateAll()) return;
    result.textContent = `${username.value.trim()}님, 가입이 완료되었습니다!`;
    form.reset();
    submitBtn.disabled = true;
});
