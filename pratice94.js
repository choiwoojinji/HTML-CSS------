const stars = document.querySelectorAll('.star');
const ratingText = document.getElementById('rating-text');
let selectedValue = 0;

function highlight(value) {
    stars.forEach((star) => {
        star.classList.toggle('hover', Number(star.dataset.value) <= value);
    });
}

stars.forEach((star) => {
    const value = Number(star.dataset.value);

    star.addEventListener('mouseenter', () => highlight(value));

    star.addEventListener('click', () => {
        selectedValue = value;
        stars.forEach((s) => {
            s.classList.toggle('selected', Number(s.dataset.value) <= selectedValue);
        });
        ratingText.textContent = `${selectedValue}점을 선택하셨습니다.`;
    });
});

document.getElementById('rating').addEventListener('mouseleave', () => {
    highlight(selectedValue);
});
