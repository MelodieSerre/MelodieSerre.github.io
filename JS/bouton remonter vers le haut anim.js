document.addEventListener("DOMContentLoaded", () => {
    const scrollButton = document.querySelector(".scroll-arrow");

    scrollButton.addEventListener("click", function (e) {
        e.preventDefault(); // Empêche le scroll direct
        window.scrollTo({
            top: 0, // Remonte en haut de la page
            behavior: "smooth" // Défilement fluide
        });
    });
});
