const board = document.getElementById('board');
const ctx = board.getContext('2d');
const colorDots = document.querySelectorAll('.color-dot');
const brushSize = document.getElementById('brushSize');
const eraserBtn = document.getElementById('eraserBtn');
const clearBtn = document.getElementById('clearBtn');

let currentColor = '#ffffff';
let isErasing = false;
let isDrawing = false;
let lastX = 0;
let lastY = 0;

ctx.fillStyle = '#0f0f1f';
ctx.fillRect(0, 0, board.width, board.height);

colorDots[0].classList.add('active');

function getPos(e) {
    const rect = board.getBoundingClientRect();
    const point = e.touches ? e.touches[0] : e;
    return {
        x: (point.clientX - rect.left) * (board.width / rect.width),
        y: (point.clientY - rect.top) * (board.height / rect.height),
    };
}

function startDraw(e) {
    isDrawing = true;
    const pos = getPos(e);
    lastX = pos.x;
    lastY = pos.y;
}

function draw(e) {
    if (!isDrawing) return;
    const pos = getPos(e);

    ctx.strokeStyle = isErasing ? '#0f0f1f' : currentColor;
    ctx.lineWidth = brushSize.value;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();

    lastX = pos.x;
    lastY = pos.y;
}

function stopDraw() {
    isDrawing = false;
}

board.addEventListener('mousedown', startDraw);
board.addEventListener('mousemove', draw);
window.addEventListener('mouseup', stopDraw);

board.addEventListener('touchstart', startDraw);
board.addEventListener('touchmove', draw);
window.addEventListener('touchend', stopDraw);

colorDots.forEach((dot) => {
    dot.addEventListener('click', () => {
        currentColor = dot.dataset.color;
        isErasing = false;
        eraserBtn.classList.remove('active');
        colorDots.forEach((d) => d.classList.remove('active'));
        dot.classList.add('active');
    });
});

eraserBtn.addEventListener('click', () => {
    isErasing = !isErasing;
    eraserBtn.classList.toggle('active', isErasing);
});

clearBtn.addEventListener('click', () => {
    ctx.fillStyle = '#0f0f1f';
    ctx.fillRect(0, 0, board.width, board.height);
});
