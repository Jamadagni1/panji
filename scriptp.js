// Navbar scroll effect
window.addEventListener('scroll', function() {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.padding = '10px 10%';
        nav.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
    } else {
        nav.style.padding = '15px 10%';
        nav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
    }
});

// Search alert (Placeholder for actual search logic)
const searchBtn = document.querySelector('.nav-search button');
searchBtn.addEventListener('click', () => {
    const input = document.querySelector('.nav-search input').value;
    if(input) {
        alert("Searching for: " + input);
    } else {
        alert("Please enter a service name.");
    }
});
