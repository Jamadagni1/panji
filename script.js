// Particle Canvas Animation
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
            
            p.x += p.vx;
            p.y += p.vy;

            if(p.x < 0 || p.x > w) p.vx *= -1;
            if(p.y < 0 || p.y > h) p.vy *= -1;
        });
        requestAnimationFrame(draw);
    };

    window.addEventListener('resize', setCanvasSize);
    setCanvasSize();
    createParticles();
    draw();
};

// Smooth Scroll
const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if(element) {
        element.scrollIntoView({ behavior: 'smooth' });
        // Close mobile menu if open
        document.getElementById('navMenu').classList.remove('active');
        
        // Update active class
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if(link.textContent.includes(id)) link.classList.add('active');
        });
    }
};

// Mobile Menu Toggle
const toggleMenu = () => {
    document.getElementById('navMenu').classList.toggle('active');
};

// Counter Animation Logic
const animateCounters = () => {
    document.querySelectorAll('.stat-number').forEach(el => {
        const target = parseFloat(el.dataset.target);
        let count = 0;
        const speed = 2000 / target; // Adjust duration

        const updateCount = () => {
            const increment = target / 100;
            if (count < target) {
                count += increment;
                el.innerText = count > 100 ? Math.ceil(count).toLocaleString() : count.toFixed(1);
                setTimeout(updateCount, 20);
            } else {
                el.innerText = target.toLocaleString();
            }
        };
        updateCount();
    });
};

// Form Submission (WhatsApp Integration)
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = this.fullName.value;
    const phone = this.phone.value;
    const pooja = this.poojaType.value;
    const date = this.poojaDate.value;

    const message = `नमस्ते! मैं पूजा बुक करना चाहता हूँ:\n\n*नाम:* ${name}\n*फोन:* ${phone}\n*पूजा:* ${pooja}\n*तारीख:* ${date}`;
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
});

// Reveal Sections on Scroll (Intersection Observer)
const observerOptions = { threshold: 0.1 };
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add('revealed');
            if(entry.target.id === 'hero') animateCounters();
        }
    });
}, observerOptions);

// Initialize everything on Load
window.addEventListener('DOMContentLoaded', () => {
    initParticles();

    // Setup reveal animation
    document.querySelectorAll('.section').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = 'all 0.8s ease-out';
        sectionObserver.observe(el);
    });
});

// CSS class for visible section (added via JS)
document.head.insertAdjacentHTML('beforeend', `
    <style>
        .revealed { opacity: 1 !important; transform: translateY(0) !important; }
    </style>
`);
// Language Toggle
function toggleLang() {
    document.getElementById('langDropdown').classList.toggle('active');
}

// Close dropdown when clicking outside
window.addEventListener('click', (e) => {
    if (!e.target.closest('.lang-selector')) {
        document.getElementById('langDropdown').classList.remove('active');
    }
});

// Function to handle language change
function changeLang(lang) {
    const currentLangText = document.querySelector('.lang-current span');
    
    if(lang === 'hi') {
        currentLangText.textContent = 'हिन्दी';
        // यहाँ आप हिंदी कंटेंट लोड करने का लॉजिक डाल सकते हैं
        console.log("Language switched to Hindi");
    } else {
        currentLangText.textContent = 'English';
        // यहाँ आप इंग्लिश कंटेंट लोड करने का लॉजिक डाल सकते हैं
        console.log("Language switched to English");
    }
    
    document.getElementById('langDropdown').classList.remove('active');
}
