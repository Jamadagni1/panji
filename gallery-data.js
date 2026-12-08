// ===== पूरी वेबसाइट का मास्टर इमेज बैंक =====
const SITE_IMAGES = {
    samagri_1: "images/samagri/hawan-kit.jpg",
    samagri_2: "images/samagri/grihapravesh-kit.jpg",
    samagri_3: "images/samagri/nityapuja-kit.jpg",
    samagri_4: "images/samagri/satyanarayanpuja-kit.jpg",
    samagri_5: "images/samagri/rudravishek-kit.jpg",
    samagri_6: "images/samagri/vivahsanskar-kit.jpg",
    samagri_7: "images/samagri/namakaran-kit.jpg",
    samagri_8: "images/samagri/navgrah-kit.jpg",
    samagri_9: "images/samagri/pitrikarma-kit.jpg",
    samagri_10: "images/samagri/dipawalinavratri-kit.jpg",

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
    } catch (e) {}
}

function loadSiteImages() {
    syncCustomGalleryImages();

    document.querySelectorAll("[data-img]").forEach((imgEl) => {
        const key = imgEl.getAttribute("data-img");
        const mappedPath = SITE_IMAGES[key] || key;
        const baseFileName = mappedPath.split("/").pop();

        imgEl.src = mappedPath;

        imgEl.onerror = function () {
            // यदि सब-फ़ोल्डर पाथ फ़ेल हो, तो एक बार सीधे रूट फ़ाइल नाम से कोशिश करें
            if (!this.dataset.rootTried && baseFileName && mappedPath !== baseFileName) {
                this.dataset.rootTried = "1";
                this.src = baseFileName;
                return;
            }
            this.onerror = null;
            this.src = "https://placehold.co/800x500/1a1423/FDCB6E?text=" + encodeURIComponent(this.alt || "Panditji Seva");
        };
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadSiteImages);
} else {
    loadSiteImages();
}
