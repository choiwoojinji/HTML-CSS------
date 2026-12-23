const palette = document.getElementById('palette');
const generateBtn = document.getElementById('generateBtn');
const toast = document.getElementById('toast');

const SWATCH_COUNT = 5;
let toastTimer = null;

function randomHex() {
    const value = Math.floor(Math.random() * 0xffffff);
    return '#' + value.toString(16).padStart(6, '0');
}

function showToast(text) {
    toast.textContent = text;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.textContent = '';
    }, 1500);
}

function copyHex(hex) {
    navigator.clipboard.writeText(hex)
        .then(() => showToast(`${hex} 복사됨!`))
        .catch(() => showToast('복사에 실패했어요.'));
}

function renderPalette() {
    palette.innerHTML = '';
    for (let i = 0; i < SWATCH_COUNT; i++) {
        const hex = randomHex();
        const swatch = document.createElement('div');
        swatch.className = 'swatch';
        swatch.style.backgroundColor = hex;
        swatch.innerHTML = `<span>${hex}</span>`;
        swatch.addEventListener('click', () => copyHex(hex));
        palette.appendChild(swatch);
    }
}

generateBtn.addEventListener('click', renderPalette);

renderPalette();
