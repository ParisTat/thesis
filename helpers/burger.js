// Περιμένουμε να φορτωθεί το DOM
document.addEventListener('DOMContentLoaded', () => {
    // Επιλέγουμε το κουμπί burger menu
    const menuToggle = document.querySelector('.menu-toggle');
    // Επιλέγουμε το στοιχείο nav
    const nav = document.querySelector('nav');
    // Επιλέγουμε το overlay που εμφανίζεται πίσω από το menu
    const overlay = document.querySelector('.overlay');

    if (menuToggle && nav && overlay) {
        // Ανοίγει ή κλείνει το menu και ενημερώνει το aria-expanded και την ετικέτα του κουμπιού
        function setMenuOpen(open) {
            nav.classList.toggle('active', open);
            menuToggle.setAttribute('aria-expanded', String(open));
            menuToggle.setAttribute('aria-label', open ? 'Κλείσιμο μενού' : 'Άνοιγμα μενού');
            // Αν το menu είναι ενεργό, απενεργοποιούμε το scroll της σελίδας
            document.body.style.overflow = open ? 'hidden' : 'auto';
        }

        // Όταν πατηθεί το burger κουμπί
        menuToggle.addEventListener('click', () => {
            setMenuOpen(!nav.classList.contains('active'));
        });

        // Όταν πατηθεί το overlay (σκοτεινή περιοχή)
        overlay.addEventListener('click', () => {
            setMenuOpen(false);
        });

        // Το πλήκτρο Esc κλείνει το menu και επιστρέφει την εστίαση στο κουμπί
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && nav.classList.contains('active')) {
                setMenuOpen(false);
                menuToggle.focus();
            }
        });
    }
});
