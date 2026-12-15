document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.querySelector(".navbar");

    // Sections qui assombrissent la navbar quand elles passent sous elle :
    // #cards-section (accueil), #reste (pages projets),
    // et toutes les galeries dont l'id commence par "cartes"
    // (cartes3D, cartesGraphisme, cartesWebdesign, cartesIA...)
    const sections = document.querySelectorAll('#cards-section, #reste, [id^="cartes"]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                navbar.classList.add("scrolled"); // Applique la classe lorsque la section est sous la navbar
            } else {
                navbar.classList.remove("scrolled"); // Retire la classe sinon
            }
        });
    }, {
        root: null, // Fenêtre d'affichage comme zone d'observation
        rootMargin: "0px 0px -100%", // Se déclenche quand la section atteint le haut de l'écran
        threshold: 0
    });

    sections.forEach((section) => observer.observe(section));
});