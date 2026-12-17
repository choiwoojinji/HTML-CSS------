const starsContainer = document.getElementById('rating-stars');
const stars = Array.from(starsContainer.querySelectorAll('.star'));
const label = document.getElementById('rating-label');

let selectedRating = 0;

const messages = {
    1: '별로예요',
    2: '그저 그래요',
    3: '보통이에요',
    4: '좋아요',
    5: '최고예요!',
};

function highlight(rating, className) {
    stars.forEach((star) => {
        const value = Number(star.dataset.value);
        star.classList.toggle(className, value <= rating);
    });
}

stars.forEach((star) => {
    const value = Number(star.dataset.value);

    star.addEventListener('mouseenter', () => {
        highlight(value, 'hover');
    });

    star.addEventListener('mouseleave', () => {
        highlight(0, 'hover');
    });

    star.addEventListener('click', () => {
        selectedRating = value;
        highlight(selectedRating, 'selected');
        label.textContent = `${selectedRating}점 - ${messages[selectedRating]}`;
    });
});
