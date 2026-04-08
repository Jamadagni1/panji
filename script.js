// 1. Translation Data
const translations = {
    hi: {
        nav_home: "होम",
        nav_services: "सेवाएं",
        nav_pandits: "पंडित",
        nav_booking: "बुकिंग",
        hero_h1: "शुद्ध <span>वैदिक</span> पूजा<br>अनुष्ठान सेवा",
        hero_p: "प्रमाणित ब्राह्मणों द्वारा घर पर या लाइव पूजा।<br>25+ वर्ष अनुभव | 1 घंटे में दिल्ली NCR",
        stat_pooja: "सफल पूजा",
        stat_pandits: "पंडित जी",
        stat_rating: "⭐ रेटिंग",
        btn_book: "अभी बुक करें",
        btn_call: "कॉल करें",
        services_title: "षोडश (16) संस्कार",
        services_subtitle: "गर्भाधान से अंत्येष्टि तक, हम आपके हर धार्मिक अनुष्ठान के लिए अनुभवी पंडित उपलब्ध कराते हैं।",
        // 16 Sanskaars in Hindi
        s: ["गर्भाधान", "पुंसवन", "सीमन्तोन्नयन", "जातकर्म", "नामकरण", "निष्क्रमण", "अन्नप्राशन", "चूड़ाकर्म", "कर्णवेध", "यज्ञोपवीत", "वेदारंभ", "केशान्त", "समावर्तन", "विवाह", "वानप्रस्थ", "अंत्येष्टि"],
        booking_title: "2 मिनट में बुकिंग",
        form_name: "पूरा नाम",
        form_phone: "मोबाइल नंबर",
        form_select: "पूजा प्रकार चुनें",
        form_btn: "WhatsApp पर भेजें",
        footer_p: "हमारा उद्देश्य शुद्ध वैदिक रीति-रिवाज और पूर्ण निष्ठा के साथ आपके घर में सकारात्मक ऊर्जा का संचार करना है।",
        footer_links_title: "त्वरित लिंक",
        footer_contact_title: "संपर्क करें"
    },
    // Translations Object में ये जोड़ें
hi: {
    // ... पुराने वाले
    nav_more: "अधिक",
    more_panchang: "पंचांग 2026",
    more_horoscope: "राशिफल",
    more_astrology: "ज्योतिष परामर्श",
    more_books: "धर्म ग्रंथ",
    more_gallery: "गैलरी"
},
en: {
    // ... पुराने वाले
    nav_more: "More",
    more_panchang: "Panchang 2026",
    more_horoscope: "Horoscope",
    more_astrology: "Astrology",
    more_books: "Sacred Books",
    more_gallery: "Gallery"
}

// changeLang फंक्शन के अंदर ये लाइन जोड़ें
document.querySelector('.dropbtn').innerHTML = `${data.nav_more} <i class="fas fa-chevron-down"></i>`;
const moreLinks = document.querySelectorAll('.dropdown-content a');
moreLinks[0].innerHTML = `<i class="fas fa-calendar-alt"></i> ${data.more_panchang}`;
moreLinks[1].innerHTML = `<i class="fas fa-star"></i> ${data.more_horoscope}`;
moreLinks[2].innerHTML = `<i class="fas fa-gem"></i> ${data.more_astrology}`;
moreLinks[3].innerHTML = `<i class="fas fa-book-open"></i> ${data.more_books}`;
moreLinks[4].innerHTML = `<i class="fas fa-images"></i> ${data.more_gallery}`;
    en: {
        nav_home: "Home",
        nav_services: "Services",
        nav_pandits: "Pandits",
        nav_booking: "Booking",
        hero_h1: "Pure <span>Vedic</span> Pooja<br>Ritual Services",
        hero_p: "Live or at-home Pooja by certified Brahmins.<br>25+ Years Experience | Delhi NCR",
        stat_pooja: "Successful Poojas",
        stat_pandits: "Pandit Ji",
        stat_rating: "⭐ Rating",
        btn_book: "Book Now",
        btn_call: "Call Now",
        services_title: "The 16 Vedic Sanskaars",
        services_subtitle: "From birth to the final journey, we provide expert Pandits for all 16 sacred rituals.",
        // 16 Sanskaars in English
        s: ["Garbhadhan", "Punsavan", "Simantonnayan", "Jatkarma", "Namkaran", "Nishkraman", "Annaprasan", "Chudakarma", "Karnavedh", "Yagyopaveet", "Vedarambh", "Keshant", "Samavartan", "Vivah", "Vanaprastha", "Antyesti"],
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
    navLinks[3].textContent = data.nav_booking;

    // Hero Section
    document.querySelector('.hero-content h1').innerHTML = data.hero_h1;
    document.querySelector('.hero-content p').innerHTML = data.hero_p;
    
    const statsLabels = document.querySelectorAll('.stat-label');
    statsLabels[0].textContent = data.stat_pooja;
    statsLabels[1].textContent = data.stat_pandits;
    statsLabels[2].textContent = data.stat_rating;

    document.querySelector('.cta-primary').innerHTML = `<i class="fab fa-whatsapp"></i> ${data.btn_book}`;
    document.querySelector('.cta-secondary').innerHTML = `<i class="fas fa-phone"></i> ${data.btn_call}`;

    // 16 Sanskaar Section Update
    document.querySelector('#services .section-title').textContent = data.services_title;
    document.querySelector('#services .section-subtitle').textContent = data.services_subtitle;
    
    const sanskaarCards = document.querySelectorAll('.sanskaar-card h3');
    sanskaarCards.forEach((h3, index) => {
        if(data.s[index]) h3.textContent = data.s[index];
    });

    // Booking Section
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

// 3. Toggle Language Dropdown
function toggleLang() {
    document.getElementById('langDropdown').classList.toggle('active');
}

// 4. Particle Canvas Animation
const initParticles = () => {
    const canvas = document.getElementById('particles');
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

// 5. Smooth Scroll
const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if(element) {
        element.scrollIntoView({ behavior: 'smooth' });
        document.getElementById('navMenu').classList.remove('active');
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    }
};

// 6. Mobile Menu Toggle
const toggleMenu = () => {
    document.getElementById('navMenu').classList.toggle('active');
};

// 7. Counter Animation
const animateCounters = () => {
    document.querySelectorAll('.stat-number').forEach(el => {
        const targetStr = el.dataset.target.replace('K', '');
        const target = parseFloat(targetStr) * (el.dataset.target.includes('K') ? 1000 : 1);
        let count = 0;
        const increment = target / 50;

        const updateCount = () => {
            if (count < target) {
                count += increment;
                el.innerText = Math.ceil(count).toLocaleString();
                if(el.dataset.target === "4.9") el.innerText = "4.9"; 
                else setTimeout(updateCount, 30);
            } else {
                el.innerText = el.dataset.target;
            }
        };
        updateCount();
    });
};

// 8. Form Submission
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = this.querySelector('input[name="fullName"]').value;
    const phone = this.querySelector('input[name="phone"]').value;
    const pooja = this.querySelector('select').value;
    const date = this.querySelector('input[type="date"]').value;

    const message = `नमस्ते! मैं पूजा बुक करना चाहता हूँ:\n\n*नाम:* ${name}\n*फोन:* ${phone}\n*पूजा:* ${pooja}\n*तारीख:* ${date}`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(message)}`, '_blank');
});

// 9. Intersection Observer (Scroll Animation)
const observerOptions = { threshold: 0.1 };
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add('revealed');
            if(entry.target.id === 'hero') animateCounters();
        }
    });
}, observerOptions);

// 10. Global Event Listeners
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
        nav_booking: "बुकिंग",
        nav_more: "अधिक",
        more_panchang: "पंचांग 2026",
        more_horoscope: "राशिफल",
        more_astrology: "ज्योतिष परामर्श",
        more_books: "धर्म ग्रंथ",
        more_gallery: "गैलरी",
        hero_h1: "शुद्ध <span>वैदिक</span> पूजा<br>अनुष्ठान सेवा",
        hero_p: "प्रमाणित ब्राह्मणों द्वारा घर पर या लाइव पूजा।<br>25+ वर्ष अनुभव | 1 घंटे में दिल्ली NCR",
        stat_pooja: "सफल पूजा",
        stat_pandits: "पंडित जी",
        stat_rating: "⭐ रेटिंग",
        btn_book: "अभी बुक करें",
        btn_call: "कॉल करें",
        services_title: "षोडश (16) संस्कार",
        services_subtitle: "गर्भाधान से अंत्येष्टि तक, हम आपके हर धार्मिक अनुष्ठान के लिए अनुभवी पंडित उपलब्ध कराते हैं।",
        s: ["गर्भाधान", "पुंसवन", "सीमन्तोन्नयन", "जातकर्म", "नामकरण", "निष्क्रमण", "अन्नप्राशन", "चूड़ाकर्म", "कर्णवेध", "यज्ञोपवीत", "वेदारंभ", "केशान्त", "समावर्तन", "विवाह", "वानप्रस्थ", "अंत्येष्टि"],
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
        nav_booking: "Booking",
        nav_more: "More",
        more_panchang: "Panchang 2026",
        more_horoscope: "Horoscope",
        more_astrology: "Astrology",
        more_books: "Sacred Books",
        more_gallery: "Gallery",
        hero_h1: "Pure <span>Vedic</span> Pooja<br>Ritual Services",
        hero_p: "Live or at-home Pooja by certified Brahmins.<br>25+ Years Experience | Delhi NCR",
        stat_pooja: "Successful Poojas",
        stat_pandits: "Pandit Ji",
        stat_rating: "⭐ Rating",
        btn_book: "Book Now",
        btn_call: "Call Now",
        services_title: "The 16 Vedic Sanskaars",
        services_subtitle: "From birth to the final journey, we provide expert Pandits for all 16 sacred rituals.",
        s: ["Garbhadhan", "Punsavan", "Simantonnayan", "Jatkarma", "Namkaran", "Nishkraman", "Annaprasan", "Chudakarma", "Karnavedh", "Yagyopaveet", "Vedarambh", "Keshant", "Samavartan", "Vivah", "Vanaprastha", "Antyesti"],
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
    // navLinks[3] is 'More' dropbtn
    document.querySelector('.dropbtn').innerHTML = `${data.nav_more} <i class="fas fa-chevron-down"></i>`;
    // navLinks[4] is 'Booking'
    navLinks[4].textContent = data.nav_booking;

    // More Dropdown Links
    const moreLinks = document.querySelectorAll('.dropdown-content a');
    moreLinks[0].innerHTML = `<i class="fas fa-calendar-alt"></i> ${data.more_panchang}`;
    moreLinks[1].innerHTML = `<i class="fas fa-star"></i> ${data.more_horoscope}`;
    moreLinks[2].innerHTML = `<i class="fas fa-gem"></i> ${data.more_astrology}`;
    moreLinks[3].innerHTML = `<i class="fas fa-book-open"></i> ${data.more_books}`;
    moreLinks[4].innerHTML = `<i class="fas fa-images"></i> ${data.more_gallery}`;

    // Hero Section
    document.querySelector('.hero-content h1').innerHTML = data.hero_h1;
    document.querySelector('.hero-content p').innerHTML = data.hero_p;
    
    const statsLabels = document.querySelectorAll('.stat-label');
    statsLabels[0].textContent = data.stat_pooja;
    statsLabels[1].textContent = data.stat_pandits;
    statsLabels[2].textContent = data.stat_rating;

    document.querySelector('.cta-primary').innerHTML = `<i class="fab fa-whatsapp"></i> ${data.btn_book}`;
    document.querySelector('.cta-secondary').innerHTML = `<i class="fas fa-phone"></i> ${data.btn_call}`;

    // Services Update
    document.querySelector('#services .section-title').textContent = data.services_title;
    document.querySelector('#services .section-subtitle').textContent = data.services_subtitle;
    
    const sanskaarCards = document.querySelectorAll('.sanskaar-card h3');
    sanskaarCards.forEach((h3, index) => {
        if(data.s[index]) h3.textContent = data.s[index];
    });

    // Booking Section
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

// 3. UI Interactions (Toggle, Scroll, Particles, etc.)
function toggleLang() {
    document.getElementById('langDropdown').classList.toggle('active');
}

const initParticles = () => {
    const canvas = document.getElementById('particles');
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
        document.getElementById('navMenu').classList.remove('active');
    }
};

const toggleMenu = () => {
    document.getElementById('navMenu').classList.toggle('active');
};

const animateCounters = () => {
    document.querySelectorAll('.stat-number').forEach(el => {
        const targetStr = el.dataset.target.replace('K', '');
        const target = parseFloat(targetStr) * (el.dataset.target.includes('K') ? 1000 : 1);
        let count = 0;
        const increment = target / 50;

        const updateCount = () => {
            if (count < target) {
                count += increment;
                el.innerText = Math.ceil(count).toLocaleString();
                if(el.dataset.target === "4.9") el.innerText = "4.9"; 
                else setTimeout(updateCount, 30);
            } else {
                el.innerText = el.dataset.target;
            }
        };
        updateCount();
    });
};

// 4. Form Submission
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = this.querySelector('input[name="fullName"]').value;
    const phone = this.querySelector('input[name="phone"]').value;
    const pooja = this.querySelector('select').value;
    const date = this.querySelector('input[type="date"]').value;

    const message = `नमस्ते! मैं पूजा बुक करना चाहता हूँ:\n\n*नाम:* ${name}\n*फोन:* ${phone}\n*पूजा:* ${pooja}\n*तारीख:* ${date}`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(message)}`, '_blank');
});

// 5. Scroll Reveal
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

document.head.insertAdjacentHTML('beforeend', `
    <style>
        .reveal-init { opacity: 0; transform: translateY(40px); transition: all 0.8s ease-out; }
        .revealed { opacity: 1 !important; transform: translateY(0) !important; }
    </style>
`);
