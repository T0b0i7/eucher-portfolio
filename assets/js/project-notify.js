(function () {
  'use strict';
  var KEY = 'ea_seen_project_slugs_v1';
  var STYLE_ID = 'ea-project-notify-style';
  var SNOOZE_KEY = 'ea_project_notify_snooze_until';

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var css = ''
      + '#ea-new-project{position:fixed;right:20px;bottom:20px;z-index:150;width:min(340px,calc(100vw - 32px));'
      + 'background:#0d0d10;color:#fff;border:1px solid rgba(255,255,255,.09);border-top:3px solid #e60012;'
      + 'border-radius:16px;box-shadow:0 24px 60px rgba(0,0,0,.55);'
      + 'padding:15px 16px 12px;font-family:Inter,system-ui,-apple-system,sans-serif;'
      + 'transform:translateY(14px) scale(.97);opacity:0;transition:transform .4s cubic-bezier(.2,.8,.2,1),opacity .4s ease}'
      + '#ea-new-project.on{transform:none;opacity:1}'
      + '#ea-new-project .ea-np-kicker{display:flex;align-items:center;gap:7px;font:700 10px/1 Oswald,Arial,sans-serif;'
      + 'letter-spacing:.14em;text-transform:uppercase;color:#9a9a9a;margin-bottom:9px}'
      + '#ea-new-project .ea-np-dot{width:7px;height:7px;border-radius:50%;background:#e60012;flex:none;'
      + 'box-shadow:0 0 0 0 rgba(230,0,18,.5);animation:eaNpPulse 1.8s ease-out infinite}'
      + '@keyframes eaNpPulse{0%{box-shadow:0 0 0 0 rgba(230,0,18,.5)}70%{box-shadow:0 0 0 7px rgba(230,0,18,0)}100%{box-shadow:0 0 0 0 rgba(230,0,18,0)}}'
      + '#ea-new-project .ea-np-title{font:700 17px/1.25 Inter,system-ui,sans-serif;margin:0 0 5px;color:#fff;letter-spacing:-.01em}'
      + '#ea-new-project .ea-np-text{font:400 13px/1.5 Inter,system-ui,sans-serif;color:#a8a8ad;margin:0 0 13px}'
      + '#ea-new-project .ea-np-text b{color:#fff;font-weight:600}'
      + '#ea-new-project .ea-np-actions{display:flex;gap:8px}'
      + '#ea-new-project .ea-np-btn{flex:1;display:inline-flex;align-items:center;justify-content:center;padding:10px 10px;'
      + 'border-radius:10px;text-decoration:none;font:700 12.5px/1 Inter,system-ui,sans-serif;cursor:pointer;'
      + 'transition:transform .15s ease,background .15s ease,border-color .15s ease}'
      + '#ea-new-project .ea-np-btn:hover{transform:translateY(-1px)}'
      + '#ea-new-project .ea-np-btn.primary{background:#e60012;color:#fff;border:1px solid #e60012}'
      + '#ea-new-project .ea-np-btn.primary:hover{background:#ff1a2c}'
      + '#ea-new-project .ea-np-btn.ghost{background:rgba(255,255,255,.05);color:#e5e5e5;border:1px solid rgba(255,255,255,.12)}'
      + '#ea-new-project .ea-np-btn.ghost:hover{background:rgba(255,255,255,.1)}'
      + '#ea-new-project .ea-np-snooze{display:block;width:100%;margin-top:11px;padding-top:10px;'
      + 'border:0;border-top:1px solid rgba(255,255,255,.07);background:none;color:#6f6f75;'
      + 'font:500 11.5px/1.3 Inter,system-ui,sans-serif;cursor:pointer;text-align:center;'
      + 'transition:color .15s ease}'
      + '#ea-new-project .ea-np-snooze:hover{color:#c9c9cf}'
      + '#ea-new-project .ea-np-close{position:absolute;top:9px;right:9px;width:26px;height:26px;border:0;border-radius:7px;'
      + 'background:transparent;color:#6f6f75;font-size:18px;line-height:1;cursor:pointer;transition:color .15s,background .15s}'
      + '#ea-new-project .ea-np-close:hover{color:#fff;background:rgba(255,255,255,.07)}'
      + '@media (max-width:640px){#ea-new-project{right:12px;left:12px;bottom:12px;width:auto}}'
      + '@media (prefers-reduced-motion:reduce){#ea-new-project{transition:none}#ea-new-project .ea-np-dot{animation:none}}';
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

  function snoozeToday() {
    try { var d = new Date(); d.setHours(23, 59, 59, 999); localStorage.setItem(SNOOZE_KEY, String(d.getTime())); } catch (e) {}
  }
  function isSnoozed() {
    try { return Number(localStorage.getItem(SNOOZE_KEY) || 0) > Date.now(); } catch (e) { return false; }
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

  function dismiss(el) {
    if (!el || el.__closing) return;
    el.__closing = true;
    el.classList.remove('on');
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 400);
  }

  function show(fresh) {
    injectStyle();
    var old = document.getElementById('ea-new-project');
    if (old) old.remove();

    var names = fresh.map(projectName);
    var count = names.length;
    var title = count > 1 ? count + ' nouveaux projets' : 'Nouveau projet';

    // On affiche au maximum 2 noms, puis "+N autres"
    var shown = names.slice(0, 2).join(count > 2 ? ', ' : ' et ');
    var extra = count > 2 ? ' <b>+' + (count - 2) + ' autres</b>' : '';
    var text = count > 1
      ? '<b>' + escapeHtml(shown) + '</b>' + extra + ' ont rejoint le portfolio.'
      : '<b>' + escapeHtml(shown) + '</b> vient de rejoindre le portfolio.';

    var primaryHref = count === 1 ? projectUrl(fresh[0]) : 'projects.html';
    var primaryLabel = count === 1 ? 'Voir le projet' : 'Voir les projets';

    var el = document.createElement('aside');
    el.id = 'ea-new-project';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.innerHTML = ''
      + '<button class="ea-np-close" type="button" aria-label="Fermer">×</button>'
      + '<div class="ea-np-kicker"><span class="ea-np-dot"></span>Portfolio mis à jour</div>'
      + '<p class="ea-np-title">' + escapeHtml(title) + '</p>'
      + '<p class="ea-np-text">' + text + '</p>'
      + '<div class="ea-np-actions">'
      + '<a class="ea-np-btn primary" href="' + escapeHtml(primaryHref) + '">' + primaryLabel + '</a>'
      + '<button class="ea-np-btn ghost" type="button" data-ack>J\u2019ai lu</button>'
      + '</div>'
      + '<button class="ea-np-snooze" type="button">Ne plus me notifier aujourd\u2019hui</button>';

    document.body.appendChild(el);
    el.querySelector('.ea-np-close').addEventListener('click', function () { dismiss(el); });
    el.querySelector('[data-ack]').addEventListener('click', function () { dismiss(el); });
    el.querySelector('.ea-np-snooze').addEventListener('click', function () { snoozeToday(); dismiss(el); });
    requestAnimationFrame(function () { el.classList.add('on'); });
    setTimeout(function () { dismiss(el); }, 16000);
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
      if (st && st !== 'publié' && st !== 'publie' && st !== 'published') return false;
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
