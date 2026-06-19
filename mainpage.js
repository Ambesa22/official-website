const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close');
const galleryImages = document.querySelectorAll('.gallery-img');

// Open Lightbox
galleryImages.forEach(img => {
img.addEventListener('click', () => {
lightbox.style.display = 'block';
lightboxImg.src = img.src;
});
});

// Close Lightbox
closeBtn.addEventListener('click', () => {
lightbox.style.display = 'none';
});

// Close on outside click
lightbox.addEventListener('click', (e) => {
if (e.target === lightbox) {
lightbox.style.display = 'none';
}
});


