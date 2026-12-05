// Ενσωμάτωση του PDF μόνο εκεί που δουλεύει: τα κινητά browsers δεν δείχνουν PDF μέσα σε iframe
// (άδειο μαύρο πλαίσιο). Αλλού μένει η κάρτα με το κουμπί (.pdf-fallback), και το PDF δεν κατεβαίνει καν (16 MB).
(function () {
    var wide = window.matchMedia("(min-width: 769px) and (hover: hover) and (pointer: fine)").matches;
    if (navigator.pdfViewerEnabled === true && wide) {
        document.documentElement.classList.add("pdf-inline");
    }
})();
