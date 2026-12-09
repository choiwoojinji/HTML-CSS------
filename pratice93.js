const headers = document.querySelectorAll('.accordion-header');

headers.forEach((header) => {
    header.addEventListener('click', () => {
        const body = header.nextElementSibling;
        const isOpen = body.classList.contains('open');

        headers.forEach((h) => {
            h.classList.remove('active');
            h.nextElementSibling.classList.remove('open');
        });

        if (!isOpen) {
            header.classList.add('active');
            body.classList.add('open');
        }
    });
});
