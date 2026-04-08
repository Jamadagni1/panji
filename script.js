/* ===== DOM READY ===== */
document.addEventListener("DOMContentLoaded", () => {

    /* ===== NAVBAR SCROLL EFFECT ===== */
    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 60) {
            navbar.classList.add("nav-scrolled");
        } else {
            navbar.classList.remove("nav-scrolled");
        }
    });


    /* ===== SEARCH FUNCTION ===== */
    const searchBtn = document.querySelector(".nav-search button");
    const searchInput = document.querySelector(".nav-search input");

    searchBtn.addEventListener("click", handleSearch);

    searchInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") handleSearch();
    });

    function handleSearch() {
        const query = searchInput.value.trim();

        if (!query) {
            showToast("Please enter a puja/service name");
            return;
        }

        // Replace this with real API later
        showToast(`Searching for: ${query}`);
    }


    /* ===== SIMPLE TOAST SYSTEM ===== */
    function showToast(message) {
        let toast = document.createElement("div");
        toast.className = "toast";
        toast.innerText = message;

        document.body.appendChild(toast);

        setTimeout(() => {
            toast.classList.add("show");
        }, 100);

        setTimeout(() => {
            toast.remove();
        }, 3000);
    }


    /* ===== OPTIONAL SLIDER (SAFE) ===== */
    const slides = document.querySelectorAll(".slide");
    let currentSlide = 0;

    if (slides.length > 0) {
        slides[0].classList.add("active");

        setInterval(() => {
            slides[currentSlide].classList.remove("active");
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add("active");
        }, 5000);
    }

});
