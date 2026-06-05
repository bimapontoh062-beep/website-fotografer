// Lightbox system
const modal = document.getElementById('lightboxModal');
const modalImg = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');
const closeModalBtn = document.querySelector('.close-modal');

const galleryItems = document.querySelectorAll('.gallery-item');

function openLightbox(imgSrc, title) {
  modal.style.display = 'flex';
  modalImg.src = imgSrc;
  modalCaption.textContent = title || 'Tanpa judul';
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  modal.style.display = 'none';
  document.body.style.overflow = '';
  modalImg.src = '';
}

galleryItems.forEach(item => {
  const imgElement = item.querySelector('img');
  const captionTitle = item.querySelector('.gallery-caption h4')?.innerText || item.getAttribute('data-title') || 'Karya Fotografi';
  let imgSrc = imgElement.src;
  const dataImg = item.getAttribute('data-img');
  if (dataImg && dataImg.trim() !== '') imgSrc = dataImg;

  item.addEventListener('click', (e) => {
    e.stopPropagation();
    openLightbox(imgSrc, captionTitle);
  });
});

modal.addEventListener('click', (e) => {
  if (e.target === modal || e.target === closeModalBtn) {
    closeLightbox();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.style.display === 'flex') {
    closeLightbox();
  }
});

// Contact form handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('â¨ Terima kasih! Pesan Anda telah terkirim. Elena akan membalas dalam 48 jam.');
    contactForm.reset();
  });
}

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function updateActiveLink() {
  let scrollPos = window.scrollY + 120;
  sections.forEach(sec => {
    const secTop = sec.offsetTop;
    const secHeight = sec.offsetHeight;
    const sectionId = sec.getAttribute('id');
    if (scrollPos >= secTop && scrollPos < secTop + secHeight) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveLink);
window.addEventListener('load', updateActiveLink);