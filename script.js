// SIMPLE PROFESSIONAL SLIDER LOGIC
const slides = document.querySelectorAll('.slide');
let current = 0;

function showNextSlide() {
    // Purani slide se active class hatao
    slides[current].classList.remove('active');
    
    // Agla index (agar aakhri hai toh wapas 0)
    current = (current + 1) % slides.length;
    
    // Nayi slide pe active class lagao
    slides[current].classList.add('active');
}

// Har 5 second mein image badalna
if (slides.length > 0) {
    setInterval(showNextSlide, 5000);
}

// Navbar Shadow on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
    }
});// ================= INIT =================
document.addEventListener('DOMContentLoaded', () => {

    initAOS();
    initNavbar();
    initSlider();
    initSearch();

});


// ================= AOS =================
function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            easing: 'ease-in-out'
        });
    }
}


// ================= NAVBAR =================
function initNavbar() {
    const nav = document.getElementById('navbar');

    let lastScroll = 0;

    window.addEventListener('scroll', throttle(() => {
        let currentScroll = window.scrollY;

        // Add scroll class
        if (currentScroll > 80) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }, 100));
}


// ================= SLIDER =================
function initSlider() {
    const slides = document.querySelectorAll('.slide');

    if (slides.length === 0) return;

    let current = 0;
    let interval;

    const changeSlide = () => {
        slides[current].classList.remove('active');

        current = (current + 1) % slides.length;

        slides[current].classList.add('active');
    };

    // Start slider
    interval = setInterval(changeSlide, 6000);

    // Pause on hover (desktop premium feel)
    const hero = document.querySelector('.hero');

    hero.addEventListener('mouseenter', () => {
        clearInterval(interval);
    });

    hero.addEventListener('mouseleave', () => {
        interval = setInterval(changeSlide, 6000);
    });

    // Mobile swipe support
    let startX = 0;

    hero.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
    });

    hero.addEventListener('touchend', (e) => {
        let endX = e.changedTouches[0].clientX;

        if (startX - endX > 50) {
            changeSlide(); // swipe left
        } else if (endX - startX > 50) {
            slides[current].classList.remove('active');
            current = (current - 1 + slides.length) % slides.length;
            slides[current].classList.add('active');
        }
    });
}


// ================= SEARCH =================
function initSearch() {
    const input = document.getElementById('searchInput');
    const button = document.querySelector('.search-container button');

    if (!input || !button) return;

    const handleSearch = () => {
        const value = input.value.trim();

        if (!value) {
            showToast("Please enter a service 🙏");
            return;
        }

        showToast(`Searching for "${value}" 🔍`);

        // Future API integration yaha hoga
        console.log("Search query:", value);
    };

    button.addEventListener('click', handleSearch);

    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
}


// ================= TOAST (UI FEEDBACK) =================
function showToast(message) {
    const toast = document.createElement('div');
    toast.innerText = message;

    toast.style.position = 'fixed';
    toast.style.bottom = '30px';
    toast.style.left = '50%';
    toast.style.transform = 'translateX(-50%)';
    toast.style.background = '#FF8C00';
    toast.style.color = '#fff';
    toast.style.padding = '12px 25px';
    toast.style.borderRadius = '50px';
    toast.style.fontSize = '14px';
    toast.style.zIndex = '9999';
    toast.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)';

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = '0.5s';
    }, 2000);

    setTimeout(() => {
        toast.remove();
    }, 2500);
}


// ================= PERFORMANCE UTILITY =================
function throttle(func, limit) {
    let lastFunc;
    let lastRan;

    return function () {
        const context = this;
        const args = arguments;

        if (!lastRan) {
            func.apply(context, args);
            lastRan = Date.now();
        } else {
            clearTimeout(lastFunc);
            lastFunc = setTimeout(function () {
                if ((Date.now() - lastRan) >= limit) {
                    func.apply(context, args);
                    lastRan = Date.now();
                }
            }, limit - (Date.now() - lastRan));
        }
    };
}
