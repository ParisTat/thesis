// Το access key του Web3Forms (δημόσιο εκ σχεδιασμού). Ο Πάρις το επικολλά εδώ ανάμεσα στα εισαγωγικά.
// Όσο είναι κενό, η φόρμα ΔΕΝ προσποιείται ότι στέλνει και δείχνει εναλλακτικό τρόπο επικοινωνίας.
// Στο dashboard του Web3Forms περιόρισε το key στο domain paristat.github.io.
const WEB3FORMS_ACCESS_KEY = '';

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const LINKEDIN_URL = "https://www.linkedin.com/in/paris-rafail-tataridis-494767231/";
// Όρια ίδια με του portfolio
const NAME_MAX = 100;
const EMAIL_MAX = 254;
const MESSAGE_MIN = 10;
const MESSAGE_MAX = 5000;
// Χρώματα με επαρκή αντίθεση (WCAG AA) πάνω στο σκούρο φόντο
const COLOR_ERROR = "#ff9a9a";
const COLOR_OK = "#7ee787";
const COLOR_INFO = "#e6e6e6";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Περιμένουμε να φορτωθεί το DOM
document.addEventListener("DOMContentLoaded", function () {
    // Επιλέγουμε το στοιχείο της φόρμας
    const form = document.getElementById("contactForm");
    // Επιλέγουμε το div που θα εμφανίζει μηνύματα επιτυχίας ή λάθους
    const statusDiv = document.getElementById("form-status");

    // Αν δεν υπάρχει η φόρμα ή το status div, σταματάμε
    if (!form || !statusDiv) return;

    const submitButton = form.querySelector('button[type="submit"]');

    // Εμφανίζει μήνυμα (μόνο με textContent, ποτέ innerHTML) με το αντίστοιχο χρώμα
    function showStatus(text, color) {
        statusDiv.textContent = text;
        statusDiv.style.color = color;
    }

    // Μήνυμα με σύνδεσμο προς το LinkedIn ως εναλλακτική επικοινωνία
    function showFallback(text) {
        showStatus(text + " Μπορείς να επικοινωνήσεις μαζί μου στο ", COLOR_ERROR);
        const link = document.createElement("a");
        link.href = LINKEDIN_URL;
        link.target = "_blank";
        link.rel = "noopener";
        link.textContent = "LinkedIn";
        statusDiv.appendChild(link);
        statusDiv.appendChild(document.createTextNode("."));
    }

    // Όταν υποβληθεί η φόρμα
    form.addEventListener("submit", async function (e) {
        e.preventDefault(); // Ακυρώνουμε το default submit
        if (submitButton && submitButton.disabled) return; // Ήδη σε εξέλιξη

        // Παίρνουμε τα πεδία και αφαιρούμε τα περιττά κενά
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        // Έλεγχος αν όλα τα πεδία είναι συμπληρωμένα και το email έχει σωστή μορφή
        if (!name || !email || !message) {
            showStatus("Συμπλήρωσε όλα τα πεδία.", COLOR_ERROR);
            return;
        }
        if (name.length > NAME_MAX) {
            showStatus("Το όνομα δεν μπορεί να ξεπερνά τους " + NAME_MAX + " χαρακτήρες.", COLOR_ERROR);
            return;
        }
        if (email.length > EMAIL_MAX || !EMAIL_PATTERN.test(email)) {
            showStatus("Γράψε μια έγκυρη διεύθυνση email (έως " + EMAIL_MAX + " χαρακτήρες).", COLOR_ERROR);
            return;
        }
        if (message.length < MESSAGE_MIN || message.length > MESSAGE_MAX) {
            showStatus("Το μήνυμα πρέπει να έχει από " + MESSAGE_MIN + " έως " + MESSAGE_MAX + " χαρακτήρες.", COLOR_ERROR);
            return;
        }

        // Honeypot: οι άνθρωποι δεν βλέπουν το πεδίο, τα bots το συμπληρώνουν. Δεν στέλνουμε τίποτα.
        const botcheck = form.querySelector('input[name="botcheck"]');
        if (botcheck && botcheck.value) {
            showStatus("Το μήνυμά σου στάλθηκε με επιτυχία!", COLOR_OK);
            form.reset();
            return;
        }

        // Χωρίς key δεν προσποιούμαστε ότι στέλνουμε
        if (!WEB3FORMS_ACCESS_KEY) {
            showFallback("Η αποστολή μηνυμάτων από τη φόρμα δεν είναι ακόμη διαθέσιμη.");
            return;
        }

        const formData = new FormData();
        formData.append("access_key", WEB3FORMS_ACCESS_KEY);
        formData.append("subject", "Νέο μήνυμα από το thesis site");
        formData.append("from_name", name);
        formData.append("name", name);
        formData.append("email", email);
        formData.append("replyto", email);
        formData.append("botcheck", botcheck ? botcheck.value : "");
        formData.append("message", message);

        // Απενεργοποιούμε το κουμπί όσο γίνεται η αποστολή
        if (submitButton) submitButton.disabled = true;
        showStatus("Αποστολή…", COLOR_INFO);

        try {
            const response = await fetch(WEB3FORMS_ENDPOINT, { method: "POST", body: formData });
            let data = null;
            try {
                data = await response.json();
            } catch (parseError) {
                data = null;
            }

            if (response.ok && data && data.success) {
                showStatus("Το μήνυμά σου στάλθηκε με επιτυχία!", COLOR_OK);
                form.reset();
            } else {
                showFallback("Δεν ήταν δυνατή η αποστολή του μηνύματος. Δοκίμασε ξανά αργότερα.");
            }
        } catch (networkError) {
            showFallback("Πρόβλημα σύνδεσης: το μήνυμα δεν στάλθηκε.");
        } finally {
            if (submitButton) submitButton.disabled = false;
        }
    });
});
