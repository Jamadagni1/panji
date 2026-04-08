// Language State
let currentLang = 'hi'; 

function toggleLanguage() {
    // Switch Language State
    if (currentLang === 'hi') {
        currentLang = 'en';
        document.getElementById('langText').innerText = 'हिन्दी';
    } else {
        currentLang = 'hi';
        document.getElementById('langText').innerText = 'EN';
    }

    // Saare elements dhundo jisme translation hai
    const translateElements = document.querySelectorAll('[data-hi]');

    translateElements.forEach(el => {
        // Naya text nikalo attribute se (data-hi ya data-en)
        const newText = el.getAttribute(`data-${currentLang}`);
        
        if (newText) {
            // Agar dropdown (Select) ka option hai
            if (el.tagName === 'OPTION') {
                el.text = newText;
            } else {
                // Normal text badlo
                el.innerText = newText;
            }
        }
    });
    
    console.log("Language switched to: " + currentLang);
}

// Baki functional code
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function toggleMobileMenu() {
    document.getElementById('navMenu').classList.toggle('active');
}let currentLang = 'hi';

/**
 * Language Toggle Function
 * Har us element ka text badalta hai jisme 'data-hi' aur 'data-en' attributes hain.
 */
function toggleLanguage() {
    currentLang = (currentLang === 'hi') ? 'en' : 'hi';
    
    // Update Button Text
    document.getElementById('langText').innerText = (currentLang === 'hi') ? 'EN' : 'हिन्दी';
    
    // Find all translatable elements
    const elements = document.querySelectorAll('[data-hi]');
    elements.forEach(el => {
        const newText = el.getAttribute(`data-${currentLang}`);
        
        // Agar element select option ya input placeholder hai
        if (el.tagName === 'OPTION') {
            el.text = newText;
        } else {
            el.innerText = newText;
        }
    });
}

/**
 * Smooth Scroll to Sections
 */
function scrollToSection(id) {
    const target = document.getElementById(id);
    if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        // Mobile menu band karein scroll ke baad
        document.getElementById('navMenu').classList.remove('active');
    }
}

/**
 * Mobile Menu Toggle
 */
function toggleMobileMenu() {
    const menu = document.getElementById('navMenu');
    menu.classList.toggle('active');
}

/**
 * WhatsApp Form Submission
 */
document.getElementById('bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = e.target.uname.value;
    const phone = e.target.uphone.value;
    const puja = e.target.pujaType.value;
    const date = e.target.pdate.value;

    const msg = `नमस्ते पंडितजी सेवा!\n\nनया बुकिंग विवरण:\nनाम: ${name}\nफोन: ${phone}\nपूजा: ${puja}\nतारीख: ${date}`;
    const waUrl = `https://wa.me/919876543210?text=${encodeURIComponent(msg)}`;
    
    window.open(waUrl, '_blank');
});

/**
 * Scroll Animation Observer
 */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
