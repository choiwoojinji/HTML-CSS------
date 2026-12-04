const toastButtons = document.querySelectorAll('.toast-btn');
const toastContainer = document.querySelector('.toast-container');

const messages = {
    success: '성공적으로 처리되었습니다.',
    error: '문제가 발생했습니다.',
    info: '참고할 정보가 있습니다.',
};

function showToast(type) {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = messages[type];

    toastContainer.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

toastButtons.forEach((btn) => {
    btn.addEventListener('click', () => showToast(btn.dataset.type));
});
