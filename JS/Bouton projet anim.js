document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll(".nav-link, .nav-contact");

    navLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            const targetSection = document.querySelector(this.getAttribute("href"));
            if (targetSection) {
                e.preventDefault(); // Empêche le comportement par défaut
                window.scrollTo({
                    top: targetSection.offsetTop - 60, // Ajuste la hauteur en fonction de la barre de navigation
                    behavior: "smooth" // Animation fluide
                });
            }
        });
    });
});
