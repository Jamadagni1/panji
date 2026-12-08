// ===== पूरी वेबसाइट का मास्टर इमेज बैंक =====
const SITE_IMAGES = {
    // 10 पूजा सामग्री किट्स की इमेज (samagri/ फ़ोल्डर के अनुसार)
    samagri_1: "samagri/hawan-kit.jpg",
    samagri_2: "samagri/grihapravesh-kit.jpg",
    samagri_3: "samagri/nityapuja-kit.jpg",
    samagri_4: "samagri/satyanarayanpuja-kit.jpg",
    samagri_5: "samagri/rudravishek-kit.jpg",
    samagri_6: "samagri/vivahsanskar-kit.jpg",
    samagri_7: "samagri/namakaran-kit.jpg",
    samagri_8: "samagri/navgrah-kit.jpg",
    samagri_9: "samagri/pitrikarma-kit.jpg",
    samagri_10: "samagri/dipawalinavratri-kit.jpg",

    "hawan-kit.jpg": "samagri/hawan-kit.jpg",
    "grihapravesh-kit.jpg": "samagri/grihapravesh-kit.jpg",
    "nityapuja-kit.jpg": "samagri/nityapuja-kit.jpg",
    "satyanarayanpuja-kit.jpg": "samagri/satyanarayanpuja-kit.jpg",
    "rudravishek-kit.jpg": "samagri/rudravishek-kit.jpg",
    "vivahsanskar-kit.jpg": "samagri/vivahsanskar-kit.jpg",
    "namakaran-kit.jpg": "samagri/namakaran-kit.jpg",
    "navgrah-kit.jpg": "samagri/navgrah-kit.jpg",
    "pitrikarma-kit.jpg": "samagri/pitrikarma-kit.jpg",
    "dipawalinavratri-kit.jpg": "samagri/dipawalinavratri-kit.jpg",

    // गैलरी की इमेज (gallery/ फ़ोल्डर के अनुसार)
    hero_banner: "gallery/hero-pooja.jpg",
    gallery_1: "gallery/samagri/grihapravesh-kit.jpg",
    gallery_2: "gallery/rudra-2.jpg",
    gallery_3: "gallery/griha-3.jpg",
    gallery_4: "gallery/vivah-4.jpg",
    gallery_5: "gallery/flowers-5.jpg",
    gallery_6: "gallery/ritual-6.jpg"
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
            const label = (this.getAttribute("data-img") || "Panditji Seva").replace(/[<>&"]/g, "");
            const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
                <rect width="800" height="500" fill="#1a1423"/>
                <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#FDCB6E" font-family="Arial, sans-serif" font-size="28">${label}</text>
            </svg>`;
            this.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
        };
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadSiteImages);
} else {
    loadSiteImages();
}
