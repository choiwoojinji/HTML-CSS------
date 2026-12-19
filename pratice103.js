const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobile-nav');
const overlay = document.getElementById('overlay');

function closeMenu() {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
    overlay.classList.remove('open');
}

function toggleMenu() {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
    overlay.classList.toggle('open');
}

hamburger.addEventListener('click', toggleMenu);
overlay.addEventListener('click', closeMenu);

mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
});
