// ===== पूरी वेबसाइट का मास्टर इमेज बैंक =====
// यहाँ इमेज का लिंक बदलते ही पूरी वेबसाइट (सामग्री, गैलरी, होम) में फोटो अपने-आप बदल जाएगी।

const SITE_IMAGES = {
    // 10 पूजा सामग्री किट्स की इमेज
    samagri_1: "images/samagri/hawan-kit.jpg",              // संपूर्ण हवन किट
    samagri_2: "images/samagri/grihapravesh-kit.jpg",         // गृह प्रवेश महा-किट
    samagri_3: "images/samagri/nityapuja-kit.jpg",            // नित्य पूजा बॉक्स
    samagri_4: "images/samagri/satyanarayanpuja-kit.jpg",     // सत्यनारायण पूजा किट
    samagri_5: "images/samagri/rudravishek-kit.jpg",          // रुद्राभिषेक सामग्री
    samagri_6: "images/samagri/vivahsanskar-kit.jpg",         // विवाह संस्कार किट
    samagri_7: "images/samagri/namakaran-kit.jpg",          // नामकरण एवं अन्नप्राशन किट
    samagri_8: "images/samagri/navgrah-kit.jpg",              // नवग्रह एवं वास्तु शांति किट
    samagri_9: "images/samagri/pitrikarma-kit.jpg",           // पितृ श्राद्ध एवं तर्पण किट
    samagri_10: "images/samagri/dipawalinavratri-kit.jpg",    // दीपावली एवं नवरात्रि विशेष थाली

    // samagri.html के सीधे फ़ाइल नाम वाले data-img के लिए तालमेल
    "hawan-kit.jpg": "images/samagri/hawan-kit.jpg",
    "grihapravesh-kit.jpg": "images/samagri/grihapravesh-kit.jpg",
    "nityapuja-kit.jpg": "images/samagri/nityapuja-kit.jpg",
    "satyanarayanpuja-kit.jpg": "images/samagri/satyanarayanpuja-kit.jpg",
    "rudravishek-kit.jpg": "images/samagri/rudravishek-kit.jpg",
    "vivahsanskar-kit.jpg": "images/samagri/vivahsanskar-kit.jpg",
    "namakaran-kit.jpg": "images/samagri/namakaran-kit.jpg",
    "navgrah-kit.jpg": "images/samagri/navgrah-kit.jpg",
    "pitrikarma-kit.jpg": "images/samagri/pitrikarma-kit.jpg",
    "dipawalinavratri-kit.jpg": "images/samagri/dipawalinavratri-kit.jpg",

    // वेबसाइट के अन्य हिस्सों (Hero, Gallery आदि) के लिए इमेज
    hero_banner: "images/gallery/hero-pooja.jpg",
    gallery_1: "images/gallery/yagya-1.jpg",
    gallery_2: "images/gallery/rudra-2.jpg",
    gallery_3: "images/gallery/griha-3.jpg",
    gallery_4: "images/gallery/vivah-4.jpg",
    gallery_5: "images/gallery/flowers-5.jpg",
    gallery_6: "images/gallery/ritual-6.jpg"
};

function syncCustomGalleryImages() {
    try {
        const customList = JSON.parse(localStorage.getItem("custom_gallery_items") || "[]");
        if (Array.isArray(customList)) {
            customList.forEach((item) => {
                if (item && item.key && item.url) {
                    SITE_IMAGES[item.key] = item.url;
                }
            });
        }
    } catch (e) {
        // storage access error को नज़रअंदाज़ करें
    }
}

// वेबसाइट में कहीं भी <img data-img="samagri_1"> या <img data-img="hawan-kit.jpg"> लिखने पर इमेज लगाएगा
function loadSiteImages() {
    syncCustomGalleryImages();

    document.querySelectorAll("[data-img]").forEach((imgEl) => {
        const key = imgEl.getAttribute("data-img");
        const targetSrc = SITE_IMAGES[key];

        if (targetSrc) {
            imgEl.src = targetSrc;
        }

        // यदि अभी लोकल इमेज फोल्डर में नहीं डाली है, तो साफ़ प्लेसहोल्डर दिखेगा
        imgEl.onerror = function () {
            this.onerror = null;
            this.src = "https://placehold.co/800x500/1a1423/FDCB6E?text=" + encodeURIComponent(this.alt || "Panditji Seva");
        };
    });
}

document.addEventListener("DOMContentLoaded", loadSiteImages);
