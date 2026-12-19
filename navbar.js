// navbar.js - Common Navbar for Home & All Sub-pages
document.addEventListener("DOMContentLoaded", function () {
    // 1. Page par pehle se maujood purane navbar/header ko hatayein
    document.querySelectorAll("nav, .navbar, header").forEach(el => el.remove());

    // 2. Common Navbar HTML (Panditji Seva)
    const navbarHTML = `
    <nav class="navbar">
        <div class="nav-container">
            <a href="index.html" class="logo">
                <i class="fas fa-om"></i>
                <span class="brand-name">पंडितजी सेवा</span>
            </a>

            <div class="mobile-menu" id="mobile-menu-btn">
                <i class="fas fa-bars"></i>
            </div>

            <ul class="nav-menu" id="nav-menu">
                <li><a href="index.html" class="nav-link">होम</a></li>
                <li><a href="index.html#puja" class="nav-link">पूजा सेवाएं</a></li>
                <li><a href="index.html#sanskaar" class="nav-link">संस्कार</a></li>
                <li><a href="index.html#pandits" class="nav-link">पंडित जी</a></li>
                <li><a href="index.html#samagri" class="nav-link">पूजा सामग्री</a></li>
                <li><a href="index.html#booking" class="nav-link">बुकिंग</a></li>

                <!-- More Dropdown -->
                <li class="dropdown">
                    <span class="nav-link dropbtn">
                        More <i class="fas fa-chevron-down"></i>
                    </span>
                    <div class="dropdown-content">
                        <a href="shastra-training.html"><i class="fas fa-book-open"></i> शास्त्र प्रशिक्षण (Shastra Training)</a>
                        <a href="vaidik-anubhav.html"><i class="fas fa-om"></i> वैदिक अनुभव केंद्र</a>
                        <a href="puja-tools.html"><i class="fas fa-tools"></i> वैदिक पूजा टूल्स</a>
                        <a href="gallery.html"><i class="fas fa-images"></i> फोटो गैलरी</a>
                        <a href="naamin.html"><i class="fas fa-sparkles"></i> नामिन् (Naamin) सेवा</a>
                    </div>
                </li>

                <!-- Language Selector -->
                <li class="lang-item lang-selector">
                    <div class="lang-current" id="lang-current">
                        <i class="fas fa-globe"></i> <span>हिंदी</span> <i class="fas fa-chevron-down"></i>
                    </div>
                    <ul class="lang-dropdown" id="lang-dropdown">
                        <li data-lang="hi">हिंदी (HI)</li>
                        <li data-lang="en">English (EN)</li>
                    </ul>
                </li>

                <!-- Naamin CTA Button -->
                <li class="nav-naamin-wrap">
                    <a href="naamin.html" class="nav-naamin-btn" data-tooltip="शिशु व ब्रांड नामकरण">
                        <i class="fas fa-sparkles"></i> Naamin
                    </a>
                </li>
            </ul>
        </div>
    </nav>
    `;

    // 3. Body ke sabse upar navbar inject karein
    document.body.insertAdjacentHTML("afterbegin", navbarHTML);

    // 4. Mobile Menu Toggle
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const navMenu = document.getElementById("nav-menu");
    if (mobileBtn && navMenu) {
        mobileBtn.addEventListener("click", function () {
            navMenu.classList.toggle("active");
        });
    }

    // 5. Language Dropdown Toggle (Click Support)
    const langCurrent = document.getElementById("lang-current");
    const langDropdown = document.getElementById("lang-dropdown");
    if (langCurrent && langDropdown) {
        langCurrent.addEventListener("click", function (e) {
            e.stopPropagation();
            langDropdown.classList.toggle("active");
        });

        langDropdown.querySelectorAll("li").forEach(item => {
            item.addEventListener("click", function () {
                const selectedText = this.getAttribute("data-lang") === "en" ? "English" : "हिंदी";
                langCurrent.querySelector("span").textContent = selectedText;
                langDropdown.classList.remove("active");
            });
        });

        document.addEventListener("click", function () {
            langDropdown.classList.remove("active");
        });
    }

    // 6. Current Page ko Active Highlight Karein
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-link, .dropdown-content a").forEach(link => {
        const href = link.getAttribute("href");
        if (href === currentPage) {
            link.classList.add("active");
        }
    });
});
