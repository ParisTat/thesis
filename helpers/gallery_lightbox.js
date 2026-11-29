// Περιμένουμε να φορτωθεί το DOM
document.addEventListener('DOMContentLoaded', () => {
    // Επιλέγουμε όλες τις εικόνες μέσα στο div με κλάση 'gallery-grid'
    const galleryImages = document.querySelectorAll('.gallery-grid img');
    // Επιλέγουμε το lightbox container
    const lightbox = document.getElementById('lightbox');
    // Επιλέγουμε το στοιχείο img μέσα στο lightbox
    const lightboxImg = document.getElementById('lightbox-img');
    // Επιλέγουμε το caption για να εμφανίζουμε alt text
    const lightboxCaption = document.getElementById('lightboxCaption');
    // Επιλέγουμε το κουμπί κλεισίματος
    const closeBtn = document.querySelector('.lightbox .close');
    // Επιλέγουμε τα κουμπιά πλοήγησης
    const nextBtn = document.querySelector('.lightbox .next');
    const prevBtn = document.querySelector('.lightbox .prev');

    let currentIndex = 0; // Δείκτης της τρέχουσας εικόνας
    let opener = null; // Το στοιχείο που άνοιξε το lightbox, για να του επιστραφεί η εστίαση

    const isOpen = () => lightbox.style.display === 'flex';

    /**
     * Εμφανίζει την εικόνα με index στο lightbox
     */
    function showImage(index) {
        const img = galleryImages[index];
        // Το πλέγμα δείχνει μικρογραφία· το lightbox φορτώνει την πλήρη εικόνα (data-full)
        lightboxImg.src = img.dataset.full || img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = img.alt;
        currentIndex = index;
        lightbox.style.display = 'flex';
    }

    // Ανοίγει το lightbox και μεταφέρει την εστίαση μέσα σε αυτό
    function openLightbox(index, trigger) {
        opener = trigger;
        showImage(index);
        closeBtn.focus();
    }

    // Κλείνει το lightbox και επιστρέφει την εστίαση στην εικόνα που το άνοιξε
    function closeLightbox() {
        lightbox.style.display = 'none';
        if (opener) opener.focus();
    }

    // Αν αλλάξει η γλώσσα όσο είναι ανοιχτό το lightbox, ενημερώνεται η λεζάντα (το alt των εικόνων μεταφράζεται από το i18n)
    document.addEventListener('languagechange', () => {
        if (!isOpen()) return;
        const img = galleryImages[currentIndex];
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = img.alt;
    });

    function step(delta) {
        showImage((currentIndex + delta + galleryImages.length) % galleryImages.length);
    }

    // Κάθε εικόνα ανοίγει με click ή με Enter/Space (εστιάζεται με Tab)
    galleryImages.forEach((img, index) => {
        img.tabIndex = 0;
        img.setAttribute('role', 'button');
        img.addEventListener('click', () => openLightbox(index, img));
        img.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(index, img);
            }
        });
    });

    closeBtn.addEventListener('click', closeLightbox);
    nextBtn.addEventListener('click', () => step(1));
    prevBtn.addEventListener('click', () => step(-1));

    // Κλείσιμο του lightbox όταν πατηθεί το background
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Πληκτρολόγιο: Esc κλείνει, ←/→ αλλάζουν εικόνα, Tab κυκλώνει μέσα στο lightbox
    document.addEventListener('keydown', (e) => {
        if (!isOpen()) return;
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowRight') {
            step(1);
        } else if (e.key === 'ArrowLeft') {
            step(-1);
        } else if (e.key === 'Tab') {
            const focusable = [closeBtn, prevBtn, nextBtn];
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    });
});
