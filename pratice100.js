const preview = document.getElementById('mixer-preview');
const hexEl = document.getElementById('mixer-hex');
const copyBtn = document.getElementById('mixer-copy');
const statusEl = document.getElementById('mixer-status');

const sliders = {
    r: document.getElementById('slider-r'),
    g: document.getElementById('slider-g'),
    b: document.getElementById('slider-b'),
};

const values = {
    r: document.getElementById('value-r'),
    g: document.getElementById('value-g'),
    b: document.getElementById('value-b'),
};

function toHex(num) {
    return Number(num).toString(16).padStart(2, '0');
}

function updateColor() {
    const r = sliders.r.value;
    const g = sliders.g.value;
    const b = sliders.b.value;

    values.r.textContent = r;
    values.g.textContent = g;
    values.b.textContent = b;

    const hex = `#${toHex(r)}${toHex(g)}${toHex(b)}`;
    preview.style.backgroundColor = hex;
    hexEl.textContent = hex;
}

Object.values(sliders).forEach((slider) => {
    slider.addEventListener('input', updateColor);
});

copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(hexEl.textContent).then(() => {
        statusEl.textContent = '복사되었습니다!';
        setTimeout(() => {
            statusEl.textContent = '';
        }, 1500);
    });
});

updateColor();
