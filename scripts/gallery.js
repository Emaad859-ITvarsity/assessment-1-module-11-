// scripts/gallery.js - Advanced App Gallery Lightbox

document.addEventListener('DOMContentLoaded', function () {
    const gallery = document.getElementById('gallery');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.close');

    gallery.addEventListener('click', function (e) {
        if (e.target.tagName === 'IMG') {
            lightbox.classList.add('active');
            lightboxImg.src = e.target.src;
            lightboxImg.alt = e.target.alt;
        }
    });

    closeBtn.addEventListener('click', function () {
        lightbox.classList.remove('active');
        lightboxImg.src = '';
    });

    // Close lightbox on background click
    lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
            lightboxImg.src = '';
        }
    });

    // Optional: Close on ESC key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            lightbox.classList.remove('active');
            lightboxImg.src = '';
        }
    });
});
