/* Choix de la langue de la page d'accueil (FR: index.html, EN: en.html).
   Priorité : ?lang=fr|en  >  choix mémorisé (switch)  >  langue du navigateur  >  FR.
   Ajouter ?nolang pour désactiver toute redirection (tests). */
(function () {
  var PAGES = { fr: 'index.html', en: 'en.html' };
  var cur = document.documentElement.lang === 'en' ? 'en' : 'fr';

  function store(l) { try { localStorage.setItem('lang', l); } catch (e) {} }
  function saved() { try { return localStorage.getItem('lang'); } catch (e) { return null; } }
  function browser() {
    var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'fr'];
    for (var i = 0; i < langs.length; i++) {
      var c = String(langs[i]).toLowerCase().slice(0, 2);
      if (PAGES[c]) return c;
    }
    return 'fr';
  }

  var q = /[?&]lang=(fr|en)\b/.exec(location.search);
  if (q) store(q[1]);
  var want = (q && q[1]) || saved() || browser();
  if (!PAGES[want]) want = 'fr';

  if (want !== cur && !/[?&]nolang\b/.test(location.search)) {
    location.replace(PAGES[want] + location.hash);
    return;
  }

  // Le switch FR | EN mémorise le choix du visiteur.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-lang]');
    if (a) store(a.getAttribute('data-lang'));
  });
})();
