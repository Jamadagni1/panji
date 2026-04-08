document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Scroll Animations
    AOS.init({ duration: 1000, once: true });

    // 2. Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        if (window.scrollY > 80) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
    });

    // 3. Ultra-Smooth Ken Burns Slider
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;

    function startSlider() {
        setInterval(() => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, 7000);
    }

    if (slides.length > 0) startSlider();

    // 4. Smooth Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});// [पिछली वाली पूरी script.js यहाँ रहेगी, बस ये 2-3 फंक्शन नीचे चेक कर लें]

function toggleAccordion(e, el) { 
    e.stopPropagation(); 
    const item = el.parentElement;
    item.classList.toggle("active");
    
    // Smooth Height Animation
    const desc = item.querySelector('.sutra-desc');
    if (item.classList.contains("active")) {
        desc.style.maxHeight = desc.scrollHeight + "px";
        desc.style.opacity = "1";
    } else {
        desc.style.maxHeight = "0";
        desc.style.opacity = "0";
    }
}

// बाकी इंजन और लोडिंग का पूरा कोड पिछले मैसेज वाला ही रखें।/**
 * PANDIT SEVA - PROFESSIONAL MARKETPLACE SCRIPT
 * Features: Ken Burns Slider, Real-time Search, AOS, Navbar FX
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. --- PREMIUM HERO SLIDER (Ken Burns Effect) ---
    const slides = document.querySelectorAll('.slide');
    let currentSlideIndex = 0;
    const slideInterval = 6000; // 6 Seconds

    function nextSlide() {
        if (slides.length === 0) return;
        
        // Remove active from current
        slides[currentSlideIndex].classList.remove('active');
        
        // Calculate next index
        currentSlideIndex = (currentSlideIndex + 1) % slides.length;
        
        // Add active to next
        slides[currentSlideIndex].classList.add('active');
    }

    // Shuru karo slider
    if (slides.length > 0) {
        setInterval(nextSlide, slideInterval);
    }


    // 2. --- REAL-TIME MARKETPLACE SEARCH ---
    const searchInput = document.getElementById('searchInput');
    
    // Check agar element exists karta hai
    if (searchInput) {
        searchInput.addEventListener('keyup', () => {
            const filterValue = searchInput.value.toLowerCase();
            const expertCards = document.querySelectorAll('.pandit-card');

            expertCards.forEach(card => {
                // Card ka attribute check karein (Marriage, Namkaran etc)
                const serviceTitle = card.getAttribute('data-title').toLowerCase();
                const panditName = card.querySelector('h3').innerText.toLowerCase();

                if (serviceTitle.includes(filterValue) || panditName.includes(filterValue)) {
                    card.style.display = "block";
                    card.style.animation = "fadeIn 0.5s ease forwards";
                } else {
                    card.style.display = "none";
                }
            });
        });
    }


    // 3. --- NAVBAR SCROLL EFFECT ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.background = "rgba(9, 10, 15, 0.98)";
            navbar.style.padding = "10px 8%";
        } else {
            navbar.style.background = "rgba(9, 10, 15, 0.95)";
            navbar.style.padding = "15px 8%";
        }
    });

});

// FadeIn Animation for Search Results
const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}`;
document.head.appendChild(style);/* =========================
   DOM READY
========================= */
document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       NAVBAR SCROLL EFFECT
    ========================= */
    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {
        navbar.classList.toggle("nav-scrolled", window.scrollY > 50);
    });


    /* =========================
       SMOOTH SCROLL
    ========================= */
    document.querySelectorAll("a[href^='#']").forEach(link => {
        link.addEventListener("click", function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                target.scrollIntoView({ behavior: "smooth" });
            }
        });
    });


    /* =========================
       HERO IMAGE SLIDER
    ========================= */
    const heroImages = [
        "https://images.unsplash.com/photo-1608976328267-e673d3ec06ce",
        "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8",
        "https://images.unsplash.com/photo-1614092192294-8448131139d9"
    ];

    const heroImage = document.querySelector(".hero-image img");
    let currentImage = 0;

    if (heroImage) {
        setInterval(() => {
            currentImage = (currentImage + 1) % heroImages.length;

            heroImage.style.opacity = 0;

            setTimeout(() => {
                heroImage.src = heroImages[currentImage] + "?auto=format&fit=crop&w=800&q=80";
                heroImage.style.opacity = 1;
            }, 400);

        }, 4000);
    }


    /* =========================
       SCROLL ANIMATION (Reveal)
    ========================= */
    const revealElements = document.querySelectorAll(".reveal");

    function revealOnScroll() {
        const windowHeight = window.innerHeight;

        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;

            if (elementTop < windowHeight - 80) {
                el.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();


    /* =========================
       COUNTER ANIMATION
    ========================= */
    const counters = document.querySelectorAll(".counter");

    counters.forEach(counter => {
        counter.innerText = "0";

        const updateCounter = () => {
            const target = +counter.getAttribute("data-target");
            const count = +counter.innerText;

            const increment = target / 100;

            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(updateCounter, 20);
            } else {
                counter.innerText = target;
            }
        };

        updateCounter();
    });


    /* =========================
       SEARCH FILTER (REAL)
    ========================= */
    const searchInput = document.querySelector(".nav-search input");
    const cards = document.querySelectorAll(".s-card");

    searchInput.addEventListener("input", () => {
        const value = searchInput.value.toLowerCase();

        cards.forEach(card => {
            const text = card.innerText.toLowerCase();

            card.style.display = text.includes(value) ? "block" : "none";
        });
    });


    /* =========================
       BUTTON RIPPLE EFFECT
    ========================= */
    document.querySelectorAll("button, .btn-main").forEach(btn => {
        btn.addEventListener("click", function(e) {
            const circle = document.createElement("span");
            circle.classList.add("ripple");

            const rect = btn.getBoundingClientRect();
            circle.style.left = e.clientX - rect.left + "px";
            circle.style.top = e.clientY - rect.top + "px";

            this.appendChild(circle);

            setTimeout(() => circle.remove(), 600);
        });
    });

});
