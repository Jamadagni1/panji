// 1. Translation Data
const translations = {
    hi: {
        nav_home: "होम",
        nav_services: "सेवाएं",
        nav_pandits: "पंडित",
        nav_more: "अधिक",
        nav_booking: "बुकिंग",
        // More Dropdown (7 Items)
        more_naamin: "नामिन् (Naamin) सेवा",
        more_shastra: "शास्त्र प्रशिक्षण",
        more_panchang: "पंचांग 2026",
        more_horoscope: "राशिफल",
        more_astrology: "ज्योतिष परामर्श",
        more_books: "धर्म ग्रंथ",
        more_gallery: "गैलरी",
        // Hero Section
        hero_h1: "शुद्ध <span>वैदिक</span> पूजा<br>अनुष्ठान सेवा",
        hero_p: "प्रमाणित ब्राह्मणों द्वारा घर पर या लाइव पूजा।<br>25+ वर्ष अनुभव | 1 घंटे में दिल्ली NCR",
        stat_pooja: "सफल पूजा",
        stat_pandits: "पंडित जी",
        stat_rating: "⭐ रेटिंग",
        btn_book: "अभी बुक करें",
        btn_call: "कॉल करें",
        // 16 Sanskaars
        services_title: "षोडश (16) संस्कार",
        services_subtitle: "गर्भाधान से अंत्येष्टि तक, हम आपके हर धार्मिक अनुष्ठान के लिए अनुभवी पंडित उपलब्ध कराते हैं।",
        s: ["गर्भाधान", "पुंसवन", "सीमन्तोन्नयन", "जातकर्म", "नामकरण", "निष्क्रमण", "अन्नप्राशन", "चूड़ाकर्म", "कर्णवेध", "यज्ञोपवीत", "वेदारंभ", "केशान्त", "समावर्तन", "विवाह", "वानप्रस्थ", "अंत्येष्टि"],
        // Form & Footer
        booking_title: "2 मिनट में बुकिंग",
        form_name: "पूरा नाम",
        form_phone: "मोबाइल नंबर",
        form_select: "पूजा प्रकार चुनें",
        form_btn: "WhatsApp पर भेजें",
        footer_p: "हमारा उद्देश्य शुद्ध वैदिक रीति-रिवाज और पूर्ण निष्ठा के साथ आपके घर में सकारात्मक ऊर्जा का संचार करना है।",
        footer_links_title: "त्वरित लिंक",
        footer_contact_title: "संपर्क करें"
    },
    en: {
        nav_home: "Home",
        nav_services: "Services",
        nav_pandits: "Pandits",
        nav_more: "More",
        nav_booking: "Booking",
        // More Dropdown (7 Items)
        more_naamin: "Naamin Service",
        more_shastra: "Shastra Training",
        more_panchang: "Panchang 2026",
        more_horoscope: "Horoscope",
        more_astrology: "Astrology",
        more_books: "Sacred Books",
        more_gallery: "Gallery",
        // Hero Section
        hero_h1: "Pure <span>Vedic</span> Pooja<br>Ritual Services",
        hero_p: "Live or at-home Pooja by certified Brahmins.<br>25+ Years Experience | Delhi NCR",
        stat_pooja: "Successful Poojas",
        stat_pandits: "Pandit Ji",
        stat_rating: "⭐ Rating",
        btn_book: "Book Now",
        btn_call: "Call Now",
        // 16 Sanskaars
        services_title: "The 16 Vedic Sanskaars",
        services_subtitle: "From birth to the final journey, we provide expert Pandits for all 16 sacred rituals.",
        s: ["Garbhadhan", "Punsavan", "Simantonnayan", "Jatkarma", "Namkaran", "Nishkraman", "Annaprasan", "Chudakarma", "Karnavedh", "Yagyopaveet", "Vedarambh", "Keshant", "Samavartan", "Vivah", "Vanaprastha", "Antyesti"],
        // Form & Footer
        booking_title: "Book in 2 Minutes",
        form_name: "Full Name",
        form_phone: "Mobile Number",
        form_select: "Select Pooja Type",
        form_btn: "Send on WhatsApp",
        footer_p: "Our aim is to bring positive energy to your home through pure Vedic rituals and full devotion.",
        footer_links_title: "Quick Links",
        footer_contact_title: "Contact Us"
    }
};

// 2. Language Switch Logic
function changeLang(lang) {
    const data = translations[lang];
    const currentLangText = document.querySelector('.lang-current span');
    currentLangText.textContent = (lang === 'hi') ? 'हिन्दी' : 'English';

    // Navbar Links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks[0].textContent = data.nav_home;
    navLinks[1].textContent = data.nav_services;
    navLinks[2].textContent = data.nav_pandits;
    
    // Dropdown 'More' Button
    document.querySelector('.dropbtn').innerHTML = `${data.nav_more} <i class="fas fa-chevron-down"></i>`;
    
    // Dropdown Content Links (Updated for all 7 items exactly as in HTML)
    const moreLinks = document.querySelectorAll('.dropdown-content a');
    if(moreLinks.length >= 7) {
        moreLinks[0].innerHTML = `<i class="fas fa-baby"></i> ${data.more_naamin}`;
        moreLinks[1].innerHTML = `<i class="fas fa-om"></i> ${data.more_shastra}`;
        moreLinks[2].innerHTML = `<i class="fas fa-calendar-alt"></i> ${data.more_panchang}`;
        moreLinks[3].innerHTML = `<i class="fas fa-star"></i> ${data.more_horoscope}`;
        moreLinks[4].innerHTML = `<i class="fas fa-gem"></i> ${data.more_astrology}`;
        moreLinks[5].innerHTML = `<i class="fas fa-book-open"></i> ${data.more_books}`;
        moreLinks[6].innerHTML = `<i class="fas fa-images"></i> ${data.more_gallery}`;
    }

    // Booking Nav Link
    const bookingLink = Array.from(document.querySelectorAll('.nav-link')).find(el => el.getAttribute('onclick')?.includes('booking'));
    if(bookingLink) bookingLink.textContent = data.nav_booking;

    // Hero Section
    const heroH1 = document.querySelector('.hero-content h1');
    if(heroH1) heroH1.innerHTML = data.hero_h1;
    const heroP = document.querySelector('.hero-content p');
    if(heroP) heroP.innerHTML = data.hero_p;
    
    const statsLabels = document.querySelectorAll('.stat-label');
    if(statsLabels.length >= 3) {
        statsLabels[0].textContent = data.stat_pooja;
        statsLabels[1].textContent = data.stat_pandits;
        statsLabels[2].textContent = data.stat_rating;
    }

    const ctaPrimary = document.querySelector('.cta-primary');
    if(ctaPrimary) ctaPrimary.innerHTML = `<i class="fab fa-whatsapp"></i> ${data.btn_book}`;
    const ctaSecondary = document.querySelector('.cta-secondary');
    if(ctaSecondary) ctaSecondary.innerHTML = `<i class="fas fa-phone"></i> ${data.btn_call}`;

    // 16 Sanskaar Update
    const secTitle = document.querySelector('#services .section-title');
    if(secTitle) secTitle.textContent = data.services_title;
    const secSubtitle = document.querySelector('#services .section-subtitle');
    if(secSubtitle) secSubtitle.textContent = data.services_subtitle;
    
    const sanskaarCards = document.querySelectorAll('.sanskaar-card h3');
    sanskaarCards.forEach((h3, index) => {
        if(data.s[index]) h3.textContent = data.s[index];
    });

    // Booking Form
    const bookTitle = document.querySelector('#booking .section-title');
    if(bookTitle) bookTitle.textContent = data.booking_title;
    
    const nameInput = document.querySelector('input[name="fullName"]');
    if(nameInput) nameInput.placeholder = data.form_name;
    
    const phoneInput = document.querySelector('input[name="phone"]');
    if(phoneInput) phoneInput.placeholder = data.form_phone;
    
    const poojaSelect = document.querySelector('select[name="poojaType"] option:first-child');
    if(poojaSelect) poojaSelect.textContent = data.form_select;
    
    const submitBtn = document.querySelector('#bookingForm .book-btn');
    if(submitBtn) submitBtn.innerHTML = `<i class="fab fa-whatsapp"></i> ${data.form_btn}`;

    // Footer
    const footerP = document.querySelector('.footer-brand p');
    if(footerP) footerP.textContent = data.footer_p;
    
    const footerLinksTitle = document.querySelector('.footer-links h3');
    if(footerLinksTitle) footerLinksTitle.textContent = data.footer_links_title;
    
    const footerContactTitle = document.querySelector('.footer-contact h3');
    if(footerContactTitle) footerContactTitle.textContent = data.footer_contact_title;

    const dropdownMenu = document.getElementById('langDropdown');
    if(dropdownMenu) dropdownMenu.classList.remove('active');
}

// 3. UI Helper Functions
function toggleLang(event) {
    if(event) event.stopPropagation(); // यह क्लिक को ब्लॉक होने से रोकेगा
    const dropdown = document.getElementById('langDropdown');
    if(dropdown) dropdown.classList.toggle('active');
}
const initParticles = () => {
    const canvas = document.getElementById('particles');
    if(!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h, particles = [];

    const setCanvasSize = () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    };

    const createParticles = () => {
        particles = [];
        for(let i = 0; i < 100; i++) {
            particles.push({
                x: Math.random() * w,
                y: Math.random() * h,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1
            });
        }
    };

    const draw = () => {
        ctx.clearRect(0, 0, w, h);
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(253, 203, 110, ${Math.random() * 0.3 + 0.2})`;
            ctx.fill();
            p.x += p.vx; p.y += p.vy;
            if(p.x < 0 || p.x > w) p.vx *= -1;
            if(p.y < 0 || p.y > h) p.vy *= -1;
        });
        requestAnimationFrame(draw);
    };

    window.addEventListener('resize', setCanvasSize);
    setCanvasSize(); createParticles(); draw();
};

const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if(element) {
        element.scrollIntoView({ behavior: 'smooth' });
        const navMenu = document.getElementById('navMenu');
        if(navMenu) navMenu.classList.remove('active');
    }
};

const toggleMenu = () => {
    const navMenu = document.getElementById('navMenu');
    if(navMenu) navMenu.classList.toggle('active');
};

const animateCounters = () => {
    document.querySelectorAll('.stat-number').forEach(el => {
        const targetStr = el.dataset.target.replace('K', '');
        const isK = el.dataset.target.includes('K');
        const target = parseFloat(targetStr) * (isK ? 1000 : 1);
        let count = 0;
        const increment = target / 50;

        const updateCount = () => {
            if (count < target) {
                count += increment;
                if (el.dataset.target === "4.9") {
                    el.innerText = "4.9";
                } else {
                    el.innerText = Math.ceil(count).toLocaleString();
                }
                setTimeout(updateCount, 30);
            } else {
                el.innerText = el.dataset.target;
            }
        };
        updateCount();
    });
};

// 4. Form Logic
const bookingForm = document.getElementById('bookingForm');
if(bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = this.querySelector('input[name="fullName"]').value;
        const phone = this.querySelector('input[name="phone"]').value;
        const pooja = this.querySelector('select[name="poojaType"]').value;
        const date = this.querySelector('input[type="date"]').value;

        const message = `नमस्ते! मैं पूजा बुक करना चाहता हूँ:\n\n*नाम:* ${name}\n*फोन:* ${phone}\n*पूजा:* ${pooja}\n*तारीख:* ${date}`;
        window.open(`https://wa.me/919876543210?text=${encodeURIComponent(message)}`, '_blank');
    });
}

// 5. Scroll Animations
const observerOptions = { threshold: 0.1 };
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add('revealed');
            if(entry.target.id === 'hero') animateCounters();
        }
    });
}, observerOptions);

window.addEventListener('DOMContentLoaded', () => {
    initParticles();
    document.querySelectorAll('.section').forEach(el => {
        el.classList.add('reveal-init');
        sectionObserver.observe(el);
    });
});

window.addEventListener('click', (e) => {
    if (!e.target.closest('.lang-selector')) {
        const dropdown = document.getElementById('langDropdown');
        if(dropdown) dropdown.classList.remove('active');
    }
});

// Inline Styles for Reveal
document.head.insertAdjacentHTML('beforeend', `
    <style>
        .reveal-init { opacity: 0; transform: translateY(40px); transition: all 0.8s ease-out; }
        .revealed { opacity: 1 !important; transform: translateY(0) !important; }
    </style>
`);// 1. Translation Data
const translations = {
    hi: {
        nav_home: "होम",
        nav_services: "सेवाएं",
        nav_pandits: "पंडित",
        nav_more: "अधिक",
        nav_booking: "बुकिंग",
        // More Dropdown (Naamin Added)
        more_naamin: "नामिन् (Naamin) सेवा",
        more_panchang: "पंचांग 2026",
        more_horoscope: "राशिफल",
        more_astrology: "ज्योतिष परामर्श",
        more_books: "धर्म ग्रंथ",
        more_gallery: "गैलरी",
        // Hero Section
        hero_h1: "शुद्ध <span>वैदिक</span> पूजा<br>अनुष्ठान सेवा",
        hero_p: "प्रमाणित ब्राह्मणों द्वारा घर पर या लाइव पूजा।<br>25+ वर्ष अनुभव | 1 घंटे में दिल्ली NCR",
        stat_pooja: "सफल पूजा",
        stat_pandits: "पंडित जी",
        stat_rating: "⭐ रेटिंग",
        btn_book: "अभी बुक करें",
        btn_call: "कॉल करें",
        // 16 Sanskaars
        services_title: "षोडश (16) संस्कार",
        services_subtitle: "गर्भाधान से अंत्येष्टि तक, हम आपके हर धार्मिक अनुष्ठान के लिए अनुभवी पंडित उपलब्ध कराते हैं।",
        s: ["गर्भाधान", "पुंसवन", "सीमन्तोन्नयन", "जातकर्म", "नामकरण", "निष्क्रमण", "अन्नप्राशन", "चूड़ाकर्म", "कर्णवेध", "यज्ञोपवीत", "वेदारंभ", "केशान्त", "समावर्तन", "विवाह", "वानप्रस्थ", "अंत्येष्टि"],
        // Form & Footer
        booking_title: "2 मिनट में बुकिंग",
        form_name: "पूरा नाम",
        form_phone: "मोबाइल नंबर",
        form_select: "पूजा प्रकार चुनें",
        form_btn: "WhatsApp पर भेजें",
        footer_p: "हमारा उद्देश्य शुद्ध वैदिक रीति-रिवाज और पूर्ण निष्ठा के साथ आपके घर में सकारात्मक ऊर्जा का संचार करना है।",
        footer_links_title: "त्वरित लिंक",
        footer_contact_title: "संपर्क करें"
    },
    en: {
        nav_home: "Home",
        nav_services: "Services",
        nav_pandits: "Pandits",
        nav_more: "More",
        nav_booking: "Booking",
        // More Dropdown (Naamin Added)
        more_naamin: "Naamin Service",
        more_panchang: "Panchang 2026",
        more_horoscope: "Horoscope",
        more_astrology: "Astrology",
        more_books: "Sacred Books",
        more_gallery: "Gallery",
        // Hero Section
        hero_h1: "Pure <span>Vedic</span> Pooja<br>Ritual Services",
        hero_p: "Live or at-home Pooja by certified Brahmins.<br>25+ Years Experience | Delhi NCR",
        stat_pooja: "Successful Poojas",
        stat_pandits: "Pandit Ji",
        stat_rating: "⭐ Rating",
        btn_book: "Book Now",
        btn_call: "Call Now",
        // 16 Sanskaars
        services_title: "The 16 Vedic Sanskaars",
        services_subtitle: "From birth to the final journey, we provide expert Pandits for all 16 sacred rituals.",
        s: ["Garbhadhan", "Punsavan", "Simantonnayan", "Jatkarma", "Namkaran", "Nishkraman", "Annaprasan", "Chudakarma", "Karnavedh", "Yagyopaveet", "Vedarambh", "Keshant", "Samavartan", "Vivah", "Vanaprastha", "Antyesti"],
        // Form & Footer
        booking_title: "Book in 2 Minutes",
        form_name: "Full Name",
        form_phone: "Mobile Number",
        form_select: "Select Pooja Type",
        form_btn: "Send on WhatsApp",
        footer_p: "Our aim is to bring positive energy to your home through pure Vedic rituals and full devotion.",
        footer_links_title: "Quick Links",
        footer_contact_title: "Contact Us"
    }
};

// 2. Language Switch Logic
function changeLang(lang) {
    const data = translations[lang];
    const currentLangText = document.querySelector('.lang-current span');
    currentLangText.textContent = (lang === 'hi') ? 'हिन्दी' : 'English';

    // Navbar Links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks[0].textContent = data.nav_home;
    navLinks[1].textContent = data.nav_services;
    navLinks[2].textContent = data.nav_pandits;
    
    // Dropdown 'More' Button
    document.querySelector('.dropbtn').innerHTML = `${data.nav_more} <i class="fas fa-chevron-down"></i>`;
    
    // Dropdown Content Links (Updated for 6 items including Naamin)
    const moreLinks = document.querySelectorAll('.dropdown-content a');
    if(moreLinks.length >= 6) {
        moreLinks[0].innerHTML = `<i class="fas fa-baby"></i> ${data.more_naamin}`;
        moreLinks[1].innerHTML = `<i class="fas fa-calendar-alt"></i> ${data.more_panchang}`;
        moreLinks[2].innerHTML = `<i class="fas fa-star"></i> ${data.more_horoscope}`;
        moreLinks[3].innerHTML = `<i class="fas fa-gem"></i> ${data.more_astrology}`;
        moreLinks[4].innerHTML = `<i class="fas fa-book-open"></i> ${data.more_books}`;
        moreLinks[5].innerHTML = `<i class="fas fa-images"></i> ${data.more_gallery}`;
    }

    // Booking Nav Link 
    const bookingLink = Array.from(document.querySelectorAll('.nav-link')).find(el => el.getAttribute('onclick')?.includes('booking'));
    if(bookingLink) bookingLink.textContent = data.nav_booking;

    // Hero Section
    document.querySelector('.hero-content h1').innerHTML = data.hero_h1;
    document.querySelector('.hero-content p').innerHTML = data.hero_p;
    
    const statsLabels = document.querySelectorAll('.stat-label');
    if(statsLabels.length >= 3) {
        statsLabels[0].textContent = data.stat_pooja;
        statsLabels[1].textContent = data.stat_pandits;
        statsLabels[2].textContent = data.stat_rating;
    }

    document.querySelector('.cta-primary').innerHTML = `<i class="fab fa-whatsapp"></i> ${data.btn_book}`;
    document.querySelector('.cta-secondary').innerHTML = `<i class="fas fa-phone"></i> ${data.btn_call}`;

    // 16 Sanskaar Update
    document.querySelector('#services .section-title').textContent = data.services_title;
    document.querySelector('#services .section-subtitle').textContent = data.services_subtitle;
    
    const sanskaarCards = document.querySelectorAll('.sanskaar-card h3');
    sanskaarCards.forEach((h3, index) => {
        if(data.s[index]) h3.textContent = data.s[index];
    });

    // Booking Form
    document.querySelector('#booking .section-title').textContent = data.booking_title;
    document.querySelector('input[name="fullName"]').placeholder = data.form_name;
    document.querySelector('input[name="phone"]').placeholder = data.form_phone;
    document.querySelector('select[name="poojaType"] option:first-child').textContent = data.form_select;
    document.querySelector('.book-btn').innerHTML = `<i class="fab fa-whatsapp"></i> ${data.form_btn}`;

    // Footer
    document.querySelector('.footer-brand p').textContent = data.footer_p;
    document.querySelector('.footer-links h3').textContent = data.footer_links_title;
    document.querySelector('.footer-contact h3').textContent = data.footer_contact_title;

    document.getElementById('langDropdown').classList.remove('active');
}

// 3. UI Helper Functions
function toggleLang() {
    document.getElementById('langDropdown').classList.toggle('active');
}

const initParticles = () => {
    const canvas = document.getElementById('particles');
    if(!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h, particles = [];

    const setCanvasSize = () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    };

    const createParticles = () => {
        particles = [];
        for(let i = 0; i < 100; i++) {
            particles.push({
                x: Math.random() * w,
                y: Math.random() * h,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1
            });
        }
    };

    const draw = () => {
        ctx.clearRect(0, 0, w, h);
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(253, 203, 110, ${Math.random() * 0.3 + 0.2})`;
            ctx.fill();
            p.x += p.vx; p.y += p.vy;
            if(p.x < 0 || p.x > w) p.vx *= -1;
            if(p.y < 0 || p.y > h) p.vy *= -1;
        });
        requestAnimationFrame(draw);
    };

    window.addEventListener('resize', setCanvasSize);
    setCanvasSize(); createParticles(); draw();
};

const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if(element) {
        element.scrollIntoView({ behavior: 'smooth' });
        const navMenu = document.getElementById('navMenu');
        if(navMenu) navMenu.classList.remove('active');
    }
};

const toggleMenu = () => {
    const navMenu = document.getElementById('navMenu');
    if(navMenu) navMenu.classList.toggle('active');
};

const animateCounters = () => {
    document.querySelectorAll('.stat-number').forEach(el => {
        const targetStr = el.dataset.target.replace('K', '');
        const isK = el.dataset.target.includes('K');
        const target = parseFloat(targetStr) * (isK ? 1000 : 1);
        let count = 0;
        const increment = target / 50;

        const updateCount = () => {
            if (count < target) {
                count += increment;
                if (el.dataset.target === "4.9") {
                    el.innerText = "4.9";
                } else {
                    el.innerText = Math.ceil(count).toLocaleString();
                }
                setTimeout(updateCount, 30);
            } else {
                el.innerText = el.dataset.target;
            }
        };
        updateCount();
    });
};

// 4. Form Logic
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = this.querySelector('input[name="fullName"]').value;
    const phone = this.querySelector('input[name="phone"]').value;
    const pooja = this.querySelector('select[name="poojaType"]').value;
    const date = this.querySelector('input[type="date"]').value;

    const message = `नमस्ते! मैं पूजा बुक करना चाहता हूँ:\n\n*नाम:* ${name}\n*फोन:* ${phone}\n*पूजा:* ${pooja}\n*तारीख:* ${date}`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(message)}`, '_blank');
});

// 5. Scroll Animations
const observerOptions = { threshold: 0.1 };
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add('revealed');
            if(entry.target.id === 'hero') animateCounters();
        }
    });
}, observerOptions);

window.addEventListener('DOMContentLoaded', () => {
    initParticles();
    document.querySelectorAll('.section').forEach(el => {
        el.classList.add('reveal-init');
        sectionObserver.observe(el);
    });
});

window.addEventListener('click', (e) => {
    if (!e.target.closest('.lang-selector')) {
        const dropdown = document.getElementById('langDropdown');
        if(dropdown) dropdown.classList.remove('active');
    }
});

// Inline Styles for Reveal
document.head.insertAdjacentHTML('beforeend', `
    <style>
        .reveal-init { opacity: 0; transform: translateY(40px); transition: all 0.8s ease-out; }
        .revealed { opacity: 1 !important; transform: translateY(0) !important; }
    </style>
`);
