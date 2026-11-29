// Εναλλαγή γλώσσας EL | EN στην ίδια σελίδα.
// Τα ελληνικά μένουν στο HTML (πηγή αλήθειας)· τα αγγλικά βρίσκονται στο helpers/i18n-en.js (window.I18N_EN).
//   data-i18n="κλειδί"                       -> αλλάζει το textContent
//   data-i18n-html="κλειδί"                  -> αλλάζει το innerHTML (ΜΟΝΟ για δικά μας σταθερά κείμενα με markup)
//   data-i18n-attr="aria-label:κλειδί;alt:κλειδί" -> αλλάζει attributes (aria-label, alt, title, placeholder, content…)
// Τα αρχικά ελληνικά κρατιούνται στη μνήμη, ώστε το EL να επιστρέφει χωρίς reload.
(function () {
    'use strict';

    var STORAGE_KEY = 'lang';
    var DEFAULT_LANG = 'el';
    var LANGS = ['el', 'en'];
    var dict = window.I18N_EN || {};
    var originals = new Map(); // στοιχείο -> τα αρχικά (ελληνικά) κείμενα και attributes
    var current = DEFAULT_LANG;

    function has(key) {
        return Object.prototype.hasOwnProperty.call(dict, key);
    }

    function isLang(value) {
        return LANGS.indexOf(value) !== -1;
    }

    // Το localStorage μπορεί να είναι απενεργοποιημένο: δεν πρέπει να χαλάει τη σελίδα
    function readStored() {
        try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
    }

    function writeStored(lang) {
        try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* αγνοείται */ }
    }

    function readQuery() {
        try { return new URLSearchParams(window.location.search).get('lang'); } catch (e) { return null; }
    }

    // Αντικαθιστά {όνομα} με τιμές από το vars
    function format(text, vars) {
        if (!vars) return text;
        return text.replace(/\{(\w+)\}/g, function (match, name) {
            return Object.prototype.hasOwnProperty.call(vars, name) ? vars[name] : match;
        });
    }

    // Για scripts: t('κλειδί', 'ελληνικό κείμενο', {n: 5}). Στα ελληνικά (ή χωρίς μετάφραση) επιστρέφει το fallback.
    function t(key, fallback, vars) {
        var text = (current === 'en' && has(key)) ? dict[key] : fallback;
        return format(text == null ? key : text, vars);
    }

    function stored(el) {
        var entry = originals.get(el);
        if (!entry) {
            entry = { attrs: {} };
            originals.set(el, entry);
        }
        return entry;
    }

    function pick(key, greek) {
        return (current === 'en' && has(key)) ? dict[key] : greek;
    }

    function applyAll() {
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var entry = stored(el);
            if (entry.text === undefined) entry.text = el.textContent;
            el.textContent = pick(el.getAttribute('data-i18n'), entry.text);
        });

        document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
            var entry = stored(el);
            if (entry.html === undefined) entry.html = el.innerHTML;
            el.innerHTML = pick(el.getAttribute('data-i18n-html'), entry.html);
        });

        document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
            var entry = stored(el);
            el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
                var cut = pair.indexOf(':');
                if (cut < 1) return;
                var name = pair.slice(0, cut).trim();
                var key = pair.slice(cut + 1).trim();
                if (!(name in entry.attrs)) entry.attrs[name] = el.getAttribute(name);
                var greek = entry.attrs[name];
                var value = pick(key, greek);
                if (value === null) el.removeAttribute(name);
                else el.setAttribute(name, value);
            });
        });
    }

    function updateButtons() {
        document.querySelectorAll('.lang-btn').forEach(function (btn) {
            btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === current));
        });
    }

    function setLang(lang, persist, announce) {
        if (!isLang(lang)) return;
        var changed = lang !== current;
        current = lang;
        if (persist) writeStored(lang);
        document.documentElement.lang = lang;
        applyAll();
        updateButtons();
        // Ειδοποιεί τα άλλα scripts (quiz, φόρμα επαφής, lightbox) ότι άλλαξε η γλώσσα
        if (announce && changed) {
            document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: lang } }));
        }
    }

    document.addEventListener('click', function (e) {
        var btn = e.target.closest ? e.target.closest('.lang-btn') : null;
        if (btn) setLang(btn.getAttribute('data-lang'), true, true);
    });

    window.i18n = {
        lang: function () { return current; },
        t: t
    };

    // Προτεραιότητα: ?lang=en στο URL, μετά η αποθηκευμένη επιλογή, αλλιώς ελληνικά
    var fromQuery = readQuery();
    var initial = isLang(fromQuery) ? fromQuery : (isLang(readStored()) ? readStored() : DEFAULT_LANG);
    setLang(initial, isLang(fromQuery), false);
})();
