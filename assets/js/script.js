// Smooth reveal on scroll
const sections = document.querySelectorAll('.section');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // biar gak diulang
        }
    });
}, { threshold: 0.2 });

sections.forEach(section => observer.observe(section));

// Offset scroll (optional kalau navbar fixed)
window.addEventListener('hashchange', () => {
    window.scrollBy(0, -70);
});

const burger = document.getElementById("burger");
const megaMenu = document.getElementById("megaMenu");

burger.addEventListener("click", () => {
    // Kalau sedang aktif → mulai animasi close
    if (megaMenu.classList.contains("active")) {
        megaMenu.classList.add("closing");
        burger.classList.remove("toggle");

        // Tunggu transisi 500ms (harus sama kayak di CSS)
        setTimeout(() => {
            megaMenu.classList.remove("active");
            megaMenu.classList.remove("closing");
        }, 500);
    }
    // Kalau belum aktif → buka menu
    else {
        megaMenu.classList.add("active");
        burger.classList.add("toggle");
    }
});



