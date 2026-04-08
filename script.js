document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize AOS (Animate on Scroll)
    if (typeof AOS !== 'undefined') {
        AOS.init({ duration: 1000, once: true });
    }

    // 2. Ken Burns Slider Logic
    const slides = document.querySelectorAll('.slide');
    let current = 0;

    if (slides.length > 0) {
        function playSlider() {
            slides[current].classList.remove('active');
            current = (current + 1) % slides.length;
            slides[current].classList.add('active');
        }
        setInterval(playSlider, 6000); // 6 Seconds for a premium feel
    }

    // 3. Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            nav.style.padding = "10px 0";
        } else {
            nav.style.padding = "20px 0";
        }
    });
});
