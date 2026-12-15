// Sélectionne les images de la galerie
const images = document.querySelectorAll('.card-image, .card-wide-image, .card-grpahisme');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close');

// Fonction pour afficher l'image en grand
images.forEach((image) => {
    image.addEventListener('click', () => {
        lightbox.style.display = 'flex'; // Affiche la lightbox
        lightboxImg.src = image.src; // Change la source de l'image
    });
});

// Fermer la lightbox en cliquant sur le bouton "fermer" ou en cliquant à l'extérieur
closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = 'none';
    }
});
