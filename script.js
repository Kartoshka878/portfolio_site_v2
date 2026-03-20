const btn = document.getElementById("themeBtn");
const body = document.body;

// Плавная смена темы
const setTheme = (isLight) => {
    body.classList.toggle("light", isLight);
    btn.textContent = isLight ? "🌙" : "⚡";
    localStorage.setItem("theme", isLight ? "light" : "dark");
};

if (localStorage.getItem("theme") === "light") setTheme(true);

btn.onclick = () => setTheme(!body.classList.contains("light"));

// ПЛАВНЫЙ ПЕРЕХОД МЕЖДУ СТРАНИЦАМИ (FADE)
document.querySelectorAll('nav a').forEach(link => {
    link.onclick = (e) => {
        const href = link.getAttribute('href');
        if (href.includes('.html')) {
            e.preventDefault();
            body.style.opacity = '0';
            setTimeout(() => {
                window.location.href = href;
            }, 400); // время совпадает с CSS transition
        }
    };
});

// Анимация карточек при прокрутке
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .hero').forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(25px)";
    el.style.transition = "all 0.8s ease-out";
    observer.observe(el);
});