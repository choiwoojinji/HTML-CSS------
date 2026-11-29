const stars = document.querySelectorAll('.star');
const resultText = document.querySelector('.rating-result');
let selectedValue = 0;

const highlightStars = (value, className) => {
    stars.forEach((star) => {
        star.classList.toggle(className, Number(star.dataset.value) <= value);
    });
};

stars.forEach((star) => {
    star.addEventListener('mouseenter', () => {
        highlightStars(Number(star.dataset.value), 'hover');
    });

    star.addEventListener('mouseleave', () => {
        highlightStars(0, 'hover');
    });

    star.addEventListener('click', () => {
        selectedValue = Number(star.dataset.value);
        highlightStars(selectedValue, 'selected');
        resultText.textContent = `선택한 평점: ${selectedValue}점`;
    });
});
