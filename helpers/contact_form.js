// Το access key του Web3Forms (δημόσιο εκ σχεδιασμού). Ο Πάρις το επικολλά εδώ ανάμεσα στα εισαγωγικά.
// Όσο είναι κενό, η φόρμα ΔΕΝ προσποιείται ότι στέλνει και δείχνει εναλλακτικό τρόπο επικοινωνίας.
// Στο dashboard του Web3Forms περιόρισε το key στο domain paristat.github.io.
const WEB3FORMS_ACCESS_KEY = 'd43d7422-0a5e-4037-86e2-004b5d48168c';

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

    // Το τελευταίο μήνυμα, ώστε να ξαναγράφεται στη νέα γλώσσα όταν αλλάζει η γλώσσα
    let lastStatus = null;

    // Μετάφραση με το i18n (τα ελληνικά είναι το fallback)
    function tr(key, fallback, vars) {
        return window.i18n.t(key, fallback, vars);
    }

    // Γράφει το τελευταίο μήνυμα (μόνο με textContent, ποτέ innerHTML) με το αντίστοιχο χρώμα
    function renderStatus() {
        if (!lastStatus) return;
        const s = lastStatus;
        const text = tr(s.key, s.fallback, s.vars);
        statusDiv.style.color = s.color;
        if (!s.withLink) {
            statusDiv.textContent = text;
            return;
        }
        // Μήνυμα με σύνδεσμο προς το LinkedIn ως εναλλακτική επικοινωνία
        statusDiv.textContent = text + " " + tr("contact.fb.lead", "Μπορείς να επικοινωνήσεις μαζί μου στο") + " ";
        const link = document.createElement("a");
        link.href = LINKEDIN_URL;
        link.target = "_blank";
        link.rel = "noopener";
        link.textContent = "LinkedIn";
        statusDiv.appendChild(link);
        statusDiv.appendChild(document.createTextNode("."));
    }

    function showStatus(key, fallback, color, vars) {
        lastStatus = { key: key, fallback: fallback, color: color, vars: vars, withLink: false };
        renderStatus();
    }

    function showFallback(key, fallback) {
        lastStatus = { key: key, fallback: fallback, color: COLOR_ERROR, vars: null, withLink: true };
        renderStatus();
    }

    document.addEventListener("languagechange", renderStatus);

    // Σήμανση πεδίων με σφάλμα: aria-invalid="true" (κόκκινο πλαίσιο από το CSS) και εστίαση στο πρώτο
    const fields = Array.from(form.querySelectorAll("#name, #email, #message"));

    function clearInvalid() {
        fields.forEach(function (f) { f.removeAttribute("aria-invalid"); f.removeAttribute("aria-describedby"); });
    }

    function markInvalid(invalidFields) {
        clearInvalid();
        invalidFields.forEach(function (f) {
            f.setAttribute("aria-invalid", "true");
            f.setAttribute("aria-describedby", "form-status");
        });
        if (invalidFields.length) invalidFields[0].focus();
    }

    // Όταν ο χρήστης διορθώνει ένα πεδίο, φεύγει η σήμανση σφάλματος από αυτό
    fields.forEach(function (f) {
        f.addEventListener("input", function () { f.removeAttribute("aria-invalid"); });
    });

    // Όταν υποβληθεί η φόρμα
    form.addEventListener("submit", async function (e) {
        e.preventDefault(); // Ακυρώνουμε το default submit
        if (submitButton && submitButton.disabled) return; // Ήδη σε εξέλιξη

        // Παίρνουμε τα πεδία και αφαιρούμε τα περιττά κενά
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        clearInvalid();
        const nameField = document.getElementById("name");
        const emailField = document.getElementById("email");
        const messageField = document.getElementById("message");

        // Έλεγχος αν όλα τα πεδία είναι συμπληρωμένα και το email έχει σωστή μορφή
        if (!name || !email || !message) {
            markInvalid([[name, nameField], [email, emailField], [message, messageField]]
                .filter(function (pair) { return !pair[0]; }).map(function (pair) { return pair[1]; }));
            showStatus("contact.err.empty", "Συμπλήρωσε όλα τα πεδία.", COLOR_ERROR);
            return;
        }
        if (name.length > NAME_MAX) {
            markInvalid([nameField]);
            showStatus("contact.err.name", "Το όνομα δεν μπορεί να ξεπερνά τους {n} χαρακτήρες.", COLOR_ERROR, { n: NAME_MAX });
            return;
        }
        if (email.length > EMAIL_MAX || !EMAIL_PATTERN.test(email)) {
            markInvalid([emailField]);
            showStatus("contact.err.email", "Γράψε μια έγκυρη διεύθυνση email (έως {n} χαρακτήρες).", COLOR_ERROR, { n: EMAIL_MAX });
            return;
        }
        if (message.length < MESSAGE_MIN || message.length > MESSAGE_MAX) {
            markInvalid([messageField]);
            showStatus("contact.err.message", "Το μήνυμα πρέπει να έχει από {min} έως {max} χαρακτήρες.", COLOR_ERROR, { min: MESSAGE_MIN, max: MESSAGE_MAX });
            return;
        }

        // Honeypot: οι άνθρωποι δεν βλέπουν το πεδίο, τα bots το συμπληρώνουν. Δεν στέλνουμε τίποτα.
        const botcheck = form.querySelector('input[name="botcheck"]');
        if (botcheck && botcheck.value) {
            showStatus("contact.ok", "Το μήνυμά σου στάλθηκε με επιτυχία!", COLOR_OK);
            form.reset();
            return;
        }

        // Χωρίς key δεν προσποιούμαστε ότι στέλνουμε
        if (!WEB3FORMS_ACCESS_KEY) {
            showFallback("contact.fb.unavailable", "Η αποστολή μηνυμάτων από τη φόρμα δεν είναι ακόμη διαθέσιμη.");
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
        showStatus("contact.sending", "Αποστολή…", COLOR_INFO);

        try {
            const response = await fetch(WEB3FORMS_ENDPOINT, { method: "POST", body: formData });
            let data = null;
            try {
                data = await response.json();
            } catch (parseError) {
                data = null;
            }

            if (response.ok && data && data.success) {
                showStatus("contact.ok", "Το μήνυμά σου στάλθηκε με επιτυχία!", COLOR_OK);
                form.reset();
            } else {
                showFallback("contact.fb.failed", "Δεν ήταν δυνατή η αποστολή του μηνύματος. Δοκίμασε ξανά αργότερα.");
            }
        } catch (networkError) {
            showFallback("contact.fb.network", "Πρόβλημα σύνδεσης: το μήνυμα δεν στάλθηκε.");
        } finally {
            if (submitButton) submitButton.disabled = false;
        }
    });
});
