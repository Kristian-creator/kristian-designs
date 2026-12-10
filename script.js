
document.addEventListener("DOMContentLoaded", function () {

    const designImages = document.querySelectorAll(".design-card img");

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const closeLightbox = document.getElementById("closeLightbox");

    console.log("Design images found:", designImages.length);

    if (!lightbox || !lightboxImage || !closeLightbox) {
        console.error("Lightbox HTML elements are missing!");
        return;
    }

    designImages.forEach(function (image) {

        image.style.cursor = "pointer";

        image.addEventListener("click", function () {

            lightboxImage.src = image.src;
            lightbox.style.display = "flex";

        });

    });

    closeLightbox.addEventListener("click", function () {
        lightbox.style.display = "none";
    });

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            lightbox.style.display = "none";
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            lightbox.style.display = "none";
        }
    });

});
