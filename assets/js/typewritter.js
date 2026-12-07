/**
 * Effet "machine à écrire" sous le nom, dans le header du portfolio.
 * Utilise la bibliothèque Typewriter Effect (chargée avant ce fichier dans index.html).
 * Le nom (h1) reste fixe ; seul #typewriter-target s'écrit puis s'efface.
 */
(function () {
  'use strict';

  var ROLES = [
    'Développeuse logiciel web et applications',
    'Data Engineer junior',
    'Étudiante en Master 2 Data Science et Intelligence Artificielle',
    'Bienvenue sur mon portfolio ✨'
  ];

  function init() {
    var target = document.getElementById('typewriter-target');
    if (!target) return;

    // Si la bibliothèque n'a pas pu se charger, le premier rôle écrit dans le HTML reste affiché.
    if (typeof Typewriter === 'undefined') return;

    // Si le visiteur a désactivé les animations dans son système, on garde le texte fixe.
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    new Typewriter(target, {
      strings: ROLES,
      autoStart: true,
      loop: true,
      delay: 55,         // vitesse d'écriture (ms par lettre)
      deleteSpeed: 25,   // vitesse d'effacement
      pauseFor: 1800     // pause quand la phrase est complète
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();