/* Back-office — écran Médias (P2b3). Upload des images de projet vers
   Supabase Storage (bucket media) + portfolio_media, et suppression. */
(function () {
  'use strict';
  var state = { projects: [], media: [], loaded: false };
  function sb() { return window.SB || null; }
  function byId(id) { return document.getElementById(id); }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function msg(text, ok) {
    var box = byId('mediaMsg');
    if (!box) return;
    box.textContent = text;
    box.hidden = false;
    box.style.borderColor = ok ? 'var(--ok, #22c55e)' : '#b91c1c';
  }
  function currentProject() {
    var select = byId('mediaProject');
    return state.projects.filter(function (p) { return p.id === (select && select.value); })[0] || null;
  }

  function render() {
    return '<div class="hd"><div><h1>Médiathèque & Fichiers</h1><p class="sbt">Couvertures et galeries des projets publiés (Supabase Storage bucket « media » + portfolio_media).</p></div></div>'
      + '<div id="mediaMsg" class="cd" hidden style="margin-bottom:16px"></div>'
      + '<div id="mediaStats" style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:18px"></div>'
      + '<div class="cd" style="margin-bottom:20px">'
      + '<h3 style="margin-bottom:14px">Ajouter des images</h3>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;align-items:end">'
      + '<label style="display:flex;flex-direction:column;gap:6px;min-width:0"><span>Projet</span><select id="mediaProject" style="width:100%;min-width:0"></select></label>'
      + '<label style="display:flex;flex-direction:column;gap:6px;min-width:0"><span>Type d’image</span><select id="mediaKind" style="width:100%;min-width:0"><option value="gallery">Galerie — images supplémentaires (bas de fiche)</option><option value="cover">Couverture — image principale</option></select></label>'
      + '<label style="display:flex;flex-direction:column;gap:6px;min-width:0"><span>Texte alternatif</span><input id="mediaAlt" placeholder="Description de l’image" style="width:100%;min-width:0"></label>'
      + '<label style="display:flex;flex-direction:column;gap:6px;min-width:0"><span>Fichiers</span><input id="mediaFiles" type="file" accept="image/*" multiple style="width:100%;min-width:0;padding:8px"></label>'
      + '</div>'
      + '<p style="margin:10px 0 0;font-size:12px;color:var(--mu)">Choisis <b>Galerie</b> pour ajouter les images visibles en bas de la fiche projet (tu peux en sélectionner plusieurs d’un coup), ou <b>Couverture</b> pour l’image principale. Le type choisi s’applique à tous les fichiers téléversés.</p>'
      + '<div style="display:flex;justify-content:flex-end;margin-top:14px">'
      + '<button class="bt" id="mediaUploadBtn" type="button" data-media="upload">+ Téléverser les images</button>'
      + '</div>'
      + '<div id="mediaProgress" style="display:none;margin-top:14px;border-top:1px solid rgba(255,255,255,.08);padding-top:14px"></div>'
      + '</div>'
      + '<div class="cd"><div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><h3 id="mediaGridTitle" style="margin:0">Fichiers du projet</h3><small style="color:var(--mu)">Chaque projet possède son propre dossier isolé.</small></div><div id="mediaGrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:16px;margin-top:12px">Chargement…</div></div>'
  }

  function load() {
    var client = sb();
    if (!client) { var g = byId('mediaGrid'); if (g) g.textContent = 'Client Supabase indisponible.'; return; }
    Promise.all([
      client.from('portfolio_projects').select('id,slug,title,status').order('title', { ascending: true }),
      client.from('portfolio_media').select('*').order('sort_order', { ascending: true })
    ]).then(function (r) {
      if (r[0].error) { msg('Lecture des projets impossible : ' + r[0].error.message, false); return; }
      state.projects = r[0].data || [];
      state.media = r[1].data || [];
      fillProjects();
      renderMedia();
      bind();
    }).catch(function (e) { msg('Erreur réseau : ' + (e && e.message || e), false); });
  }

  function fillProjects() {
    var select = byId('mediaProject');
    if (!select) return;
    var current = select.value;
    var counts = {};
    state.media.forEach(function (m) { counts[m.project_id] = (counts[m.project_id] || 0) + 1; });
    select.innerHTML = state.projects.map(function (p) {
      var st = p.status && p.status !== 'published' ? ' [Brouillon]' : '';
      return '<option value="' + esc(p.id) + '">' + esc(p.title) + st + ' (' + (counts[p.id] || 0) + ' fichier' + ((counts[p.id] || 0) > 1 ? 's' : '') + ')</option>';
    }).join('') + '<option value="">\u2014 Vue par dossiers (tous les projets) \u2014</option>';
    var hasCurrent = current && state.projects.some(function (p) { return p.id === current; });
    select.value = hasCurrent ? current : (state.projects[0] ? state.projects[0].id : '');
  }

  function renderMedia() {
    var stats = byId('mediaStats');
    if (stats) {
      var covers = state.media.filter(function (m) { return m.kind === 'cover'; }).length;
      var galleries = state.media.length - covers;
      stats.innerHTML = '<div class="tax-badge-stat"><b>' + state.media.length + '</b> Fichiers</div>'
        + '<div class="tax-badge-stat"><b style="color:var(--ac)">' + covers + '</b> Couvertures</div>'
        + '<div class="tax-badge-stat"><b>' + galleries + '</b> Galeries</div>'
        + '<div class="tax-badge-stat"><b>' + state.projects.length + '</b> Projets publiés</div>';
    }
    var grid = byId('mediaGrid');
    if (!grid) return;
    var project = currentProject();
    function fig(m) {
      var isCover = m.kind === 'cover';
      var moveOpts = state.projects.map(function (p) {
        return '<option value="' + esc(p.id) + '"' + (p.id === m.project_id ? ' selected' : '') + '>' + esc(p.title) + '</option>';
      }).join('');
      return '<figure style="margin:0;border:1px solid rgba(255,255,255,0.08);border-radius:12px;background:#16161c;overflow:hidden;display:flex;flex-direction:column">'
        + '<div style="position:relative;background:#0a0a0e">'
        + '<img src="' + esc(m.url) + '" alt="' + esc(m.alt || '') + '" loading="lazy" style="display:block;width:100%;height:130px;object-fit:cover">'
        + '<span style="position:absolute;top:8px;left:8px;padding:3px 9px;border-radius:99px;font-size:10px;font-weight:700;text-transform:uppercase;background:' + (isCover ? 'var(--ac)' : 'rgba(59,130,246,0.9)') + ';color:#fff">' + esc(isCover ? 'Couverture' : 'Galerie') + '</span>'
        + '</div>'
        + '<figcaption style="padding:10px 12px;font-size:12px;color:#d0d0dc;flex:1">' + esc(m.alt || 'Sans description') + '</figcaption>'
        + '<div style="padding:0 12px 12px;display:flex;flex-direction:column;gap:8px">'
        + '<select data-media-move="' + esc(m.id) + '" aria-label="Projet associé" title="Déplacer vers un autre projet" style="width:100%;font-size:11px;padding:5px 8px;border-radius:6px;background:#0e0e13;border:1px solid rgba(255,255,255,0.12);color:#d0d0dc">' + moveOpts + '</select>'
        + '<button class="bt sm" type="button" data-media="setkind" data-id="' + esc(m.id) + '" data-kind="' + (isCover ? 'gallery' : 'cover') + '" style="width:100%;justify-content:center">' + (isCover ? 'Mettre en galerie' : 'Définir comme couverture') + '</button>'
        + '<button class="bt gh sm" type="button" data-media="remove" data-id="' + esc(m.id) + '" data-path="' + esc(m.storage_path || '') + '" style="width:100%;justify-content:center">Supprimer</button></div></figure>';
    }
    if (project) {
      var list = state.media.filter(function (m) { return m.project_id === project.id; });
      var head = '<div style="grid-column:1/-1;margin:0 0 2px"><h4 style="margin:0;font:700 14px/1.2 Inter,system-ui,sans-serif;color:#fff\">\ud83d\udcc1 ' + esc(project.title) + ' <span style="color:#9a9a9a;font-weight:500">(' + list.length + ' image' + (list.length > 1 ? 's' : '') + ')</span></h4></div>';
      grid.innerHTML = list.length ? head + list.map(fig).join('') : '<small style="color:var(--mu)">Aucune image pour ce projet.</small>';
    } else {
      var groups = state.projects.map(function (p) {
        var imgs = state.media.filter(function (m) { return m.project_id === p.id; });
        if (!imgs.length) return '';
        return '<div style="grid-column:1/-1;margin:14px 0 2px"><h4 style="margin:0;font:700 14px/1.2 Inter,system-ui,sans-serif;color:#fff">\ud83d\udcc1 ' + esc(p.title) + ' <span style="color:#9a9a9a;font-weight:500">(' + imgs.length + ' image' + (imgs.length > 1 ? 's' : '') + ')</span></h4></div>' + imgs.map(fig).join('');
      }).join('');
      grid.innerHTML = groups || '<small style="color:var(--mu)">Aucune image.</small>';
    }
  }

  function safeName(name) {
    return String(name || 'image').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9.]+/g, '-');
  }

  function renderProgress(items) {
    var box = byId('mediaProgress');
    if (!box) return;
    box.style.display = 'block';
    box.innerHTML = '<div style="font:700 13px/1.2 Inter,system-ui,sans-serif;margin-bottom:10px;color:#fff">Progression du téléchargement</div>'
      + items.map(function (it) {
        var color = it.status === 'skip' ? '#9a9a9a' : it.status === 'done' ? '#22c55e' : it.status === 'error' ? '#ef4444' : '#e60012';
        var pct = it.status === 'skip' ? 100 : it.status === 'done' ? 100 : it.status === 'error' ? 100 : it.status === 'db' ? 85 : it.status === 'upload' ? 55 : 8;
        var label = it.status === 'skip' ? 'Déjà présente \u2014 ignoré' : it.status === 'done' ? 'Terminé' : it.status === 'error' ? ('Échec : ' + (it.error || '')) : it.status === 'db' ? 'Enregistrement…' : it.status === 'upload' ? 'Téléversement…' : 'En attente…';
        return '<div style="margin-bottom:10px">'
          + '<div style="display:flex;justify-content:space-between;gap:12px;font-size:12px;color:#d0d0dc;margin-bottom:4px"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(it.name) + '</span><span style="color:' + color + ';font-weight:600;white-space:nowrap">' + esc(label) + '</span></div>'
          + '<div style="height:8px;background:rgba(255,255,255,.08);border-radius:999px;overflow:hidden"><div style="height:100%;width:' + pct + '%;background:' + color + ';transition:width .25s ease"></div></div>'
          + '</div>';
      }).join('');
  }

  function upload() {
    var files = (byId('mediaFiles') || {}).files || [];
    var project = currentProject();
    if (!project) { msg('Choisis un projet.', false); return; }
    if (!files.length) { msg('Choisis au moins une image.', false); return; }
    var kind = (byId('mediaKind') || {}).value || 'gallery';
    var alt = ((byId('mediaAlt') || {}).value || '').trim();
    var client = sb();
    var btn = byId('mediaUploadBtn');
    if (btn) { btn.disabled = true; btn.textContent = 'Téléversement…'; }
    var items = [];
    for (var i = 0; i < files.length; i += 1) items.push({ name: files[i].name, status: 'pending', error: '' });
    var existing = {};
    state.media.forEach(function (m) {
      if (m.project_id !== project.id || !m.storage_path) return;
      var parts = String(m.storage_path).split('-');
      var fname = parts.length > 2 ? parts.slice(2).join('-') : String(m.storage_path).split('/').pop();
      existing[fname] = 1;
    });
    renderProgress(items);

    var jobs = [];
    var firstCoverId = null;
    for (var j = 0; j < files.length; j += 1) {
      (function (file, index) {
        var fname = safeName(file.name);
        if (existing[fname]) { items[index].status = 'skip'; renderProgress(items); return; }
        existing[fname] = 1;
        var path = 'projects/' + project.slug + '/' + Date.now() + '-' + index + '-' + fname;
        items[index].status = 'upload'; renderProgress(items);
        var p = client.storage.from('media').upload(path, file, { upsert: false, contentType: file.type || 'image/jpeg' }).then(function (up) {
          if (up.error) throw up.error;
          items[index].status = 'db'; renderProgress(items);
          var pub = client.storage.from('media').getPublicUrl(path);
          var useKind = (kind === 'cover' && index > 0) ? 'gallery' : kind;
          return client.from('portfolio_media').insert({
            project_id: project.id,
            kind: useKind,
            storage_path: path,
            url: pub.data.publicUrl,
            alt: alt || file.name,
            sort_order: state.media.length + index
          });
        }).then(function (ins) {
          if (ins.error) throw ins.error;
          if (kind === 'cover' && index === 0 && ins.data && ins.data[0] && ins.data[0].id) firstCoverId = ins.data[0].id;
          items[index].status = 'done'; renderProgress(items);
          return { ok: true };
        }).catch(function (e) {
          items[index].status = 'error'; items[index].error = (e && e.message) || 'Erreur'; renderProgress(items);
          return { error: e };
        });
        jobs.push(p);
      })(files[j], j);
    }

    Promise.all(jobs).then(function (results) {
      var errors = results.filter(function (r) { return r && r.error; });
      var okCount = results.length - errors.length;
      var kindLabel = kind === 'cover' ? 'couverture' : 'galerie';
      var skipped = items.filter(function (x) { return x.status === 'skip'; }).length;
      var total = results.length + skipped;
      var txt;
      if (!errors.length && !okCount && skipped) txt = 'Aucune nouvelle image : ' + skipped + ' doublon(s) déjà présent(s) pour ce projet.';
      else if (!errors.length) txt = okCount + ' image' + (okCount > 1 ? 's' : '') + ' téléversée' + (okCount > 1 ? 's' : '') + ' en ' + kindLabel + ' avec succès.' + (skipped ? ' ' + skipped + ' doublon(s) ignoré(s).' : '');
      else if (okCount) txt = okCount + '/' + total + ' image(s) téléversée(s) en ' + kindLabel + ', ' + errors.length + ' échec(s)' + (skipped ? ', ' + skipped + ' doublon(s) ignoré(s)' : '') + '.';
      else txt = 'Aucune image téléversée : ' + (errors[0] && errors[0].error && errors[0].error.message ? errors[0].error.message : 'erreur inconnue');
      msg(txt, !errors.length);
      if (window.toast) {
        if (!errors.length && okCount) window.toast.success(txt, 'Téléversement terminé');
        else if (okCount || skipped) window.toast.warning(txt, 'Téléversement partiel');
        else window.toast.error(txt, 'Téléversement échoué');
      }
      if (btn) { btn.disabled = false; btn.textContent = '+ Téléverser les images'; }
      var fileInput = byId('mediaFiles'); if (fileInput) fileInput.value = '';
      var altInput = byId('mediaAlt'); if (altInput) altInput.value = '';
      var finish = function () { load(); };
      if (kind === 'cover') demoteOtherCovers(project.id, firstCoverId).then(finish).catch(finish);
      else finish();
    });
  }

  /* Une seule couverture par projet : en définir une bascule les autres en galerie. */
  function demoteOtherCovers(projectId, keepId) {
    var client = sb();
    if (!client || !projectId) return Promise.resolve();
    var query = client.from('portfolio_media').update({ kind: 'gallery' }).eq('project_id', projectId).eq('kind', 'cover');
    if (keepId) query = query.neq('id', keepId);
    return query.then(function (r) { return (r && r.error) ? Promise.reject(r.error) : null; });
  }

  function setKind(id, kind) {
    var client = sb();
    if (!client || !id) return;
    var media = state.media.filter(function (m) { return String(m.id) === String(id); })[0] || null;
    var projectId = media && media.project_id;
    var ops = [client.from('portfolio_media').update({ kind: kind }).eq('id', id).then(function (r) {
      if (r && r.error) throw r.error;
    })];
    if (kind === 'cover' && projectId) ops.push(demoteOtherCovers(projectId, id));
    Promise.all(ops).then(function () {
      msg(kind === 'cover' ? 'Image définie comme couverture (les autres sont passées en galerie).' : 'Image remise en galerie.', true);
      if (window.toast) window.toast.success(kind === 'cover' ? 'Couverture mise à jour.' : 'Image remise en galerie.', 'Médiathèque');
      load();
    }).catch(function (e) {
      msg('Mise à jour impossible : ' + ((e && e.message) || e), false);
      if (window.toast) window.toast.error('Mise à jour impossible : ' + ((e && e.message) || e));
    });
  }

  function remove(id, path) {
    var doRemove = function () {
      var client = sb();
      var p = path ? client.storage.from('media').remove([path]).catch(function () {}) : Promise.resolve();
      p.then(function () { return client.from('portfolio_media').delete().eq('id', id); }).then(function (r) {
        if (r && r.error) {
          msg('Suppression impossible : ' + r.error.message, false);
          if (window.toast) window.toast.error('Suppression impossible : ' + r.error.message);
          return;
        }
        msg('Image supprimée.', true);
        if (window.toast) window.toast.danger('L’image a été supprimée de la médiathèque.', 'Image supprimée');
        load();
      });
    };
    if (window.ask) {
      window.ask({
        type: 'danger',
        title: 'Supprimer cette image ?',
        item: path ? path.split('/').pop() : 'Image #' + id,
        message: 'Ce fichier sera retiré du stockage Supabase et de la galerie du projet.',
        confirmText: 'Supprimer définitivement'
      }, doRemove);
    } else if (window.confirm('Supprimer cette image ?')) {
      doRemove();
    }
  }

  function moveToProject(id, newProjectId) {
    var client = sb();
    if (!client || !id || !newProjectId) return;
    client.from('portfolio_media').update({ project_id: newProjectId, kind: 'gallery' }).eq('id', id).then(function (r) {
      if (r && r.error) throw r.error;
      msg('Fichier déplacé vers le projet sélectionné.', true);
      if (window.toast) window.toast.success('Fichier déplacé vers le projet cible.', 'Médiathèque');
      load();
    }).catch(function (e) {
      msg('Déplacement impossible : ' + ((e && e.message) || e), false);
      if (window.toast) window.toast.error('Déplacement impossible : ' + ((e && e.message) || e));
      renderMedia();
    });
  }

  function bind() {
    var root = byId('ct');
    if (!root || root.__mediaBound) return;
    root.__mediaBound = true;
    root.addEventListener('click', function (event) {
      var button = event.target.closest('[data-media]');
      if (!button) return;
      var act = button.getAttribute('data-media');
      if (act === 'upload') upload();
      else if (act === 'remove') remove(button.getAttribute('data-id'), button.getAttribute('data-path'));
      else if (act === 'setkind') setKind(button.getAttribute('data-id'), button.getAttribute('data-kind'));
    });
    root.addEventListener('change', function (event) {
      var target = event.target;
      if (!target) return;
      if (target.id === 'mediaProject') {
        renderMedia();
        return;
      }
      var moveId = target.getAttribute('data-media-move');
      if (moveId) moveToProject(moveId, target.value);
    });
  }

  window.EA_MEDIA = { render: render, load: load };
})();
