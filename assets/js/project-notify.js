(function () {
  'use strict';
  var KEY = 'ea_seen_project_slugs_v1';
  var STYLE_ID = 'ea-project-notify-style';

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var css = ''
      + '#ea-new-project{position:fixed;right:20px;bottom:20px;z-index:150;width:min(360px,calc(100vw - 32px));'
      + 'background:linear-gradient(145deg,#141414,#0b0b0b);color:#fff;border:1px solid rgba(230,0,18,.45);'
      + 'border-left:4px solid #e60012;border-radius:14px;box-shadow:0 18px 50px rgba(0,0,0,.45),0 0 0 1px rgba(255,255,255,.04);'
      + 'padding:16px 16px 14px;font-family:Inter,system-ui,-apple-system,sans-serif;transform:translateY(18px);opacity:0;'
      + 'transition:transform .35s ease,opacity .35s ease}'
      + '#ea-new-project.on{transform:translateY(0);opacity:1}'
      + '#ea-new-project .ea-np-kicker{display:inline-flex;align-items:center;gap:8px;font:700 11px/1 Oswald,Arial,sans-serif;'
      + 'letter-spacing:.12em;text-transform:uppercase;color:#ff4d5a;margin-bottom:8px}'
      + '#ea-new-project .ea-np-dot{width:8px;height:8px;border-radius:50%;background:#e60012;box-shadow:0 0 0 4px rgba(230,0,18,.18)}'
      + '#ea-new-project .ea-np-title{font:700 18px/1.2 Inter,system-ui,sans-serif;margin:0 0 6px;color:#fff}'
      + '#ea-new-project .ea-np-text{font:400 13px/1.55 Inter,system-ui,sans-serif;color:#cfcfcf;margin:0 0 12px}'
      + '#ea-new-project .ea-np-actions{display:flex;gap:8px;align-items:center}'
      + '#ea-new-project .ea-np-btn{display:inline-flex;align-items:center;justify-content:center;padding:9px 12px;border-radius:9px;'
      + 'text-decoration:none;font:700 12px/1 Inter,system-ui,sans-serif;transition:transform .15s ease,background .15s ease,border-color .15s ease}'
      + '#ea-new-project .ea-np-btn:hover{transform:translateY(-1px)}'
      + '#ea-new-project .ea-np-btn.primary{background:#e60012;color:#fff;border:1px solid #e60012}'
      + '#ea-new-project .ea-np-btn.ghost{background:transparent;color:#e5e5e5;border:1px solid rgba(255,255,255,.14)}'
      + '#ea-new-project .ea-np-close{position:absolute;top:8px;right:8px;width:30px;height:30px;border:0;border-radius:8px;'
      + 'background:transparent;color:#9a9a9a;font-size:20px;line-height:1;cursor:pointer}'
      + '#ea-new-project .ea-np-close:hover{color:#fff;background:rgba(255,255,255,.06)}#ea-new-project .ea-np-snooze:hover{color:#fff}'
      + '@media (max-width:640px){#ea-new-project{right:12px;left:12px;bottom:12px;width:auto}}';
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = css;
    document.head.appendChild(style);
  }

  function getSlugs(projects) {
    var out = [];
    (projects || []).forEach(function (p) {
      if (!p) return;
      var st = String(p.st || p.status || '').toLowerCase();
      if (st && st !== 'publié' && st !== 'publie' && st !== 'published') return;
      var slug = String(p.slug || '').trim();
      if (!slug && p.n && window.eaSlug) slug = window.eaSlug(p.n);
      if (!slug && p.title && window.eaSlug) slug = window.eaSlug(p.title);
      if (!slug) slug = String(p.n || p.title || '').trim().toLowerCase();
      if (slug) out.push(slug);
    });
    return out.filter(function (v, i, a) { return a.indexOf(v) === i; });
  }

  var SNOOZE_KEY = 'ea_project_notify_snooze_until';
  function snoozeToday() {
    try { var d = new Date(); d.setHours(23,59,59,999); localStorage.setItem(SNOOZE_KEY, String(d.getTime())); } catch (e) {}
  }
  function isSnoozed() {
    try { var until = Number(localStorage.getItem(SNOOZE_KEY) || 0); return until > Date.now(); } catch (e) { return false; }
  }
  function readSeen() {
    try { var raw = localStorage.getItem(KEY); var arr = raw ? JSON.parse(raw) : null; return Array.isArray(arr) ? arr : null; }
    catch (e) { return null; }
  }
  function writeSeen(slugs) {
    try { localStorage.setItem(KEY, JSON.stringify(slugs)); } catch (e) {}
  }

  function projectName(project) {
    return String((project && (project.n || project.title || project.name)) || 'Nouveau projet').trim();
  }

  function projectUrl(project) {
    var slug = String((project && (project.slug || (window.eaSlug && window.eaSlug(project.n || project.title || '')))) || '').trim();
    if (slug) return 'project.html?slug=' + encodeURIComponent(slug);
    return 'projects.html';
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; });
  }
  function escapeAttr(s) { return escapeHtml(s); }

  function dismiss(el) {
    if (!el || el.__closing) return;
    el.__closing = true;
    el.classList.remove('on');
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 350);
  }

  function show(fresh) {
    injectStyle();
    var old = document.getElementById('ea-new-project');
    if (old) old.remove();
    var names = fresh.map(projectName);
    var count = names.length;
    var title = count > 1 ? 'Nouveaux projets ajoutés !' : 'Nouveau projet ajouté !';
    var kicker = count > 1 ? 'Nouveaux projets' : 'Nouveau projet';
    var nameHtml = names.map(function(n){ return '<strong style="color:#fff">' + escapeHtml(n) + '</strong>'; });
    if (nameHtml.length > 1) { var last = nameHtml.pop(); nameHtml = nameHtml.join(', ') + ' et ' + last; } else { nameHtml = nameHtml[0] || ''; }
    var text = count > 1
      ? 'Les projets ' + nameHtml + ' viennent d’être ajoutés au portfolio. Viens les découvrir.'
      : 'Le projet ' + nameHtml + ' vient d’être ajouté au portfolio. Viens le découvrir.';
    var primaryHref = count === 1 ? projectUrl(fresh[0]) : 'projects.html';
    var primaryLabel = count === 1 ? 'Voir le projet' : 'Voir les projets';
    var el = document.createElement('aside');
    el.id = 'ea-new-project';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.innerHTML = ''
      + '<button class="ea-np-close" type="button" aria-label="Fermer">×</button>'
      + '<div class="ea-np-kicker"><span class="ea-np-dot"></span>' + kicker + '</div>'
      + '<p class="ea-np-title">' + title + '</p>'
      + '<p class="ea-np-text">' + text + '</p>'
      + '<div class="ea-np-actions">'
      + '<a class="ea-np-btn primary" href="' + escapeAttr(primaryHref) + '">' + primaryLabel + '</a>'
      + '<a class="ea-np-btn ghost" href="projects.html">Tous les projets</a>'
      + '</div>'
      + '<button class="ea-np-ack" type="button" style="margin-top:10px;background:#e60012;border:0;color:#fff;font:700 12px/1 Inter,system-ui,sans-serif;cursor:pointer;padding:8px 14px;border-radius:9px">J\u2019ai lu</button>'
      + '<button class="ea-np-snooze" type="button" style="margin-top:10px;background:none;border:0;color:#9a9a9a;font:500 12px/1.2 Inter,system-ui,sans-serif;cursor:pointer;padding:0;text-decoration:underline;text-underline-offset:2px">Ne plus me notifier aujourd’hui</button>';
    document.body.appendChild(el);
    el.querySelector('.ea-np-close').addEventListener('click', function () { dismiss(el); });
    var ack = el.querySelector('.ea-np-ack');
    if (ack) ack.addEventListener('click', function () { dismiss(el); });
    el.querySelector('.ea-np-snooze').addEventListener('click', function () { snoozeToday(); dismiss(el); });
    requestAnimationFrame(function () { el.classList.add('on'); });
    setTimeout(function () { dismiss(el); }, 14000);
  }

  function notify(projects) {
    var list = Array.isArray(projects) ? projects : [];
    var slugs = getSlugs(list);
    if (!slugs.length) return;
    var seen = readSeen();
    if (seen === null) { writeSeen(slugs); return; } // première visite : on mémorise, pas de notif
    if (isSnoozed()) { writeSeen(slugs); return; }
    var seenMap = {};
    seen.forEach(function (s) { seenMap[s] = 1; });
    var fresh = list.filter(function (p) {
      var st = String(p.st || p.status || '').toLowerCase();
      if (st && st !== 'publi\u00e9' && st !== 'publie' && st !== 'published') return false;
      var slug = String(p.slug || '').trim();
      if (!slug && p.n && window.eaSlug) slug = window.eaSlug(p.n);
      if (!slug && p.title && window.eaSlug) slug = window.eaSlug(p.title);
      if (!slug) slug = String(p.n || p.title || '').trim().toLowerCase();
      return slug && !seenMap[slug];
    });
    writeSeen(slugs);
    if (fresh.length) show(fresh);
  }

  window.eaNotifyNewProjects = notify;

  function boot() {
    var tries = 0;
    var timer = setInterval(function () {
      tries += 1;
      var list = window.P;
      if ((!Array.isArray(list) || !list.length) && window.EA_PROJECTS) list = window.EA_PROJECTS;
      if (Array.isArray(list) && list.length) { clearInterval(timer); notify(list); }
      else if (tries > 40) { clearInterval(timer); }
    }, 500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
