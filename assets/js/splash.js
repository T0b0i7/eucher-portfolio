/* Écran de chargement initial : masqué après load (min 700 ms).
   En mode admin (#admin), il reste affiché jusqu'à l'ouverture de l'admin
   (évite le flash du site vitrine) — filet de sécurité à 6 s. */
(function () {
  'use strict';
  var el = null, admin = /^#admin/.test(location.hash || ''), done = false;
  var t0 = Date.now(), timer = null;
  function hide() {
    if (done) return;
    done = true;
    if (timer) clearInterval(timer);
    if (!el) return;
    el.classList.add('out');
    setTimeout(function () { if (el && el.parentNode) el.parentNode.removeChild(el); }, 650);
  }
  function tick() {
    if (done) return;
    var ready = document.readyState === 'complete' && (Date.now() - t0 >= 700);
    if (!ready) return;
    if (admin) {
      var open = document.body.classList.contains('adm-open')
        || document.querySelector('#lg.open')
        || document.querySelector('#adm.open');
      if (!open) return;
    }
    hide();
  }
  function start() {
    el = document.getElementById('ea-splash');
    if (!el) { done = true; return; }
    timer = setInterval(tick, 250);
    tick();
    setTimeout(hide, 6000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
