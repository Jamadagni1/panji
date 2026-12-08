// 1. Translation Data
const translations = {
    hi: {
        // Navbar
        nav_brand: "पंडितजी सेवा",
        nav_back: "होम वापस जाएं",
        nav_home: "होम",
        nav_services: "सेवाएं",
        nav_pandits: "पंडित",
        nav_more: "अधिक",
        nav_booking: "बुकिंग",
        // More Dropdown (9 Items)
        more_naamin: "नामिन् (Naamin) सेवा",
        more_shastra: "शास्त्र प्रशिक्षण",
        more_yoga: "पर्सनल योग ट्रेनर",
        more_samagri: "पूजा सामग्री",
        more_panchang: "पंचांग 2026",
        more_horoscope: "राशिफल",
        more_astrology: "ज्योतिष परामर्श",
        more_books: "धर्म ग्रंथ",
        more_gallery: "गैलरी",
        // Hero Section
        hero_h1: "शुद्ध <span>वैदिक</span> पूजा<br>अनुष्ठान सेवा",
        hero_p: "प्रमाणित ब्राह्मणों द्वारा घर पर या लाइव पूजा।<br> | 1 घंटे में आपके स्थान पर",
        stat_pooja: "सफल पूजा",
        stat_pandits: "पंडित जी",
        btn_book: "अभी बुक करें",
        btn_call: "कॉल करें",
        // Services (16 Sanskaars)
        services_title: "षोडश (16) संस्कार",
        services_subtitle: "गर्भाधान से अंत्येष्टि तक, हम आपके हर धार्मिक अनुष्ठान के लिए अनुभवी पंडित उपलब्ध कराते हैं।",
        s_names: ["गर्भाधान", "पुंसवन", "सीमन्तोन्नयन", "जातकर्म", "नामकरण", "निष्क्रमण", "अन्नप्राशन", "चूड़ाकर्म", "कर्णवेध", "यज्ञोपवीत", "वेदारंभ", "केशान्त", "समावर्तन", "विवाह", "वानप्रस्थ", "अंत्येष्टि"],
        s_descs: ["संतान प्राप्ति हेतु प्रथम संस्कार", "गर्भस्थ शिशु की रक्षा हेतु", "माता की प्रसन्नता हेतु", "शिशु के जन्म पर होने वाला उत्सव", "शिशु का नाम रखने का संस्कार", "शिशु का प्रथम बार घर से बाहर निकलना", "शिशु का प्रथम अन्न ग्रहण", "शिशु के प्रथम बार केश काटना", "कान छेदन की परंपरा", "विद्यारंभ और ब्रह्मचर्य प्रवेश", "वेदों के अध्ययन का आरंभ", "ब्रह्मचर्य के दौरान प्रथम क्षौर कर्म", "शिक्षा पूर्ण होने पर घर वापसी", "गृहस्थ आश्रम में प्रवेश", "अध्यात्म की ओर अग्रसर होना", "जीवन का अंतिम संस्कार"],
        // Pandits Section
        pandits_title: "प्रमाणित पंडित जी",
        pandits_subtitle: "अनुभवी ब्राह्मण विद्वान",
        p_names: ["पंडित राम शर्मा", "पंडित मनोहर जी", "पंडित विष्णु शास्त्री"],
        p_descs: ["विवाह, गृह प्रवेश विशेषज्ञ", "विवाह, संस्कृत विशेषज्ञ", "हवन यज्ञ विशेषज्ञ"],
        // Booking Form
        booking_title: "2 मिनट में बुकिंग",
        form_name: "पूरा नाम",
        form_address: "पूजा का सटीक पता (Address) डालें...",
        form_phone: "मोबाइल नंबर",
        form_select_opt: "पूजा प्रकार चुनें",
        pooja_opts: ["गृह प्रवेश पूजा", "महामृत्युंजय जाप", "नामकरण संस्कार", "विवाह संस्कार"],
        form_btn: "WhatsApp पर भेजें",
        // Footer
        footer_brand_name: "पंडितजी सेवा",
        footer_p: "हमारा उद्देश्य शुद्ध वैदिक रीति-रिवाज और पूर्ण निष्ठा के साथ आपके घर में सकारात्मक ऊर्जा का संचार करना है।",
        footer_links_title: "त्वरित लिंक",
        f_links: ["होम", "हमारी सेवाएं", "हमारे पंडित", "अभी बुक करें"],
        footer_contact_title: "संपर्क करें",
        f_address: "हैदराबाद, तेलङ्गाना 500032",
        footer_copyright: "© 2026 पंडितजी सेवा | सर्वाधिकार सुरक्षित | Designed with sk techno"
    },
    en: {
        // Navbar
        nav_brand: "Panditji Seva",
        nav_back: "Back to Home",
        nav_home: "Home",
        nav_services: "Services",
        nav_pandits: "Pandits",
        nav_more: "More",
        nav_booking: "Booking",
        // More Dropdown (9 Items)
        more_naamin: "Naamin Service",
        more_shastra: "Shastra Training",
        more_yoga: "Personal Yoga Trainer",
        more_samagri: "Pooja Samagri",
        more_panchang: "Panchang 2026",
        more_horoscope: "Horoscope",
        more_astrology: "Astrology",
        more_books: "Sacred Books",
        more_gallery: "Gallery",
        // Hero Section
        hero_h1: "Pure <span>Vedic</span> Pooja<br>Ritual Services",
        hero_p: "Live or at-home Pooja by certified Brahmins.<br> | Reaching your place in an hour",
        stat_pooja: "Successful Poojas",
        stat_pandits: "Pandit Ji",
        btn_book: "Book Now",
        btn_call: "Call Now",
        // Services (16 Sanskaars)
        services_title: "The 16 Vedic Sanskaars",
        services_subtitle: "From birth to the final journey, we provide expert Pandits for all 16 sacred rituals.",
        s_names: ["Garbhadhan", "Punsavan", "Simantonnayan", "Jatkarma", "Namkaran", "Nishkraman", "Annaprasan", "Chudakarma", "Karnavedh", "Yagyopaveet", "Vedarambh", "Keshant", "Samavartan", "Vivah", "Vanaprastha", "Antyesti"],
        s_descs: ["First ritual for conceiving a child", "For the protection of the fetus", "For the happiness of the mother", "Celebration of the child's birth", "Naming ceremony of the child", "Child's first outing from home", "Child's first intake of solid food", "Child's first haircut", "Ear-piercing tradition", "Initiation into education and celibacy", "Beginning of Vedic studies", "First shave during celibacy", "Returning home after completing education", "Entering the householder stage", "Stepping towards spirituality", "The final rites of life"],
        // Pandits Section
        pandits_title: "Certified Pandit Ji",
        pandits_subtitle: "Experienced Brahmin Scholars",
        p_names: ["Pandit Ram Sharma", "Pandit Manohar Ji", "Pandit Vishnu Shastri"],
        p_descs: ["Marriage, Grah Pravesh Expert", "Marriage, Sanskrit Expert", "Havan Yagya Expert"],
        // Booking Form
        booking_title: "Book in 2 Minutes",
        form_name: "Full Name",
        form_address: "Enter exact Pooja Address...",
        form_phone: "Mobile Number",
        form_select_opt: "Select Pooja Type",
        pooja_opts: ["Grah Pravesh Pooja", "Mahamrityunjay Jaap", "Namkaran Sanskaar", "Vivah Sanskaar"],
        form_btn: "Send on WhatsApp",
        // Footer
        footer_brand_name: "Panditji Seva",
        footer_p: "Our aim is to bring positive energy to your home through pure Vedic rituals and full devotion.",
        footer_links_title: "Quick Links",
        f_links: ["Home", "Our Services", "Our Pandits", "Book Now"],
        footer_contact_title: "Contact Us",
        f_address: "Hyderabad, Telangana 500032",
        footer_copyright: "© 2026 Panditji Seva | All Rights Reserved | Designed with sk techno"
    }
};

// 2. Language Switch Logic (Full Page Translation)
function changeLang(lang) {
    const data = translations[lang];
    
    // Lang Icon Text
    const currentLangText = document.querySelector('.lang-current span');
    if(currentLangText) currentLangText.textContent = (lang === 'hi') ? 'हिन्दी' : 'English';

    // Navbar
    const navBrand = document.getElementById('nav_brand'); if(navBrand) navBrand.textContent = data.nav_brand;
    const navHome = document.getElementById('nav_home'); if(navHome) navHome.textContent = data.nav_home;
    const navServices = document.getElementById('nav_services'); if(navServices) navServices.textContent = data.nav_services;
    const navPandits = document.getElementById('nav_pandits'); if(navPandits) navPandits.textContent = data.nav_pandits;
    const navMore = document.getElementById('nav_more'); if(navMore) navMore.innerHTML = `${data.nav_more} <i class="fas fa-chevron-down"></i>`;
    const navBooking = document.getElementById('nav_booking'); if(navBooking) navBooking.textContent = data.nav_booking;
    
    // Dropdown Items
    const mNaamin = document.getElementById('more_naamin'); if(mNaamin) mNaamin.textContent = data.more_naamin;
    const mShastra = document.getElementById('more_shastra'); if(mShastra) mShastra.textContent = data.more_shastra;
    const mYoga = document.getElementById('more_yoga'); if(mYoga) mYoga.textContent = data.more_yoga;
    const mSamagri = document.getElementById('more_samagri'); if(mSamagri) mSamagri.textContent = data.more_samagri;
    const mPanchang = document.getElementById('more_panchang'); if(mPanchang) mPanchang.textContent = data.more_panchang;
    const mHoroscope = document.getElementById('more_horoscope'); if(mHoroscope) mHoroscope.textContent = data.more_horoscope;
    const mAstrology = document.getElementById('more_astrology'); if(mAstrology) mAstrology.textContent = data.more_astrology;
    const mBooks = document.getElementById('more_books'); if(mBooks) mBooks.textContent = data.more_books;
    const mGallery = document.getElementById('more_gallery'); if(mGallery) mGallery.textContent = data.more_gallery;

    // Hero
    const heroH1 = document.getElementById('hero_h1'); if(heroH1) heroH1.innerHTML = data.hero_h1;
    const heroP = document.getElementById('hero_p'); if(heroP) heroP.innerHTML = data.hero_p;
    const statPooja = document.getElementById('stat_pooja'); if(statPooja) statPooja.textContent = data.stat_pooja;
    const statPandits = document.getElementById('stat_pandits'); if(statPandits) statPandits.textContent = data.stat_pandits;
    const btnBook = document.getElementById('btn_book'); if(btnBook) btnBook.innerHTML = `<i class="fab fa-whatsapp"></i> ${data.btn_book}`;
    const btnCall = document.getElementById('btn_call'); if(btnCall) btnCall.innerHTML = `<i class="fas fa-phone"></i> ${data.btn_call}`;

    // Services
    const sTitle = document.getElementById('services_title'); if(sTitle) sTitle.textContent = data.services_title;
    const sSub = document.getElementById('services_subtitle'); if(sSub) sSub.textContent = data.services_subtitle;
    
    const sNames = document.querySelectorAll('.s_name');
    sNames.forEach((el, index) => { if(data.s_names[index]) el.textContent = data.s_names[index]; });
    
    const sDescs = document.querySelectorAll('.s_desc');
    sDescs.forEach((el, index) => { if(data.s_descs[index]) el.textContent = data.s_descs[index]; });

    // Pandits
    const pTitle = document.getElementById('pandits_title'); if(pTitle) pTitle.textContent = data.pandits_title;
    const pSub = document.getElementById('pandits_subtitle'); if(pSub) pSub.textContent = data.pandits_subtitle;
    
    const pNames = document.querySelectorAll('.p_name');
    pNames.forEach((el, index) => { if(data.p_names[index]) el.textContent = data.p_names[index]; });
    
    const pDescs = document.querySelectorAll('.p_desc');
    pDescs.forEach((el, index) => { if(data.p_descs[index]) el.textContent = data.p_descs[index]; });

    // Booking Form
    const bTitle = document.getElementById('booking_title'); if(bTitle) bTitle.textContent = data.booking_title;
    const fName = document.getElementById('form_name'); if(fName) fName.placeholder = data.form_name;
    const fAddr = document.getElementById('userAddress'); if(fAddr) fAddr.placeholder = data.form_address;
    const fPhone = document.getElementById('form_phone'); if(fPhone) fPhone.placeholder = data.form_phone;
    const fSelOpt = document.getElementById('form_select_opt'); if(fSelOpt) fSelOpt.textContent = data.form_select_opt;
    
    const poojaOpts = document.querySelectorAll('.pooja_opt');
    poojaOpts.forEach((el, index) => { if(data.pooja_opts[index]) el.textContent = data.pooja_opts[index]; });
    
    const fBtn = document.getElementById('form_btn'); if(fBtn) fBtn.innerHTML = `<i class="fab fa-whatsapp"></i> ${data.form_btn}`;

    // Footer
    const fBrand = document.getElementById('footer_brand_name'); if(fBrand) fBrand.textContent = data.footer_brand_name;
    const fP = document.getElementById('footer_p'); if(fP) fP.textContent = data.footer_p;
    const fLinksTitle = document.getElementById('footer_links_title'); if(fLinksTitle) fLinksTitle.textContent = data.footer_links_title;
    
    const fLinks = document.querySelectorAll('.f_link');
    fLinks.forEach((el, index) => { if(data.f_links[index]) el.textContent = data.f_links[index]; });
    
    const fContactTitle = document.getElementById('footer_contact_title'); if(fContactTitle) fContactTitle.textContent = data.footer_contact_title;
    const fAddress = document.getElementById('f_address'); if(fAddress) fAddress.textContent = data.f_address;
    const fCopy = document.getElementById('footer_copyright'); if(fCopy) fCopy.innerHTML = data.footer_copyright;

    // Close Dropdown
    const dropdownMenu = document.getElementById('langDropdown');
    if(dropdownMenu) dropdownMenu.classList.remove('active');
}

// =========================================
// Real-time Location Picker
// =========================================
function getLocation() {
    const status = document.getElementById('locationStatus');
    const addressInput = document.getElementById('userAddress');
    const locateBtn = document.querySelector('.locate-me-btn');

    if (!navigator.geolocation) {
        if(status) status.textContent = "Geolocator aapke browser mein support nahi karta.";
        return;
    }

    if(status) status.textContent = "Location dhund rahe hain...";
    if(locateBtn) locateBtn.classList.add('fetching');

    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            try {
                const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
                const data = await response.json();
                
                if (data.display_name && addressInput) {
                    addressInput.value = data.display_name;
                    if(status) status.textContent = "✅ Location mil gayi!";
                } else if(addressInput) {
                    addressInput.value = `Lat: ${lat}, Lon: ${lon}`;
                    if(status) status.textContent = "Coordinates mil gaye hain.";
                }
            } catch (error) {
                if(status) status.textContent = "Address nikalne mein dikkat hui.";
                if(addressInput) addressInput.value = `Lat: ${lat}, Lon: ${lon}`;
            }
            if(locateBtn) locateBtn.classList.remove('fetching');
        },
        () => {
            if(status) status.textContent = "❌ Permission nahi mili. Kripya manually dalein.";
            if(locateBtn) locateBtn.classList.remove('fetching');
        }
    );
}

// 3. UI Helper Functions
function toggleLang(event) {
    if(event) event.stopPropagation();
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
                el.innerText = Math.ceil(count).toLocaleString() + (isK ? "K" : "");
                setTimeout(updateCount, 30);
            } else {
                el.innerText = el.dataset.target;
            }
        };
        updateCount();
    });
};

// 4. Form Logic (Updated for Location)
const bookingForm = document.getElementById('bookingForm');
if(bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = this.querySelector('input[name="fullName"]').value;
        const phone = this.querySelector('input[name="phone"]').value;
        const pooja = this.querySelector('select[name="poojaType"]').value;
        
        let address = "";
        const addressEl = document.getElementById('userAddress');
        if (addressEl) {
            address = addressEl.value;
        }

        const dateEl = this.querySelector('input[type="date"]');
        const date = dateEl ? dateEl.value : "";

        let message = `नमस्ते! मैं पूजा बुक करना चाहता हूँ:\n\n*नाम:* ${name}\n*फोन:* ${phone}\n*पूजा:* ${pooja}`;
        if (address) message += `\n*लोकेशन:* ${address}`;
        if (date) message += `\n*तारीख:* ${date}`;

        window.open(`https://wa.me/919413678955?text=${encodeURIComponent(message)}`, '_blank');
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
`);

// =========================================
// Video Sound Toggle Logic (Final & 100% Working)
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('bgVideoPlayer');
    const muteBtn = document.getElementById('muteBtn');

    if (video && muteBtn) {
        muteBtn.addEventListener('click', function() {
            if (video.muted) {
                video.muted = false;
                video.volume = 1.0; 
                muteBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
            } else {
                video.muted = true;
                muteBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
            }
        });
    }
});
// पूजा कार्ड से "बुक करें" दबाने पर फॉर्म में पूजा ऑटो-सिलेक्ट करें
function bookSpecificPooja(poojaTitle) {
    if (typeof scrollToSection === "function") {
        scrollToSection('booking');
    } else {
        document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
    }

    const selectEl = document.getElementById('form_select');
    if (selectEl) {
        let found = false;
        for (let i = 0; i < selectEl.options.length; i++) {
            if (selectEl.options[i].text === poojaTitle || selectEl.options[i].value === poojaTitle) {
                selectEl.selectedIndex = i;
                found = true;
                break;
            }
        }
        if (!found) {
            const opt = new Option(poojaTitle, poojaTitle, true, true);
            selectEl.add(opt);
        }
    }
}
