/* =========================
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
