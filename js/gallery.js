/* ==========================================
   PARA GABRIANA
   Galería de fotografías
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const galleryGrid = document.getElementById("galleryGrid");

    if (!galleryGrid) {
        console.error("No se encontró el contenedor de fotografías.");
        return;
    }

    const photos = [
        "1.jpeg",
        "2.jpeg",
        "3.jpeg",
        "4.jpeg",
        "5.jpeg",
        "6.jpeg",
        "7.jpeg",
        "8.jpeg",
        "9.jpeg",
        "10.jpeg",
        "11.jpeg",
        "12.jpeg",
        "13.jpeg",
        "WhatsApp Image 2026-12-26 at 2.12.05 PM.jpeg"
    ];

    photos.forEach((photo, index) => {

        const photoContainer = document.createElement("div");
        photoContainer.classList.add("gallery-item");

        const image = document.createElement("img");

        image.src = `assets/images/${encodeURIComponent(photo)}`;
        image.alt = `Fotografía ${index + 1} de Gabriana`;
        image.loading = "lazy";

        photoContainer.appendChild(image);
        galleryGrid.appendChild(photoContainer);

    });

    function revealPhotos() {

        const galleryItems = galleryGrid.querySelectorAll(".gallery-item");

        galleryItems.forEach((item, index) => {

            window.setTimeout(() => {
                item.classList.add("is-visible");
            }, index * 180);

        });

    }

    // Permite activar la animación cuando se muestra la galería.
    window.revealGabrianaGallery = revealPhotos;

});