const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let current = '0';
let previous = null;
let operator = null;
let justCalculated = false;

function updateDisplay() {
    display.textContent = current;
}

function inputNumber(num) {
    if (justCalculated) {
        current = num;
        justCalculated = false;
        return;
    }
    current = current === '0' ? num : current + num;
}

function inputDot() {
    if (justCalculated) {
        current = '0.';
        justCalculated = false;
        return;
    }
    if (!current.includes('.')) {
        current += '.';
    }
}

function setOperator(op) {
    if (operator !== null && !justCalculated) {
        calculate();
    }
    previous = current;
    operator = op;
    justCalculated = true;
}

function calculate() {
    if (operator === null || previous === null) return;

    const a = parseFloat(previous);
    const b = parseFloat(current);
    let result;

    switch (operator) {
        case '+': result = a + b; break;
        case '-': result = a - b; break;
        case '*': result = a * b; break;
        case '/': result = b === 0 ? NaN : a / b; break;
        default: return;
    }

    current = String(Number(result.toFixed(8)));
    operator = null;
    previous = null;
    justCalculated = true;
}

buttons.forEach((button) => {
    button.addEventListener('click', () => {
        const num = button.dataset.num;
        const op = button.dataset.op;
        const action = button.dataset.action;

        if (num !== undefined) {
            inputNumber(num);
        } else if (op !== undefined) {
            setOperator(op);
        } else if (action === 'clear') {
            current = '0';
            previous = null;
            operator = null;
            justCalculated = false;
        } else if (action === 'sign') {
            current = String(parseFloat(current) * -1);
        } else if (action === 'percent') {
            current = String(parseFloat(current) / 100);
        } else if (action === 'dot') {
            inputDot();
        } else if (action === 'equal') {
            calculate();
        }

        updateDisplay();
    });
});

updateDisplay();
