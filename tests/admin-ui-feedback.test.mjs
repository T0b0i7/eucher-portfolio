import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { INDEX_SCRIPTS, loadPage, repoRoot } from './helpers.mjs';

const adminScript = fs.readFileSync(path.join(repoRoot, 'assets/js/admin.js'), 'utf8');

function fakeSupabase({ isOwner = true, rpcCalls = [] } = {}) {
  function query() {
    const result = { data: [], error: null };
    const chain = {
      select() { return chain; },
      eq() { return chain; },
      order() { return chain; },
      limit() { return chain; },
      maybeSingle() { return Promise.resolve({ data: null, error: null }); },
      then(resolve, reject) { return Promise.resolve(result).then(resolve, reject); },
      catch(reject) { return Promise.resolve(result).catch(reject); }
    };
    return chain;
  }

  return {
    auth: {
      getSession: () => Promise.resolve({
        data: { session: { user: { id: 'test-owner', user_metadata: {} } } }
      }),
      onAuthStateChange() {}
    },
    rpc(name) {
      rpcCalls.push(name);
      return Promise.resolve({
        data: name === 'is_owner' ? isOwner : { uid: 'private-user-id', role: 'authenticated', owner: false, adminRows: 2 },
        error: null
      });
    },
    from: query
  };
}

async function loadAdminUI(t, supabaseOptions, { requestAdmin = true } = {}) {
  const page = loadPage('index.html', INDEX_SCRIPTS, 'http://localhost/index.html');
  t.after(() => page.close());

  const { window, document } = page;
  window.localStorage.setItem('ea_admin_v1', JSON.stringify({
    profile: { ...window.SEED_PROFILE },
    projects: [{
      id: 1,
      n: 'Akouè App',
      d: 'Gestion financière personnelle',
      cat: 'Mobile',
      st: 'Publié',
      t: 'Expo, React Native',
      u: '',
      preview: '',
      cover: ''
    }],
    skills: [{ id: 1, n: 'React', cat: 'Frontend & Mobile', lv: 90 }],
    exp: [],
    edu: [],
    cvV: 3,
    msgs: [],
    set: { accent: '#e60012', online: true },
    posts: [],
    services: [],
    steps: [],
    shop: [],
    shopV: 3,
    act: [],
    projV: 1,
    impV: 1,
    projectMediaV: 1,
    mockV: 1,
    msgV: 2,
    upd: Date.now()
  }));

  window.eaPush = () => {};
  window.supabase = { createClient: () => fakeSupabase(supabaseOptions) };
  window.eval(adminScript);
  if (requestAdmin) {
    window.__requestAdmin();
    await new Promise((resolve) => setTimeout(resolve, 0));
    await new Promise((resolve) => setTimeout(resolve, 0));
  }

  return { window, document };
}

test('admin toast : affiche les notifications stylées success, danger, warning et info', async (t) => {
  const { window, document } = await loadAdminUI(t);
  const container = document.getElementById('toast');
  assert.ok(container, 'le conteneur #toast doit exister');

  window.toast.success('Projet enregistré', 'Création');
  window.toast.danger('Élément supprimé', 'Suppression');
  window.toast.warning('Champ requis');
  window.toast.info('Synchronisation en cours');

  const toasts = container.querySelectorAll('.ea-toast');
  assert.equal(toasts.length, 4);
  assert.ok(toasts[0].classList.contains('ea-toast--success'));
  assert.equal(toasts[0].querySelector('.ea-toast-title').textContent, 'Création');
  assert.equal(toasts[0].querySelector('.ea-toast-message').textContent, 'Projet enregistré');
  assert.ok(toasts[0].querySelector('.ea-toast-progress-bar'));

  assert.ok(toasts[1].classList.contains('ea-toast--danger'));
  assert.ok(toasts[2].classList.contains('ea-toast--warning'));
  assert.ok(toasts[3].classList.contains('ea-toast--info'));

  // Fermer manuellement le premier toast
  toasts[0].querySelector('.ea-toast-close').click();
  assert.ok(toasts[0].classList.contains('ea-toast-hiding'));
});

test('admin confirmation : modale danger dédiée pour la suppression avec annulation et confirmation', async (t) => {
  const { window, document } = await loadAdminUI(t);

  let confirmed = false;
  window.ask({
    type: 'danger',
    title: 'Supprimer le projet ?',
    item: 'Akouè App',
    message: 'Ce projet sera retiré du portfolio.',
    confirmText: 'Supprimer définitivement'
  }, () => {
    confirmed = true;
  });

  const modal = document.getElementById('md');
  assert.ok(modal.classList.contains('open'));
  const dialog = modal.querySelector('.ea-confirm-dialog--danger[role="dialog"]');
  assert.ok(dialog, 'la modale danger doit être rendue');
  assert.equal(dialog.querySelector('#confirm-modal-title').textContent, 'Supprimer le projet ?');
  assert.equal(dialog.querySelector('.ea-confirm-item-name').textContent, 'Akouè App');
  assert.ok(dialog.querySelector('.ea-confirm-warning-note'), 'l’avertissement d’action irréversible doit être affiché');
  assert.equal(dialog.querySelector('[data-a="ms"]').textContent, 'Supprimer définitivement');

  // Annuler ne doit pas exécuter le callback
  dialog.querySelector('[data-a="mx"]').click();
  assert.equal(modal.classList.contains('open'), false);
  assert.equal(confirmed, false);

  // Réouvrir et confirmer
  window.ask({
    type: 'danger',
    title: 'Supprimer le projet ?',
    item: 'Akouè App',
    message: 'Ce projet sera retiré du portfolio.'
  }, () => {
    confirmed = true;
  });
  modal.querySelector('[data-a="ms"]').click();
  assert.equal(modal.classList.contains('open'), false);
  assert.equal(confirmed, true);
});

test('admin denial : does not reveal account identity or authorization diagnostics', async (t) => {
  const rpcCalls = [];
  const { window, document } = await loadAdminUI(t, { isOwner: false, rpcCalls }, { requestAdmin: false });
  window.setTimeout = (callback) => {
    callback();
    return 0;
  };
  window.__requestAdmin();
  for (let i = 0; i < 10; i += 1) await Promise.resolve();

  const denialText = document.querySelector('#lg').textContent;
  assert.match(denialText, /compte GitHub n’est pas autorisé/i);
  assert.doesNotMatch(denialText, /private-user-id|authenticated|owner|admins/i);
  assert.ok(!rpcCalls.includes('log_admin_attempt'));
});

test('admin projet : la suppression ouvre la modale de confirmation puis affiche un toast danger', async (t) => {
  const { document } = await loadAdminUI(t);

  document.querySelector('[data-v="proj"]').click();
  const delBtn = document.querySelector('[data-a="delp"][data-i="1"]');
  assert.ok(delBtn);
  delBtn.click();

  const modal = document.getElementById('md');
  assert.ok(modal.classList.contains('open'));
  assert.ok(modal.querySelector('.ea-confirm-dialog--danger'));
  assert.equal(modal.querySelector('.ea-confirm-item-name').textContent, 'Akouè App');

  modal.querySelector('[data-a="ms"]').click();
  assert.equal(modal.classList.contains('open'), false);
  assert.equal(document.querySelector('[data-a="delp"][data-i="1"]'), null);

  const dangerToast = document.querySelector('#toast .ea-toast--danger');
  assert.ok(dangerToast, 'un toast danger doit s’afficher après suppression');
  assert.match(dangerToast.textContent, /Akouè App/);
});
