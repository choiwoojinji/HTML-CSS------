const openBtn = document.querySelector('.open-modal-btn');
const closeBtn = document.querySelector('.modal-close-btn');
const confirmBtn = document.querySelector('.modal-confirm-btn');
const overlay = document.querySelector('.modal-overlay');

function openModal() {
    overlay.classList.add('active');
}

function closeModal() {
    overlay.classList.remove('active');
}

openBtn.addEventListener('click', openModal);
closeBtn.addEventListener('click', closeModal);
confirmBtn.addEventListener('click', closeModal);

overlay.addEventListener('click', (event) => {
    if (event.target === overlay) {
        closeModal();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && overlay.classList.contains('active')) {
        closeModal();
    }
});
