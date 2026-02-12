// Smooth scroll pour navigation
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Message formulaire contact
const form = document.querySelector('.contact-form');
form.addEventListener('submit', e => {
    e.preventDefault();
    alert('Merci pour votre message ! Nous vous répondrons bientôt.');
    form.reset();
});
