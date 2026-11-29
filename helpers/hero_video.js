// Κινούμενο φόντο: παίζει μόνο αν ο χρήστης δεν έχει ζητήσει λιγότερη κίνηση.
// Χωρίς αυτό (ή χωρίς JS) φαίνεται μόνο η στατική εικόνα (poster).
document.addEventListener('DOMContentLoaded', () => {
    const video = document.querySelector('.hero-bg');
    if (!video) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    function update() {
        if (reduced.matches) {
            video.pause();
        } else {
            video.play().catch(() => {}); // ο browser μπορεί να μπλοκάρει το autoplay: μένει το poster
        }
    }

    update();
    reduced.addEventListener('change', update);
});
