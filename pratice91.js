const copyBtn = document.querySelector('.copy-btn');
const copyText = document.querySelector('.copy-text');

copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(copyText.textContent).then(() => {
        copyBtn.textContent = '복사됨!';
        copyBtn.classList.add('copied');

        setTimeout(() => {
            copyBtn.textContent = '복사';
            copyBtn.classList.remove('copied');
        }, 1500);
    });
});
