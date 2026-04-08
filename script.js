document.addEventListener('DOMContentLoaded', () => {
    // AOS Init
    AOS.init({ duration: 1000, once: true });

    // Navbar Scroll
    const nav = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
    });

    // Slider
    const slides = document.querySelectorAll('.slide');
    let current = 0;
    if (slides.length > 0) {
        setInterval(() => {
            slides[current].classList.remove('active');
            current = (current + 1) % slides.length;
            slides[current].classList.add('active');
        }, 7000); // 7 Seconds for slow smooth feel
    }
});
