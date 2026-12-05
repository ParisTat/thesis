// Περιμένουμε να φορτωθεί το DOM
document.addEventListener("DOMContentLoaded", () => {
  // Επιλέγουμε όλες τις sections με κλάση 'fp-slide'
  const sections = document.querySelectorAll(".fp-slide");
  // Επιλέγουμε όλα τα dots που χρησιμεύουν για πλοήγηση
  const dots = document.querySelectorAll(".dot");

  /**
   * Θέτει το ενεργό dot με βάση το index
   */
  function setActiveDot(index) {
    dots.forEach(dot => {
      dot.classList.remove("active");
      dot.removeAttribute("aria-current");
    });
    dots[index].classList.add("active");
    dots[index].setAttribute("aria-current", "true");
  }

  /**
   * Υπολογίζει ποιο section έχει το κέντρο του πιο κοντά στο κέντρο του viewport
   * για να τονίσουμε το αντίστοιχο dot
   */
  function getCurrentSectionIndex() {
    let index = 0;
    let minOffset = Infinity;

    sections.forEach((sec, i) => {
      const rect = sec.getBoundingClientRect();
      const offset = Math.abs(rect.top + rect.height / 2 - window.innerHeight / 2);
      if (offset < minOffset) {
        minOffset = offset;
        index = i;
      }
    });

    return index;
  }

  // Όταν γίνεται scroll, ενημερώνουμε ποιο dot είναι ενεργό
  window.addEventListener("scroll", () => {
    const current = getCurrentSectionIndex();
    setActiveDot(current);
  });

  // Προσθέτουμε click στα dots για smooth scroll προς το section
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      // Η ενότητα έρχεται στο ΚΕΝΤΡΟ της οθόνης· χωρίς animation αν ο χρήστης το έχει ζητήσει
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      sections[i].scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
    });
  });

  // Θέτουμε αρχικά το πρώτο dot ως ενεργό
  setActiveDot(0);
});
