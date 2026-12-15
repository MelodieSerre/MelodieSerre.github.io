document.querySelector('.nav-links a[href="#apropos"]').addEventListener('click', function (e) {
    e.preventDefault(); // Empêche le comportement par défaut du lien
    window.location.href = "index.html#apropos"; // Redirige vers la page d'accueil, section "À propos"
});