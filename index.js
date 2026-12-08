document.addEventListener('DOMContentLoaded', function() {
    const burger = document.querySelector('.burger');
    const navbar = document.querySelector('.navbar');
    const navItems = document.querySelector('.items');

    const setMenuOpen = (isOpen) => {
        navbar.classList.toggle('h-class', !isOpen);
        navItems.classList.toggle('v-class', !isOpen);
        burger.setAttribute('aria-expanded', String(isOpen));
        burger.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    };

    burger.addEventListener('click', () => {
        setMenuOpen(burger.getAttribute('aria-expanded') !== 'true');
    });

    const navLinks = document.querySelectorAll('.navbar li a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            setMenuOpen(false);
        });
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
            setMenuOpen(false);
            burger.focus();
        }
    });
});
