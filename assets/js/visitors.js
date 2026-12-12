/* Compteur de visiteurs en temps réel (Supabase Realtime — présence). */
(function () {
  'use strict';
  var pill = null, started = false;
  function makePill() {
    pill = document.createElement('div');
    pill.id = 'ea-visitors';
    pill.setAttribute('aria-live', 'polite');
    pill.title = 'Visiteurs en ligne sur le portfolio';
    pill.style.cssText = 'position:fixed;left:14px;bottom:calc(58px + env(safe-area-inset-bottom,0px));z-index:60;'
      + 'background:#000;color:#fff;border:3px solid #e60012;padding:5px 12px;font:600 12px/1 Oswald,sans-serif;'
      + 'letter-spacing:1px;display:none;align-items:center;gap:7px;transform:skewX(-10deg);user-select:none';
    document.body.appendChild(pill);
  }
  function show(n) {
    if (!pill) makePill();
    if (!pill) return;
    pill.style.display = 'flex';
    pill.innerHTML = '<i style="width:8px;height:8px;border-radius:50%;background:#22c55e;display:inline-block"></i>'
      + '<span>' + n + ' EN LIGNE</span>';
  }
  function boot() {
    if (started) return;
    started = true;
    var cfg = window.EA_SUPABASE || {};
    if (!cfg.url || !cfg.key) return;
    function go() {
      try {
        var sb = window.supabase.createClient(cfg.url, cfg.key);
        var key = 'v-' + Math.random().toString(36).slice(2, 10) + '-' + Date.now().toString(36);
        var ch = sb.channel('site-visitors', { presence: { key: key } });
        ch.on('presence', { event: 'sync' }, function () {
          var st = ch.presenceState() || {};
          var n = 0;
          for (var k in st) n += 1;
          if (n > 0) show(n);
        }).subscribe(function (status) {
          if (status === 'SUBSCRIBED') show(1);
        });
      } catch (e) { /* silencieux */ }
    }
    if (window.supabase) { go(); return; }
    var s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/dist/umd/supabase.js';
    s.integrity = 'sha384-52qrr4g2otI6DO3GY9aVkrMvpcIQmZsUFXzMF3SqV/x7cWDxfdXmNBaNj1lio1MV';
    s.crossOrigin = 'anonymous';
    s.onload = go;
    document.head.appendChild(s);
  }
  function start() { setTimeout(boot, 2500); }
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);
})();
