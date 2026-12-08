// ===== पूरी वेबसाइट का मास्टर इमेज बैंक =====
// यहाँ इमेज का लिंक बदलते ही पूरी वेबसाइट (सामग्री, गैलरी, होम) में फोटो अपने-आप बदल जाएगी।

const SITE_IMAGES = {
    // 10 पूजा सामग्री किट्स की इमेज
    samagri_1: "images/samagri/hawan-kit.jpg",          // संपूर्ण हवन किट
    samagri_2: "images/samagri/grihapravesh-kit.jpg",      // गृह प्रवेश महा-किट
    samagri_3: "images/samagri/nityapuja-kit.jpg",        // नित्य पूजा बॉक्स
    samagri_4: "images/samagri/satyanarayanpuja-kit.jpg",       // सत्यनारायण पूजा किट
    samagri_5: "images/samagri/rudravishek-kit.jpg",       // रुद्राभिषेक सामग्री
    samagri_6: "images/samagri/vivahsanskar-kit.jpg",          // विवाह संस्कार किट
    samagri_7: "images/samagri/namkaran-kit.jpg",       // नामकरण एवं अन्नप्राशन किट
    samagri_8: "images/samagri/navgrah-kit.jpg",    // नवग्रह एवं वास्तु शांति किट
    samagri_9: "images/samagri/pitrikarma-kit.jpg",       // पितृ श्राद्ध एवं तर्पण किट
    samagri_10: "images/samagri/dipawalinavratri-kit.jpg",    // दीपावली एवं नवरात्रि विशेष थाली

    // वेबसाइट के अन्य हिस्सों (Hero, Gallery आदि) के लिए इमेज
    hero_banner: "images/gallery/hero-pooja.jpg",
    gallery_1: "images/gallery/yagya-1.jpg",
    gallery_2: "images/gallery/rudra-2.jpg",
    gallery_3: "images/gallery/griha-3.jpg",
    gallery_4: "images/gallery/vivah-4.jpg"
};

// वेबसाइट में कहीं भी <img data-img="samagri_1"> लिखने पर यह फ़ंक्शन अपने-आप इमेज लगा देगा
function loadSiteImages() {
    document.querySelectorAll("[data-img]").forEach((imgEl) => {
        const key = imgEl.getAttribute("data-img");
        if (SITE_IMAGES[key]) {
            imgEl.src = SITE_IMAGES[key];
        }
        // यदि अभी लोकल इमेज फोल्डर में नहीं डाली है, तो साफ़ प्लेसहोल्डर दिखेगा (टूटी इमेज नहीं दिखेगी)
        imgEl.onerror = function () {
            this.onerror = null;
            this.src = "https://placehold.co/800x500/1a1423/FDCB6E?text=" + encodeURIComponent(this.alt || "Panditji Seva");
        };
    });
}

document.addEventListener("DOMContentLoaded", loadSiteImages);
