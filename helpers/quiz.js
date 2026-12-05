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
        correctOption: "optionA",
        en: {
            question: "Who first proposed, in the late 18th century, the existence of \"dark stars\" from which not even light can escape?",
            optionA: "John Michell",
            optionB: "Albert Einstein",
            optionC: "Stephen Hawking",
            optionD: "Karl Schwarzschild"
        }
    },
    {
        question: "Τι είναι ο ορίζοντας γεγονότων μιας μαύρης τρύπας;",
        optionA: "Μια στερεή επιφάνεια πάνω στην οποία προσκρούει η ύλη που πέφτει στη μαύρη τρύπα",
        optionB: "Το όριο πέρα από το οποίο τίποτα, ούτε καν το φως, δεν μπορεί να επιστρέψει",
        optionC: "Ο δίσκος από αέριο που περιστρέφεται γύρω από τη μαύρη τρύπα",
        optionD: "Το σημείο στο κέντρο όπου η πυκνότητα γίνεται άπειρη",
        correctOption: "optionB",
        en: {
            question: "What is the event horizon of a black hole?",
            optionA: "A solid surface on which matter falling into the black hole crashes",
            optionB: "The boundary beyond which nothing, not even light, can return",
            optionC: "The disk of gas orbiting the black hole",
            optionD: "The point at the centre where the density becomes infinite"
        }
    },
    {
        question: "Τι είναι η μοναδικότητα στο κέντρο μιας μαύρης τρύπας;",
        optionA: "Το όριο πέρα από το οποίο το φως δεν μπορεί να διαφύγει",
        optionB: "Ο πυρήνας του άστρου που κατέρρευσε, ο οποίος συνεχίζει να καίει καύσιμο",
        optionC: "Το σημείο όπου, σύμφωνα με τη Γενική Σχετικότητα, η πυκνότητα γίνεται άπειρη",
        optionD: "Η περιοχή όπου ο χωροχρόνος περιστρέφεται μαζί με τη μαύρη τρύπα",
        correctOption: "optionC",
        en: {
            question: "What is the singularity at the centre of a black hole?",
            optionA: "The boundary beyond which light cannot escape",
            optionB: "The core of the collapsed star, which keeps burning fuel",
            optionC: "The point where, according to General Relativity, the density becomes infinite",
            optionD: "The region where spacetime rotates along with the black hole"
        }
    },
    {
        question: "Ποια δήλωση για τον δίσκο συσσώρευσης είναι σωστή;",
        optionA: "Είναι το εσωτερικό της μαύρης τρύπας και υπάρχει σε κάθε μαύρη τρύπα",
        optionB: "Είναι ο ορίζοντας γεγονότων όπως φαίνεται από το πλάι",
        optionC: "Είναι ένα στρώμα φωτός που έχει παγιδευτεί στη μοναδικότητα",
        optionD: "Είναι θερμό αέριο που περιστρέφεται γύρω από τη μαύρη τρύπα, χωρίς να είναι μέρος της",
        correctOption: "optionD",
        en: {
            question: "Which statement about the accretion disk is correct?",
            optionA: "It is the interior of the black hole and exists in every black hole",
            optionB: "It is the event horizon seen edge-on",
            optionC: "It is a layer of light trapped in the singularity",
            optionD: "It is hot gas orbiting the black hole without being part of it"
        }
    },
    {
        question: "Η ίδια η μαύρη τρύπα δεν εκπέμπει φως. Πώς μπορούμε τότε να ανιχνεύσουμε μια μαύρη τρύπα που έχει δίσκο συσσώρευσης;",
        optionA: "Το αέριο του δίσκου θερμαίνεται σε ακραίες θερμοκρασίες και εκπέμπει ακτίνες Χ, που τις καταγράφουν τα τηλεσκόπια",
        optionB: "Ο ορίζοντας γεγονότων λάμπει με ορατό φως, όπως η επιφάνεια ενός άστρου",
        optionC: "Η μοναδικότητα εκπέμπει ραδιοκύματα που φτάνουν ως τη Γη",
        optionD: "Ο ήχος της μεταδίδεται μέσα από το διαστρικό αέριο και φτάνει στα όργανά μας",
        correctOption: "optionA",
        en: {
            question: "A black hole itself emits no light. How, then, can we detect a black hole that has an accretion disk?",
            optionA: "The gas of the disk is heated to extreme temperatures and emits X-rays, which telescopes record",
            optionB: "The event horizon glows with visible light, like the surface of a star",
            optionC: "The singularity emits radio waves that reach Earth",
            optionD: "Its sound travels through interstellar gas and reaches our instruments"
        }
    },
    {
        question: "Γιατί η σύντηξη του σιδήρου σηματοδοτεί το τέλος της ζωής ενός πολύ μεγάλου άστρου;",
        optionA: "Επειδή ο σίδηρος είναι ραδιενεργός και διαλύει τον πυρήνα του άστρου",
        optionB: "Επειδή δεν αποδίδει ενέργεια, οπότε ο πυρήνας χάνει την πίεση που τον στήριζε απέναντι στη βαρύτητα",
        optionC: "Επειδή ο σίδηρος απορροφά όλο το υδρογόνο που απομένει στο άστρο",
        optionD: "Επειδή ο σίδηρος αυξάνει τη βαρύτητα του άστρου, χωρίς να αλλάζει την πίεση",
        correctOption: "optionB",
        en: {
            question: "Why does the fusion of iron mark the end of the life of a very massive star?",
            optionA: "Because iron is radioactive and breaks up the core of the star",
            optionB: "Because fusing iron releases no energy, so the core loses the pressure that supported it against gravity",
            optionC: "Because iron absorbs all the hydrogen left in the star",
            optionD: "Because iron increases the star's gravity without changing the pressure"
        }
    },
    {
        question: "Τι προκαλεί την έκρηξη σουπερνόβα σε ένα πολύ μεγάλο άστρο;",
        optionA: "Η σύγκρουσή του με ένα γειτονικό άστρο",
        optionB: "Η απότομη αύξηση της σύντηξης υδρογόνου στο εξωτερικό του στρώμα",
        optionC: "Η κατάρρευση του πυρήνα του, που εκτινάσσει τα εξωτερικά στρώματα στο διάστημα",
        optionD: "Η απορρόφηση μιας μαύρης τρύπας από το άστρο",
        correctOption: "optionC",
        en: {
            question: "What causes the supernova explosion of a very massive star?",
            optionA: "Its collision with a neighbouring star",
            optionB: "A sudden increase in hydrogen fusion in its outer layer",
            optionC: "The collapse of its core, which blasts the outer layers into space",
            optionD: "The star absorbing a black hole"
        }
    },
    {
        question: "Τι μπορεί να απομείνει από τον πυρήνα ενός πολύ μεγάλου άστρου μετά από μια σουπερνόβα;",
        optionA: "Πάντα μια μαύρη τρύπα, ανεξάρτητα από τη μάζα του πυρήνα",
        optionB: "Ένα πλανητικό νεφέλωμα χωρίς κανένα συμπαγές υπόλειμμα",
        optionC: "Ένας κόκκινος γίγαντας που ξεκινά να συντήκει υδρογόνο από την αρχή",
        optionD: "Ένας αστέρας νετρονίων ή, αν ο πυρήνας έχει αρκετή μάζα, μια μαύρη τρύπα",
        correctOption: "optionD",
        en: {
            question: "What can remain of the core of a very massive star after a supernova?",
            optionA: "Always a black hole, regardless of the mass of the core",
            optionB: "A planetary nebula with no compact remnant at all",
            optionC: "A red giant that starts fusing hydrogen all over again",
            optionD: "A neutron star or, if the core has enough mass, a black hole"
        }
    },
    {
        question: "Τι είναι μια «αποτυχημένη σουπερνόβα»;",
        optionA: "Ένα μεγάλο άστρο που πιθανότατα καταρρέει σε μαύρη τρύπα σχεδόν χωρίς έκρηξη",
        optionB: "Μια έκρηξη που διαλύει εντελώς το άστρο και δεν αφήνει κανένα υπόλειμμα",
        optionC: "Μια σουπερνόβα που φαίνεται από τη Γη δύο φορές λόγω βαρυτικού φακού",
        optionD: "Μια μαύρη τρύπα που εξαφανίζεται, επειδή το άστρο της επιστρέφει στην κανονική του μορφή",
        correctOption: "optionA",
        en: {
            question: "What is a \"failed supernova\"?",
            optionA: "A massive star that probably collapses into a black hole almost without an explosion",
            optionB: "An explosion that completely destroys the star and leaves no remnant",
            optionC: "A supernova that appears twice from Earth because of gravitational lensing",
            optionD: "A black hole that disappears because its star returns to its normal form"
        }
    },
    {
        question: "Ποια είναι, περίπου, η ελάχιστη μάζα του συμπαγούς υπολείμματος ώστε να μη σταθεροποιηθεί ως αστέρας νετρονίων αλλά να γίνει μαύρη τρύπα;",
        optionA: "Περίπου 0,5 ηλιακές μάζες",
        optionB: "Περίπου 1,4 ηλιακές μάζες",
        optionC: "Περίπου 2 έως 3 ηλιακές μάζες",
        optionD: "Περίπου 1.000 ηλιακές μάζες",
        correctOption: "optionC",
        en: {
            question: "Roughly what is the minimum mass of a compact remnant for it not to settle as a neutron star but to become a black hole?",
            optionA: "About 0.5 solar masses",
            optionB: "About 1.4 solar masses",
            optionC: "About 2 to 3 solar masses",
            optionD: "About 1,000 solar masses"
        }
    },
    {
        question: "Ποιο είδος μαύρης τρύπας δημιουργείται από την κατάρρευση ενός πολύ μεγάλου άστρου;",
        optionA: "Η αστρική μαύρη τρύπα",
        optionB: "Η υπερμεγέθης μαύρη τρύπα",
        optionC: "Η πρωτογενής μαύρη τρύπα",
        optionD: "Καμία, επειδή οι μαύρες τρύπες δεν σχηματίζονται ποτέ από άστρα",
        correctOption: "optionA",
        en: {
            question: "Which type of black hole is created by the collapse of a very massive star?",
            optionA: "The stellar black hole",
            optionB: "The supermassive black hole",
            optionC: "The primordial black hole",
            optionD: "None, because black holes never form from stars"
        }
    },
    {
        question: "Ποιο είδος μαύρης τρύπας έχει μάζα ανάμεσα σε αυτή των αστρικών και των υπερμεγέθων και πιθανόν σχηματίζεται από τη συγχώνευση πολλών αστρικών μαύρων τρυπών;",
        optionA: "Η πρωτογενής μαύρη τρύπα",
        optionB: "Η ενδιάμεση μαύρη τρύπα",
        optionC: "Η περιστρεφόμενη μαύρη τρύπα Kerr",
        optionD: "Ο αστέρας νετρονίων",
        correctOption: "optionB",
        en: {
            question: "Which type of black hole has a mass between that of stellar and supermassive ones and probably forms from the merging of many stellar black holes?",
            optionA: "The primordial black hole",
            optionB: "The intermediate-mass black hole",
            optionC: "The rotating Kerr black hole",
            optionD: "The neutron star"
        }
    },
    {
        question: "Ποιο είδος μαύρης τρύπας έχει μάζα εκατομμυρίων έως και δισεκατομμυρίων φορών τη μάζα του Ήλιου;",
        optionA: "Η αστρική μαύρη τρύπα",
        optionB: "Η πρωτογενής μαύρη τρύπα",
        optionC: "Η υπερμεγέθης μαύρη τρύπα",
        optionD: "Η ενδιάμεση μαύρη τρύπα",
        correctOption: "optionC",
        en: {
            question: "Which type of black hole has a mass of millions to billions of times the mass of the Sun?",
            optionA: "The stellar black hole",
            optionB: "The primordial black hole",
            optionC: "The supermassive black hole",
            optionD: "The intermediate-mass black hole"
        }
    },
    {
        question: "Ποια μαύρη τρύπα βρίσκεται στο κέντρο του Γαλαξία μας;",
        optionA: "Ο M87*",
        optionB: "Ο Cygnus X-1",
        optionC: "Ο Gaia BH1",
        optionD: "Ο Τοξότης A*",
        correctOption: "optionD",
        en: {
            question: "Which black hole lies at the centre of our Galaxy?",
            optionA: "M87*",
            optionB: "Cygnus X-1",
            optionC: "Gaia BH1",
            optionD: "Sagittarius A*"
        }
    },
    {
        question: "Τι απεικονίζει η πρώτη εικόνα μαύρης τρύπας (M87*, 2019) που δημοσίευσε το Event Horizon Telescope;",
        optionA: "Τη σκιά της μαύρης τρύπας πάνω στο λαμπερό αέριο που την περιβάλλει",
        optionB: "Τη στερεή επιφάνεια της μαύρης τρύπας, φωτισμένη από τα κοντινά άστρα",
        optionC: "Τη μοναδικότητα στο κέντρο της μαύρης τρύπας",
        optionD: "Ένα άστρο ακριβώς τη στιγμή που περνά τον ορίζοντα γεγονότων",
        correctOption: "optionA",
        en: {
            question: "What does the first image of a black hole (M87*, 2019), released by the Event Horizon Telescope, show?",
            optionA: "The shadow of the black hole against the glowing gas surrounding it",
            optionB: "The solid surface of the black hole, lit by nearby stars",
            optionC: "The singularity at the centre of the black hole",
            optionD: "A star at the very moment it crosses the event horizon"
        }
    },
    {
        question: "Τι ανίχνευσε για πρώτη φορά το LIGO το 2015;",
        optionA: "Ακτίνες Χ από τον δίσκο συσσώρευσης του Τοξότη A*",
        optionB: "Βαρυτικά κύματα από τη συγχώνευση δύο μαύρων τρυπών",
        optionC: "Νετρίνα από μια σουπερνόβα στον Γαλαξία μας",
        optionD: "Φως που διέφυγε από το εσωτερικό ενός ορίζοντα γεγονότων",
        correctOption: "optionB",
        en: {
            question: "What did LIGO detect for the first time in 2015?",
            optionA: "X-rays from the accretion disk of Sagittarius A*",
            optionB: "Gravitational waves from the merger of two black holes",
            optionC: "Neutrinos from a supernova in our Galaxy",
            optionD: "Light that escaped from inside an event horizon"
        }
    },
    {
        question: "Τι είναι η εργόσφαιρα μιας περιστρεφόμενης μαύρης τρύπας;",
        optionA: "Το εσωτερικό του ορίζοντα γεγονότων, όπου βρίσκεται η μοναδικότητα",
        optionB: "Το εξωτερικό στρώμα αερίου του δίσκου συσσώρευσης",
        optionC: "Η περιοχή γύρω από μια περιστρεφόμενη μαύρη τρύπα όπου ο χωροχρόνος συμπαρασύρεται τόσο έντονα ώστε κανένα σώμα δεν μπορεί να μείνει ακίνητο",
        optionD: "Το όριο της σκιάς που φαίνεται στις εικόνες του Event Horizon Telescope",
        correctOption: "optionC",
        en: {
            question: "What is the ergosphere of a rotating black hole?",
            optionA: "The interior of the event horizon, where the singularity lies",
            optionB: "The outer layer of gas of the accretion disk",
            optionC: "The region around a rotating black hole where spacetime is dragged so strongly that no body can remain at rest",
            optionD: "The edge of the shadow seen in Event Horizon Telescope images"
        }
    },
    {
        question: "Τι προβλέπει η διαδικασία Penrose;",
        optionA: "Ότι μια μαύρη τρύπα χάνει σταδιακά μάζα και τελικά εξατμίζεται",
        optionB: "Ότι ένα αντικείμενο που διασπάται στην εργόσφαιρα μπορεί να αφήσει ένα κομμάτι να πέσει μέσα και το άλλο να φύγει με περισσότερη ενέργεια",
        optionC: "Ότι η ύλη του δίσκου συσσώρευσης πέφτει πάντα κατευθείαν στη μοναδικότητα",
        optionD: "Ότι δύο μαύρες τρύπες που συγχωνεύονται εκπέμπουν φως αντί για βαρυτικά κύματα",
        correctOption: "optionB",
        en: {
            question: "What does the Penrose process predict?",
            optionA: "That a black hole gradually loses mass and eventually evaporates",
            optionB: "That an object that splits apart in the ergosphere can let one piece fall in while the other escapes with more energy",
            optionC: "That the matter of the accretion disk always falls straight into the singularity",
            optionD: "That two merging black holes emit light instead of gravitational waves"
        }
    },
    {
        question: "Τι είναι το φαινόμενο spaghettification;",
        optionA: "Η επιμήκυνση ενός αντικειμένου, επειδή η βαρυτική έλξη είναι ισχυρότερη στο κοντινό του άκρο απ' ό,τι στο μακρινό",
        optionB: "Η συμπίεση ενός αντικειμένου σε σφαίρα, καθώς πλησιάζει τη μαύρη τρύπα",
        optionC: "Η διάσπαση της ύλης σε φως όταν περνά τον ορίζοντα γεγονότων",
        optionD: "Η περιστροφή ενός αντικειμένου γύρω από τον άξονά του με όλο και μεγαλύτερη ταχύτητα",
        correctOption: "optionA",
        en: {
            question: "What is the phenomenon of spaghettification?",
            optionA: "The stretching of an object because gravity is stronger at its near end than at its far end",
            optionB: "The compression of an object into a sphere as it approaches the black hole",
            optionC: "The breakdown of matter into light as it crosses the event horizon",
            optionD: "The spinning of an object about its axis at an ever greater speed"
        }
    },
    {
        question: "Πώς λειτουργεί μια μαύρη τρύπα ως βαρυτικός φακός;",
        optionA: "Η μαύρη τρύπα ανακλά το φως των άστρων πάνω στον ορίζοντα γεγονότων, σαν καθρέφτης",
        optionB: "Η μαύρη τρύπα απορροφά όλο το φως, οπότε τα αντικείμενα πίσω της δεν φαίνονται καθόλου",
        optionC: "Η μαύρη τρύπα εκπέμπει φως που μεγεθύνει τα γειτονικά της άστρα",
        optionD: "Η καμπύλωση του χωροχρόνου λυγίζει το φως από αντικείμενα που βρίσκονται πίσω της και παραμορφώνει ή πολλαπλασιάζει την εικόνα τους",
        correctOption: "optionD",
        en: {
            question: "How does a black hole act as a gravitational lens?",
            optionA: "The black hole reflects starlight off the event horizon, like a mirror",
            optionB: "The black hole absorbs all light, so objects behind it are not visible at all",
            optionC: "The black hole emits light that magnifies its neighbouring stars",
            optionD: "The curvature of spacetime bends the light from objects behind it and distorts or multiplies their image"
        }
    },
    {
        question: "Τι είναι η ακτίνα Schwarzschild;",
        optionA: "Η ακτίνα στην οποία πρέπει να συμπιεστεί ένα σώμα για να γίνει μαύρη τρύπα (η ακτίνα του ορίζοντα γεγονότων μιας μη περιστρεφόμενης μαύρης τρύπας)",
        optionB: "Η απόσταση από τη μαύρη τρύπα μέχρι το πλησιέστερο άστρο",
        optionC: "Η μέγιστη ακτίνα που φτάνει ένα άστρο πριν εκραγεί ως σουπερνόβα",
        optionD: "Η ακτίνα του δίσκου συσσώρευσης γύρω από τη μαύρη τρύπα",
        correctOption: "optionA",
        en: {
            question: "What is the Schwarzschild radius?",
            optionA: "The radius to which a body must be compressed to become a black hole (the event horizon radius of a non-rotating black hole)",
            optionB: "The distance from the black hole to the nearest star",
            optionC: "The maximum radius a star reaches before exploding as a supernova",
            optionD: "The radius of the accretion disk around the black hole"
        }
    },
    {
        question: "Σε περίπου ποια ακτίνα θα έπρεπε να συμπιεστεί η Γη, ώστε να γίνει μαύρη τρύπα;",
        optionA: "Περίπου 9 km",
        optionB: "Περίπου 9 m",
        optionC: "Περίπου 9 mm",
        optionD: "Περίπου 9.000 km",
        correctOption: "optionC",
        en: {
            question: "To roughly what radius would the Earth have to be compressed to become a black hole?",
            optionA: "About 9 km",
            optionB: "About 9 m",
            optionC: "About 9 mm",
            optionD: "About 9,000 km"
        }
    },
    {
        question: "Πώς εξηγεί η Γενική Σχετικότητα του Αϊνστάιν τη βαρύτητα;",
        optionA: "Ως μια δύναμη που ασκούν μόνο τα άστρα και οι μαύρες τρύπες",
        optionB: "Ως ηλεκτρομαγνητική έλξη ανάμεσα στα σώματα",
        optionC: "Ως ένα αόρατο υλικό που γεμίζει το διάστημα και ωθεί τα σώματα μεταξύ τους",
        optionD: "Ως αποτέλεσμα της καμπύλωσης του χωροχρόνου από τη μάζα και την ενέργεια",
        correctOption: "optionD",
        en: {
            question: "How does Einstein's General Relativity explain gravity?",
            optionA: "As a force exerted only by stars and black holes",
            optionB: "As an electromagnetic attraction between bodies",
            optionC: "As an invisible material that fills space and pushes bodies together",
            optionD: "As the result of the curvature of spacetime by mass and energy"
        }
    },
    {
        question: "Τι είναι οι πρωτογενείς μαύρες τρύπες;",
        optionA: "Υποθετικές μαύρες τρύπες που ίσως σχηματίστηκαν αμέσως μετά τη Μεγάλη Έκρηξη και δεν έχουν επιβεβαιωθεί",
        optionB: "Οι πρώτες μαύρες τρύπες που παρατηρήθηκαν, στο κέντρο του Γαλαξία μας",
        optionC: "Μαύρες τρύπες που σχηματίζονται σήμερα από την κατάρρευση άστρων",
        optionD: "Μαύρες τρύπες που έχουν δημιουργηθεί σε εργαστήριο και μελετώνται άμεσα",
        correctOption: "optionA",
        en: {
            question: "What are primordial black holes?",
            optionA: "Hypothetical black holes that may have formed right after the Big Bang and have not been confirmed",
            optionB: "The first black holes ever observed, at the centre of our Galaxy",
            optionC: "Black holes that form today from the collapse of stars",
            optionD: "Black holes created in a laboratory and studied directly"
        }
    },
    {
        question: "Αν ο Ήλιος αντικαθιστόταν ξαφνικά από μια μαύρη τρύπα με την ίδια μάζα, τι θα συνέβαινε στις τροχιές των πλανητών;",
        optionA: "Η Γη θα έπεφτε αμέσως μέσα στη μαύρη τρύπα",
        optionB: "Οι πλανήτες θα συνέχιζαν να κινούνται στις ίδιες τροχιές, αφού η βαρυτική έλξη από μακριά θα ήταν η ίδια",
        optionC: "Οι πλανήτες θα εκτοξεύονταν έξω από το Ηλιακό Σύστημα, επειδή η βαρύτητα θα γινόταν απωστική",
        optionD: "Οι τροχιές θα έσφιγγαν σταδιακά, επειδή η μαύρη τρύπα «ρουφά» ό,τι βρίσκεται κοντά της",
        correctOption: "optionB",
        en: {
            question: "If the Sun were suddenly replaced by a black hole of the same mass, what would happen to the planets' orbits?",
            optionA: "The Earth would immediately fall into the black hole",
            optionB: "The planets would keep moving in the same orbits, since the gravitational pull from far away would be the same",
            optionC: "The planets would be flung out of the Solar System, because gravity would become repulsive",
            optionD: "The orbits would gradually tighten, because the black hole \"sucks in\" everything near it"
        }
    }
]


const QUESTIONS_PER_ROUND = 10 // Πλήθος ερωτήσεων σε κάθε γύρο του quiz (η μοναδική τιμή που το ορίζει)

let shuffledQuestions = [] // Κενός πίνακας για να κρατάει τις τυχαία επιλεγμένες ερωτήσεις
let displayedQuestion = null // Η ερώτηση που φαίνεται τώρα (μένει σωστή και όσο ο δείκτης έχει ήδη προχωρήσει στο feedback)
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
    displayedQuestion = currentQuestion
    renderQuestionText()
}

// Γράφει το κείμενο της ερώτησης και των επιλογών στην τρέχουσα γλώσσα (το πεδίο en κάθε ερώτησης έχει τα αγγλικά)
function renderQuestionText() {
    if (!displayedQuestion) return
    const english = window.i18n && window.i18n.lang() === "en" && displayedQuestion.en
    const text = english ? displayedQuestion.en : displayedQuestion
    document.getElementById("display-question").textContent = text.question;
    document.getElementById("option-one-label").textContent = text.optionA;
    document.getElementById("option-two-label").textContent = text.optionB;
    document.getElementById("option-three-label").textContent = text.optionC;
    document.getElementById("option-four-label").textContent = text.optionD;
}

// Αλλαγή γλώσσας στη μέση του γύρου: ξαναγράφεται μόνο το κείμενο, η πρόοδος και το σκορ μένουν ως έχουν
document.addEventListener("languagechange", renderQuestionText)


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
            document.getElementById(correctOption).classList.add("is-correct")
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
            document.getElementById(wrongLabelId).classList.add("is-wrong")
            document.getElementById(correctOption).classList.add("is-correct")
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

// Αφαίρεση των κλάσεων σωστό/λάθος (is-correct, is-wrong) μετά την εμφάνιση του αποτελέσματος
function resetOptionBackground() {
    const options = document.getElementsByName("option");
    options.forEach((option) => {
        document.getElementById(option.labels[0].id).classList.remove("is-correct", "is-wrong")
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
        remarkColor = "#ff9a9a"
    }
    else if (playerScore >= 4 && playerScore < 7) {
        remarkKey = "quiz.remark.mid"
        remark = "Μέτρια Βαθμολογία. Μπορείς και καλύτερα."
        remarkColor = "#ffc46b"
    }
    else if (playerScore >= 7) {
        remarkKey = "quiz.remark.good"
        remark = "Συγχαρητήρια! Συνέχισε την καλή δουλειά!"
        remarkColor = "#7ee787"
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
