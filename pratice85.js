const textarea = document.querySelector('.counter-text');
const countLabel = document.querySelector('.counter-count');
const maxLength = Number(textarea.getAttribute('maxlength'));

textarea.addEventListener('input', () => {
    const length = textarea.value.length;
    countLabel.textContent = length;

    countLabel.classList.toggle('warning', length >= maxLength * 0.8 && length < maxLength);
    countLabel.classList.toggle('full', length >= maxLength);
});
