// navbar.js (Auto-Replace Navbar)
document.addEventListener("DOMContentLoaded", function () {
    // 1. Agar page par pehle se koi purana navbar/header hai toh use hata dein
    document.querySelectorAll("nav, .navbar, header").forEach(el => el.remove());

    // 2. Naya common Navbar HTML (Apne asli links aur naam yahan check kar lein)
    const navbarHTML = `
    <nav class="navbar">
        <div class="nav-container">
            <a href="index.html" class="logo">
                <i class="fas fa-om"></i>
                <span>Aapka Brand Name</span>
            </a>

            <div class="mobile-menu" id="mobile-menu-btn">
                <i class="fas fa-bars"></i>
            </div>

            <ul class="nav-menu" id="nav-menu">
                <li><a href="index.html" class="nav-link">Home</a></li>
                <li><a href="puja.html" class="nav-link">Puja</a></li>
                <li><a href="pandits.html" class="nav-link">Pandits</a></li>
                <li><a href="samagri.html" class="nav-link">Samagri</a></li>

                <li class="dropdown">
                    <span class="nav-link dropbtn">More <i class="fas fa-chevron-down"></i></span>
                    <div class="dropdown-content">
                        <a href="shastra-training.html"><i class="fas fa-book"></i> Shastra Training</a>
                        <a href="vaidik-anubhav.html"><i class="fas fa-om"></i> Vaidik Anubhav Kendra</a>
                        <a href="puja-tools.html"><i class="fas fa-tools"></i> Vedic Puja Tools</a>
                        <a href="gallery.html"><i class="fas fa-images"></i> Gallery</a>
                    </div>
                </li>

                <li class="nav-naamin-wrap">
                    <a href="https://www.naamin.com" target="_blank" class="nav-naamin-btn">
                        Naamin.com
                    </a>
                </li>
            </ul>
        </div>
    </nav>
    `;

    // 3. Body ke sabse upar automatically navbar laga dein
    document.body.insertAdjacentHTML("afterbegin", navbarHTML);

    // 4. Mobile menu toggle
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const navMenu = document.getElementById("nav-menu");
    if (mobileBtn && navMenu) {
        mobileBtn.addEventListener("click", () => {
            navMenu.classList.toggle("active");
        });
    }

    // 5. Current page ko active highlight karein
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-link, .dropdown-content a").forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });
});
