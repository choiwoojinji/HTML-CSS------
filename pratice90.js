const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const target = btn.dataset.tab;

        tabButtons.forEach((el) => el.classList.remove('active'));
        tabPanels.forEach((el) => el.classList.remove('active'));

        btn.classList.add('active');
        document.querySelector(`.tab-panel[data-tab="${target}"]`).classList.add('active');
    });
});
