// ===== NAVBAR & TOMBOL KE ATAS (saat scroll) =====
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    backToTop.classList.toggle('show', window.scrollY > 500);
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ===== MENU HP =====
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('active');
    menuToggle.textContent = isOpen ? '✕' : '☰';
});

navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.textContent = '☰';
    });
});


// ===== ANIMASI REVEAL =====
const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealItems.forEach(el => revealObserver.observe(el));
} else {
    revealItems.forEach(el => el.classList.add('active'));
}


// ===== LIGHTBOX FOTO + TEKS =====
const zoomImages = Array.from(document.querySelectorAll('.zoomable-image'));
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbNumber = document.getElementById('lbNumber');
const lbTag = document.getElementById('lbTag');
const lbTitle = document.getElementById('lbTitle');
const lbDesc = document.getElementById('lbDesc');
const lbMembers = document.getElementById('lbMembers');
const lbMore = document.getElementById('lbMore');
let currentImage = 0;

function showImage(i) {
    currentImage = (i + zoomImages.length) % zoomImages.length;

    const img = zoomImages[currentImage];
    const card = img.closest('.action-card');

    // foto
    lbImg.src = img.src;
    lbImg.alt = img.alt;

    // teks diambil otomatis dari kartu yang diklik
    lbNumber.textContent = card.querySelector('.action-number').textContent;
    lbTag.textContent = card.querySelector('.action-tag').textContent;
    lbTitle.textContent = card.querySelector('h3').textContent;
    lbDesc.textContent = card.querySelector('.action-content p').textContent.trim();
    lbMembers.innerHTML = card.querySelector('.action-members').innerHTML;
}

function openLightbox(i) {
    showImage(i);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

zoomImages.forEach((img, i) => {
    img.addEventListener('click', () => openLightbox(i));
});

document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lbPrev').addEventListener('click', () => showImage(currentImage - 1));
document.getElementById('lbNext').addEventListener('click', () => showImage(currentImage + 1));

// tombol Selengkapnya di lightbox: tutup lightbox, lalu jalankan link kartunya
lbMore.addEventListener('click', e => {
    e.preventDefault();
    const card = zoomImages[currentImage].closest('.action-card');
    closeLightbox();
    card.querySelector('.action-link').click();
});

// klik area gelap = tutup
lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
});

// keyboard: Esc tutup, panah kiri/kanan pindah foto
document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showImage(currentImage - 1);
    if (e.key === 'ArrowRight') showImage(currentImage + 1);
});


// ===== SELENGKAPNYA -> VIDEO =====
const kindnessVideo = document.getElementById('kindnessVideo');

document.querySelectorAll('.action-link').forEach(link => {
    // tombol di dalam lightbox ditangani terpisah di atas
    if (link.id === 'lbMore') return;

    link.addEventListener('click', e => {
        e.preventDefault();

        const time = parseFloat(link.dataset.time) || 0;

        document.getElementById('video').scrollIntoView({ behavior: 'smooth' });

        const playFrom = () => {
            kindnessVideo.currentTime = time;
            kindnessVideo.play().catch(() => {});
        };

        if (kindnessVideo.readyState >= 1) {
            playFrom();
        } else {
            kindnessVideo.addEventListener('loadedmetadata', playFrom, { once: true });
            kindnessVideo.load();
        }
    });
});