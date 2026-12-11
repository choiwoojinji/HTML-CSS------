const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const target = btn.dataset.tab;

        tabButtons.forEach((b) => b.classList.toggle('active', b === btn));
        tabPanels.forEach((panel) => {
            panel.classList.toggle('active', panel.dataset.panel === target);
        });
    });
});
