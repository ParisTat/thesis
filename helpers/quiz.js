// Λίστα με τις ερωτήσεις και τις απαντήσεις του κουίζ
// Κάθε ερώτηση ελέγχει κάτι που διδάσκει η σελίδα Theory (ή το ιστορικό της υπόβαθρο).
// Οι επιλογές μπορούν να είναι ολόκληρες προτάσεις· το layout τις τυλίγει σε πολλές γραμμές.
const questions = [
    {
        question: "Ποιος πρότεινε πρώτος, στα τέλη του 18ου αιώνα, την ύπαρξη «σκοτεινών άστρων», από τα οποία ούτε το φως δεν μπορεί να διαφύγει;",
        optionA: "Ο John Michell",
        optionB: "Ο Albert Einstein",
        optionC: "Ο Stephen Hawking",
        optionD: "Ο Karl Schwarzschild",
        correctOption: "optionA"
    },
    {
        question: "Τι είναι ο ορίζοντας γεγονότων μιας μαύρης τρύπας;",
        optionA: "Μια στερεή επιφάνεια πάνω στην οποία προσκρούει η ύλη που πέφτει στη μαύρη τρύπα",
        optionB: "Το όριο πέρα από το οποίο τίποτα, ούτε καν το φως, δεν μπορεί να επιστρέψει",
        optionC: "Ο δίσκος από αέριο που περιστρέφεται γύρω από τη μαύρη τρύπα",
        optionD: "Το σημείο στο κέντρο όπου η πυκνότητα γίνεται άπειρη",
        correctOption: "optionB"
    },
    {
        question: "Τι είναι η μοναδικότητα στο κέντρο μιας μαύρης τρύπας;",
        optionA: "Το όριο πέρα από το οποίο το φως δεν μπορεί να διαφύγει",
        optionB: "Ο πυρήνας του άστρου που κατέρρευσε, ο οποίος συνεχίζει να καίει καύσιμο",
        optionC: "Το σημείο όπου, σύμφωνα με τη Γενική Σχετικότητα, η πυκνότητα γίνεται άπειρη",
        optionD: "Η περιοχή όπου ο χωροχρόνος περιστρέφεται μαζί με τη μαύρη τρύπα",
        correctOption: "optionC"
    },
    {
        question: "Ποια δήλωση για τον δίσκο συσσώρευσης είναι σωστή;",
        optionA: "Είναι το εσωτερικό της μαύρης τρύπας και υπάρχει σε κάθε μαύρη τρύπα",
        optionB: "Είναι ο ορίζοντας γεγονότων όπως φαίνεται από το πλάι",
        optionC: "Είναι ένα στρώμα φωτός που έχει παγιδευτεί στη μοναδικότητα",
        optionD: "Είναι θερμό αέριο που περιστρέφεται γύρω από τη μαύρη τρύπα, χωρίς να είναι μέρος της",
        correctOption: "optionD"
    },
    {
        question: "Η ίδια η μαύρη τρύπα δεν εκπέμπει φως. Πώς μπορούμε τότε να ανιχνεύσουμε μια μαύρη τρύπα που έχει δίσκο συσσώρευσης;",
        optionA: "Το αέριο του δίσκου θερμαίνεται σε ακραίες θερμοκρασίες και εκπέμπει ακτίνες Χ, που τις καταγράφουν τα τηλεσκόπια",
        optionB: "Ο ορίζοντας γεγονότων λάμπει με ορατό φως, όπως η επιφάνεια ενός άστρου",
        optionC: "Η μοναδικότητα εκπέμπει ραδιοκύματα που φτάνουν ως τη Γη",
        optionD: "Ο ήχος της μεταδίδεται μέσα από το διαστρικό αέριο και φτάνει στα όργανά μας",
        correctOption: "optionA"
    },
    {
        question: "Γιατί η σύντηξη του σιδήρου σηματοδοτεί το τέλος της ζωής ενός πολύ μεγάλου άστρου;",
        optionA: "Επειδή ο σίδηρος είναι ραδιενεργός και διαλύει τον πυρήνα του άστρου",
        optionB: "Επειδή δεν αποδίδει ενέργεια, οπότε ο πυρήνας χάνει την πίεση που τον στήριζε απέναντι στη βαρύτητα",
        optionC: "Επειδή ο σίδηρος απορροφά όλο το υδρογόνο που απομένει στο άστρο",
        optionD: "Επειδή ο σίδηρος αυξάνει τη βαρύτητα του άστρου, χωρίς να αλλάζει την πίεση",
        correctOption: "optionB"
    },
    {
        question: "Τι προκαλεί την έκρηξη σουπερνόβα σε ένα πολύ μεγάλο άστρο;",
        optionA: "Η σύγκρουσή του με ένα γειτονικό άστρο",
        optionB: "Η απότομη αύξηση της σύντηξης υδρογόνου στο εξωτερικό του στρώμα",
        optionC: "Η κατάρρευση του πυρήνα του, που εκτινάσσει τα εξωτερικά στρώματα στο διάστημα",
        optionD: "Η απορρόφηση μιας μαύρης τρύπας από το άστρο",
        correctOption: "optionC"
    },
    {
        question: "Τι μπορεί να απομείνει από τον πυρήνα ενός πολύ μεγάλου άστρου μετά από μια σουπερνόβα;",
        optionA: "Πάντα μια μαύρη τρύπα, ανεξάρτητα από τη μάζα του πυρήνα",
        optionB: "Ένα πλανητικό νεφέλωμα χωρίς κανένα συμπαγές υπόλειμμα",
        optionC: "Ένας κόκκινος γίγαντας που ξεκινά να συντήκει υδρογόνο από την αρχή",
        optionD: "Ένας αστέρας νετρονίων ή, αν ο πυρήνας έχει αρκετή μάζα, μια μαύρη τρύπα",
        correctOption: "optionD"
    },
    {
        question: "Τι είναι μια «αποτυχημένη σουπερνόβα»;",
        optionA: "Ένα μεγάλο άστρο που πιθανότατα καταρρέει σε μαύρη τρύπα σχεδόν χωρίς έκρηξη",
        optionB: "Μια έκρηξη που διαλύει εντελώς το άστρο και δεν αφήνει κανένα υπόλειμμα",
        optionC: "Μια σουπερνόβα που φαίνεται από τη Γη δύο φορές λόγω βαρυτικού φακού",
        optionD: "Μια μαύρη τρύπα που εξαφανίζεται, επειδή το άστρο της επιστρέφει στην κανονική του μορφή",
        correctOption: "optionA"
    },
    {
        question: "Ποια είναι, περίπου, η ελάχιστη μάζα του συμπαγούς υπολείμματος ώστε να μη σταθεροποιηθεί ως αστέρας νετρονίων αλλά να γίνει μαύρη τρύπα;",
        optionA: "Περίπου 0,5 ηλιακές μάζες",
        optionB: "Περίπου 1,4 ηλιακές μάζες",
        optionC: "Περίπου 2 έως 3 ηλιακές μάζες",
        optionD: "Περίπου 1.000 ηλιακές μάζες",
        correctOption: "optionC"
    },
    {
        question: "Ποιο είδος μαύρης τρύπας δημιουργείται από την κατάρρευση ενός πολύ μεγάλου άστρου;",
        optionA: "Η αστρική μαύρη τρύπα",
        optionB: "Η υπερμεγέθης μαύρη τρύπα",
        optionC: "Η πρωτογενής μαύρη τρύπα",
        optionD: "Καμία, επειδή οι μαύρες τρύπες δεν σχηματίζονται ποτέ από άστρα",
        correctOption: "optionA"
    },
    {
        question: "Ποιο είδος μαύρης τρύπας έχει μάζα ανάμεσα σε αυτή των αστρικών και των υπερμεγέθων και πιθανόν σχηματίζεται από τη συγχώνευση πολλών αστρικών μαύρων τρυπών;",
        optionA: "Η πρωτογενής μαύρη τρύπα",
        optionB: "Η ενδιάμεση μαύρη τρύπα",
        optionC: "Η περιστρεφόμενη μαύρη τρύπα Kerr",
        optionD: "Ο αστέρας νετρονίων",
        correctOption: "optionB"
    },
    {
        question: "Ποιο είδος μαύρης τρύπας έχει μάζα εκατομμυρίων έως και δισεκατομμυρίων φορών τη μάζα του Ήλιου;",
        optionA: "Η αστρική μαύρη τρύπα",
        optionB: "Η πρωτογενής μαύρη τρύπα",
        optionC: "Η υπερμεγέθης μαύρη τρύπα",
        optionD: "Η ενδιάμεση μαύρη τρύπα",
        correctOption: "optionC"
    },
    {
        question: "Ποια μαύρη τρύπα βρίσκεται στο κέντρο του Γαλαξία μας;",
        optionA: "Ο M87*",
        optionB: "Ο Cygnus X-1",
        optionC: "Ο Gaia BH1",
        optionD: "Ο Τοξότης A*",
        correctOption: "optionD"
    },
    {
        question: "Τι απεικονίζει η πρώτη εικόνα μαύρης τρύπας (M87*, 2019) που δημοσίευσε το Event Horizon Telescope;",
        optionA: "Τη σκιά της μαύρης τρύπας πάνω στο λαμπερό αέριο που την περιβάλλει",
        optionB: "Τη στερεή επιφάνεια της μαύρης τρύπας, φωτισμένη από τα κοντινά άστρα",
        optionC: "Τη μοναδικότητα στο κέντρο της μαύρης τρύπας",
        optionD: "Ένα άστρο ακριβώς τη στιγμή που περνά τον ορίζοντα γεγονότων",
        correctOption: "optionA"
    },
    {
        question: "Τι ανίχνευσε για πρώτη φορά το LIGO το 2015;",
        optionA: "Ακτίνες Χ από τον δίσκο συσσώρευσης του Τοξότη A*",
        optionB: "Βαρυτικά κύματα από τη συγχώνευση δύο μαύρων τρυπών",
        optionC: "Νετρίνα από μια σουπερνόβα στον Γαλαξία μας",
        optionD: "Φως που διέφυγε από το εσωτερικό ενός ορίζοντα γεγονότων",
        correctOption: "optionB"
    },
    {
        question: "Τι είναι η εργόσφαιρα μιας περιστρεφόμενης μαύρης τρύπας;",
        optionA: "Το εσωτερικό του ορίζοντα γεγονότων, όπου βρίσκεται η μοναδικότητα",
        optionB: "Το εξωτερικό στρώμα αερίου του δίσκου συσσώρευσης",
        optionC: "Η περιοχή γύρω από μια περιστρεφόμενη μαύρη τρύπα όπου ο χωροχρόνος συμπαρασύρεται τόσο έντονα ώστε κανένα σώμα δεν μπορεί να μείνει ακίνητο",
        optionD: "Το όριο της σκιάς που φαίνεται στις εικόνες του Event Horizon Telescope",
        correctOption: "optionC"
    },
    {
        question: "Τι προβλέπει η διαδικασία Penrose;",
        optionA: "Ότι μια μαύρη τρύπα χάνει σταδιακά μάζα και τελικά εξατμίζεται",
        optionB: "Ότι ένα αντικείμενο που διασπάται στην εργόσφαιρα μπορεί να αφήσει ένα κομμάτι να πέσει μέσα και το άλλο να φύγει με περισσότερη ενέργεια",
        optionC: "Ότι η ύλη του δίσκου συσσώρευσης πέφτει πάντα κατευθείαν στη μοναδικότητα",
        optionD: "Ότι δύο μαύρες τρύπες που συγχωνεύονται εκπέμπουν φως αντί για βαρυτικά κύματα",
        correctOption: "optionB"
    },
    {
        question: "Τι είναι το φαινόμενο spaghettification;",
        optionA: "Η επιμήκυνση ενός αντικειμένου, επειδή η βαρυτική έλξη είναι ισχυρότερη στο κοντινό του άκρο απ' ό,τι στο μακρινό",
        optionB: "Η συμπίεση ενός αντικειμένου σε σφαίρα, καθώς πλησιάζει τη μαύρη τρύπα",
        optionC: "Η διάσπαση της ύλης σε φως όταν περνά τον ορίζοντα γεγονότων",
        optionD: "Η περιστροφή ενός αντικειμένου γύρω από τον άξονά του με όλο και μεγαλύτερη ταχύτητα",
        correctOption: "optionA"
    },
    {
        question: "Πώς λειτουργεί μια μαύρη τρύπα ως βαρυτικός φακός;",
        optionA: "Η μαύρη τρύπα ανακλά το φως των άστρων πάνω στον ορίζοντα γεγονότων, σαν καθρέφτης",
        optionB: "Η μαύρη τρύπα απορροφά όλο το φως, οπότε τα αντικείμενα πίσω της δεν φαίνονται καθόλου",
        optionC: "Η μαύρη τρύπα εκπέμπει φως που μεγεθύνει τα γειτονικά της άστρα",
        optionD: "Η καμπύλωση του χωροχρόνου λυγίζει το φως από αντικείμενα που βρίσκονται πίσω της και παραμορφώνει ή πολλαπλασιάζει την εικόνα τους",
        correctOption: "optionD"
    },
    {
        question: "Τι είναι η ακτίνα Schwarzschild;",
        optionA: "Η ακτίνα στην οποία πρέπει να συμπιεστεί ένα σώμα για να γίνει μαύρη τρύπα (η ακτίνα του ορίζοντα γεγονότων μιας μη περιστρεφόμενης μαύρης τρύπας)",
        optionB: "Η απόσταση από τη μαύρη τρύπα μέχρι το πλησιέστερο άστρο",
        optionC: "Η μέγιστη ακτίνα που φτάνει ένα άστρο πριν εκραγεί ως σουπερνόβα",
        optionD: "Η ακτίνα του δίσκου συσσώρευσης γύρω από τη μαύρη τρύπα",
        correctOption: "optionA"
    },
    {
        question: "Σε περίπου ποια ακτίνα θα έπρεπε να συμπιεστεί η Γη, ώστε να γίνει μαύρη τρύπα;",
        optionA: "Περίπου 9 km",
        optionB: "Περίπου 9 m",
        optionC: "Περίπου 9 mm",
        optionD: "Περίπου 9.000 km",
        correctOption: "optionC"
    },
    {
        question: "Πώς εξηγεί η Γενική Σχετικότητα του Αϊνστάιν τη βαρύτητα;",
        optionA: "Ως μια δύναμη που ασκούν μόνο τα άστρα και οι μαύρες τρύπες",
        optionB: "Ως ηλεκτρομαγνητική έλξη ανάμεσα στα σώματα",
        optionC: "Ως ένα αόρατο υλικό που γεμίζει το διάστημα και ωθεί τα σώματα μεταξύ τους",
        optionD: "Ως αποτέλεσμα της καμπύλωσης του χωροχρόνου από τη μάζα και την ενέργεια",
        correctOption: "optionD"
    },
    {
        question: "Τι είναι οι πρωτογενείς μαύρες τρύπες;",
        optionA: "Υποθετικές μαύρες τρύπες που ίσως σχηματίστηκαν αμέσως μετά τη Μεγάλη Έκρηξη και δεν έχουν επιβεβαιωθεί",
        optionB: "Οι πρώτες μαύρες τρύπες που παρατηρήθηκαν, στο κέντρο του Γαλαξία μας",
        optionC: "Μαύρες τρύπες που σχηματίζονται σήμερα από την κατάρρευση άστρων",
        optionD: "Μαύρες τρύπες που έχουν δημιουργηθεί σε εργαστήριο και μελετώνται άμεσα",
        correctOption: "optionA"
    },
    {
        question: "Αν ο Ήλιος αντικαθιστόταν ξαφνικά από μια μαύρη τρύπα με την ίδια μάζα, τι θα συνέβαινε στις τροχιές των πλανητών;",
        optionA: "Η Γη θα έπεφτε αμέσως μέσα στη μαύρη τρύπα",
        optionB: "Οι πλανήτες θα συνέχιζαν να κινούνται στις ίδιες τροχιές, αφού η βαρυτική έλξη από μακριά θα ήταν η ίδια",
        optionC: "Οι πλανήτες θα εκτοξεύονταν έξω από το Ηλιακό Σύστημα, επειδή η βαρύτητα θα γινόταν απωστική",
        optionD: "Οι τροχιές θα έσφιγγαν σταδιακά, επειδή η μαύρη τρύπα «ρουφά» ό,τι βρίσκεται κοντά της",
        correctOption: "optionB"
    }
]


const QUESTIONS_PER_ROUND = 10 // Πλήθος ερωτήσεων σε κάθε γύρο του quiz (η μοναδική τιμή που το ορίζει)

let shuffledQuestions = [] // Κενός πίνακας για να κρατάει τις τυχαία επιλεγμένες ερωτήσεις
let answerLocked = false // true όσο εμφανίζεται το χρωματικό feedback, ώστε να μην γίνει δεύτερη απάντηση

function handleQuestions() { 
    // Συνάρτηση για να ανακατεύει και να τοποθετεί QUESTIONS_PER_ROUND ερωτήσεις στον πίνακα shuffledQuestions
    while (shuffledQuestions.length < QUESTIONS_PER_ROUND) {
        const random = questions[Math.floor(Math.random() * questions.length)]
        if (!shuffledQuestions.includes(random)) {
            shuffledQuestions.push(random)
        }
    }
}


let questionNumber = 1 // Κρατάει τον τρέχοντα αριθμό της ερώτησης
let playerScore = 0  // Κρατάει το σκορ του παίκτη
let wrongAttempt = 0 // Πλήθος των λανθασμένων απαντήσεων που επέλεξε ο παίκτης
let indexNumber = 0 // Θα χρησιμοποιηθεί για την εμφάνιση της επόμενης ερώτησης

// Συνάρτηση για την εμφάνιση της επόμενης ερώτησης στο DOM
// Επίσης διαχειρίζεται και δείχνει πληροφορίες του παίκτη και του quiz στο DOM
function NextQuestion(index) {
    handleQuestions()
    const currentQuestion = shuffledQuestions[index]
    // Το συνολικό πλήθος ερωτήσεων μπαίνει από τη σταθερά, όχι από το HTML
    document.querySelectorAll(".questions-total").forEach((el) => { el.textContent = QUESTIONS_PER_ROUND })
    document.getElementById("question-number").textContent = questionNumber
    document.getElementById("player-score").textContent = playerScore
    document.getElementById("display-question").textContent = currentQuestion.question;
    document.getElementById("option-one-label").textContent = currentQuestion.optionA;
    document.getElementById("option-two-label").textContent = currentQuestion.optionB;
    document.getElementById("option-three-label").textContent = currentQuestion.optionC;
    document.getElementById("option-four-label").textContent = currentQuestion.optionD;

}


function checkForAnswer() {
    const currentQuestion = shuffledQuestions[indexNumber] // Παίρνει την τρέχουσα ερώτηση
    const currentQuestionAnswer = currentQuestion.correctOption // Παίρνει την απάντηση της τρέχουσας ερώτησης
    const options = document.getElementsByName("option"); // Παίρνει όλα τα στοιχεία στο DOM με όνομα 'option' (σε αυτή την περίπτωση τα radio inputs)
    let correctOption = null

    options.forEach((option) => {
        if (option.value === currentQuestionAnswer) {
            // Παίρνει το σωστό radio input με τη σωστή απάντηση
            correctOption = option.labels[0].id
        }
    })

    // Έλεγχος για να βεβαιωθεί ότι ένα radio input έχει επιλεγεί
        if (options[0].checked === false && options[1].checked === false && options[2].checked === false && options[3].checked == false) {
        document.getElementById('option-modal').style.display = "flex"
        document.getElementById('option-modal-button').focus() // Η εστίαση μπαίνει στο modal για χρήστες πληκτρολογίου
        return false // Δεν έγινε επιλογή: δεν προχωράμε στην επόμενη ερώτηση
    }

    // Έλεγχος αν το επιλεγμένο radio button είναι το ίδιο με την απάντηση (δηλαδή αν ο χρήστης απάντησε σωστά)
    options.forEach((option) => {
        if (option.checked === true && option.value === currentQuestionAnswer) {
            document.getElementById(correctOption).style.backgroundColor = "green"
            playerScore++ // Προσθήκη στο σκορ του παίκτη
            indexNumber++ // Προσθήκη 1 στο index για να εμφανιστεί η επόμενη ερώτηση
            // Καθυστέρηση του αριθμού της ερώτησης μέχρι να φορτώσει η επόμενη ερώτηση
            setTimeout(() => {
                questionNumber++
            }, 1000)
        }

    // Εαν η απάντηση είναι λανθασμένη:    
        else if (option.checked && option.value !== currentQuestionAnswer) {
            const wrongLabelId = option.labels[0].id
            document.getElementById(wrongLabelId).style.backgroundColor = "red"
            document.getElementById(correctOption).style.backgroundColor = "green"
            wrongAttempt++ // Προσθήκη 1 στον αριθμό των λανθασμένων προσπαθειών 
            indexNumber++
            // Καθυστέρηση του αριθμού της ερώτησης μέχρι να φορτώσει η επόμενη ερώτηση
            setTimeout(() => {
                questionNumber++
            }, 1000)
        }
    })
    return true
}



// Καλείται όταν πατηθεί το κουμπί επόμενης ερώτησης
function handleNextQuestion() {
    if (answerLocked) return // Ήδη απαντήθηκε: περιμένουμε την επόμενη ερώτηση
    if (!checkForAnswer()) return // Ελέγχει αν ο παίκτης επέλεξε σωστά ή λάθος
    setAnswerLocked(true) // Κλειδώνουμε τις επιλογές και το κουμπί μέχρι να εμφανιστεί η επόμενη ερώτηση
    unCheckRadioButtons()
    // Καθυστέρηση της επόμενης ερώτησης για ένα δευτερόλεπτο 
    setTimeout(() => {
        if (indexNumber < QUESTIONS_PER_ROUND) {
// Δείχνει την επόμενη ερώτηση όσο το index είναι μικρότερο από το πλήθος των ερωτήσεων (το index ξεκινά από 0)
            NextQuestion(indexNumber)
        }
        else {
            handleEndGame()// Τερματίζει το παιχνίδι όταν έχουν απαντηθεί όλες οι ερωτήσεις του γύρου
        }
        resetOptionBackground()
        setAnswerLocked(false)
        // Το κουμπί που είχε την εστίαση απενεργοποιήθηκε, οπότε την επιστρέφουμε στην πρώτη επιλογή (όχι όταν ανοίγει το modal του σκορ)
        if (document.getElementById('score-modal').style.display !== "flex") focusFirstOption()
    }, 1000);
}

// Εστίαση στην πρώτη επιλογή της τρέχουσας ερώτησης, για χρήστες πληκτρολογίου
function focusFirstOption() {
    const firstOption = document.getElementsByName("option")[0]
    if (firstOption) firstOption.focus()
}

// Κλειδώνει ή ξεκλειδώνει τις επιλογές και το κουμπί "Επόμενη ερώτηση"
function setAnswerLocked(locked) {
    answerLocked = locked
    document.getElementsByName("option").forEach((option) => { option.disabled = locked })
    document.getElementById("next-button").disabled = locked
}

// Επαναφορά των επιλογών του background στο null μετά την εμφάνιση των σωστών/λάθος χρωμάτων
function resetOptionBackground() {
    const options = document.getElementsByName("option");
    options.forEach((option) => {
        document.getElementById(option.labels[0].id).style.backgroundColor = ""
    })
}

// Αποεπιλογή όλων των radio buttons για την επόμενη ερώτηση 
function unCheckRadioButtons() {
    const options = document.getElementsByName("option");
    for (let i = 0; i < options.length; i++) {
        options[i].checked = false;
    }
}

// Το σχόλιο του τελικού σκορ (key + ελληνικό κείμενο), ώστε να ξαναγράφεται όταν αλλάζει η γλώσσα
let lastRemark = null

function showRemark() {
    if (lastRemark) document.getElementById('remarks').textContent = window.i18n.t(lastRemark.key, lastRemark.greek)
}
document.addEventListener("languagechange", showRemark)

// Συνάρτηση για όταν έχουν απαντηθεί όλες οι ερωτήσεις
function handleEndGame() {
    let remarkKey = null
    let remark = null
    let remarkColor = null

    // Έλεγχος για την απόδοση του παίκτη και επιλογή αντίστοιχου χρώματος στο σχόλιο
    if (playerScore <= 3) {
        remarkKey = "quiz.remark.bad"
        remark = "Κακή Βαθμολογία! Συνέχισε την προσπάθεια."
        remarkColor = "red"
    }
    else if (playerScore >= 4 && playerScore < 7) {
        remarkKey = "quiz.remark.mid"
        remark = "Μέτρια Βαθμολογία. Μπορείς και καλύτερα."
        remarkColor = "orange"
    }
    else if (playerScore >= 7) {
        remarkKey = "quiz.remark.good"
        remark = "Συγχαρητήρια! Συνέχισε την καλή δουλειά!"
        remarkColor = "green"
    }
    const playerGrade = (playerScore / QUESTIONS_PER_ROUND) * 100

    // Δεδομένα για την εμφάνιση στον πίνακα του σκορ
    lastRemark = { key: remarkKey, greek: remark }
    showRemark()
    document.getElementById('remarks').style.color = remarkColor
    document.getElementById('grade-percentage').textContent = playerGrade
    document.getElementById('wrong-answers').textContent = wrongAttempt
    document.getElementById('right-answers').textContent = playerScore
    document.getElementById('score-modal').style.display = "flex"
    document.getElementById('restart-button').focus()

}

// Κλείσιμο του modal του σκορ, επαναφορά του παιχνιδιού και ανακάτεμα των ερωτήσεων
function closeScoreModal() {
    questionNumber = 1
    playerScore = 0
    wrongAttempt = 0
    indexNumber = 0
    shuffledQuestions = []
    NextQuestion(indexNumber)
    document.getElementById('score-modal').style.display = "none"
    focusFirstOption() // Το κουμπί επανεκκίνησης κρύφτηκε· η εστίαση πάει στη νέα ερώτηση
}

// Συνάρτηση για το κλείσιμο του warning modal
function closeOptionModal() {
    document.getElementById('option-modal').style.display = "none"
    document.getElementById('next-button').focus() // Επιστροφή της εστίασης στο κουμπί που άνοιξε το modal
}
// Πληκτρολόγιο στα modals: το Tab μένει μέσα στο ανοιχτό modal και το Esc κλείνει το modal προειδοποίησης
// (το modal του σκορ κλείνει μόνο με το κουμπί, γιατί επανεκκινεί το παιχνίδι)
document.addEventListener("keydown", (e) => {
    const modal = ['score-modal', 'option-modal']
        .map((id) => document.getElementById(id))
        .find((m) => m && m.style.display === "flex")
    if (!modal) return
    if (e.key === "Escape" && modal.id === 'option-modal') {
        e.preventDefault()
        closeOptionModal()
    } else if (e.key === "Tab") {
        const focusable = modal.querySelectorAll('button, [href], input, [tabindex]:not([tabindex="-1"])')
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (!modal.contains(document.activeElement)) {
            e.preventDefault()
            first.focus()
        } else if (e.shiftKey && document.activeElement === first) {
            e.preventDefault()
            last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault()
            first.focus()
        }
    }
})
