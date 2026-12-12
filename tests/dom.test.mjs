// Non-régression DOM du portfolio : accueil (7 projets) et fiches projet.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { loadPage, INDEX_SCRIPTS, PROJECT_SCRIPTS, repoRoot } from './helpers.mjs';

const EXPECTED = [
  'Akouè App',
  'Clavis',
  'Havre',
  'Cauris Group International',
  'Savekari Beauty',
  'Portefolio.OS',
  'Vigilance BJ'
];

test('écran de chargement : loader Yin-Yang et salutation rétro', (t) => {
  const page = loadPage('index.html', INDEX_SCRIPTS, 'http://localhost/index.html');
  t.after(() => page.close());

  const splash = page.document.getElementById('ea-splash');
  const loader = splash.querySelector('.loader');
  const welcome = splash.querySelector('[role="status"]');
  const highlight = welcome.querySelector('.ea-sp-highlight');
  const css = fs.readFileSync(path.join(repoRoot, 'assets/css/splash.css'), 'utf8');

  assert.ok(loader, 'loader Yin-Yang absent');
  assert.equal(loader.getAttribute('aria-hidden'), 'true');
  assert.equal(splash.hasAttribute('aria-hidden'), false, 'la salutation doit être accessible');
  assert.equal(welcome.textContent.trim(), 'Mesdames et Messieurs, soyez les bienvenus dans mon univers.');
  assert.equal(welcome.getAttribute('lang'), 'fr');
  assert.ok(highlight, 'accent de salutation absent');
  assert.equal(highlight.textContent, 'bienvenus');
  assert.equal(splash.querySelector('.ea-sp-logo'), null);
  assert.equal(splash.querySelector('.ea-sp-bar'), null);
  assert.match(css, /\.loader\s*\{/);
  assert.match(css, /--color-1:\s*#fff/);
  assert.match(css, /--color-2:\s*#de3500/);
  assert.match(css, /yinYang/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*?animation:\s*none/);
  assert.match(css, /#ea-splash\s+\.ea-sp-in\s*\{[^}]*box-sizing:\s*border-box/s);
  assert.match(css, /#ea-splash\s+\.ea-sp-welcome\s*\{[^}]*width:\s*100%/s);
  assert.match(css, /#ea-splash\s+\.ea-sp-welcome\s*\{[^}]*background:\s*#fff/);
  assert.match(css, /#ea-splash\s+\.ea-sp-welcome\s*\{[^}]*color:\s*#080808/);
  assert.match(css, /#ea-splash\s+\.ea-sp-welcome\s*\{[^}]*border:\s*2px solid #000/);
  assert.match(css, /box-shadow:\s*7px 7px 0 #e60012/);
  assert.match(css, /transform:\s*rotate\(-2deg\)/);
  assert.match(css, /#ea-splash\s+\.ea-sp-highlight\s*\{[^}]*color:\s*#e60012/);
});

test('accueil : le carrousel affiche les 7 projets publiés et 7 pastilles', (t) => {
  const page = loadPage('index.html', INDEX_SCRIPTS, 'http://localhost/index.html');
  t.after(() => page.close());
  const cards = page.document.querySelectorAll('#projectCarousel .project-card');
  assert.equal(cards.length, 7, 'nombre de cartes');
  const names = Array.from(cards).map((c) => c.querySelector('.project-title').textContent.trim());
  for (const name of EXPECTED) assert.ok(names.includes(name), 'carte manquante : ' + name);
  assert.equal(page.document.querySelectorAll('#projectDots button').length, 7, 'pastilles');
  assert.equal(page.errors.length, 0, page.errors.join(' | '));
});

test('accueil : lien vers la galerie complète (anglais par défaut)', (t) => {
  const page = loadPage('index.html', INDEX_SCRIPTS, 'http://localhost/index.html');
  t.after(() => page.close());
  assert.equal(page.document.documentElement.lang, 'en');
  const link = page.document.querySelector('a.all-projects');
  assert.ok(link, 'lien absent');
  assert.equal(link.getAttribute('href'), 'projects.html');
  assert.match(link.textContent, /View all projects/);
});

test('accueil : la version anglaise traduit les textes de présentation, le ticker et les projets', async (t) => {
  const page = loadPage('index.html', INDEX_SCRIPTS, 'http://localhost/index.html');
  t.after(() => page.close());

  page.window.setLang('en');
  await flush();

  assert.equal(page.document.querySelector('#projects .lead').textContent, 'Ideas. Solutions. Real-world impact.');
  assert.equal(page.document.querySelector('.project-subtitle').textContent, 'Discover some of my featured projects, crafted with care and shipped to production.');
  assert.match(page.document.querySelector('#mq1 .mqt').textContent, /Clean code/);
  assert.match(page.document.querySelector('#mq1 .mqt').textContent, /Real-world impact/);
  assert.doesNotMatch(page.document.querySelector('#mq1 .mqt').textContent, /Code propre|Impact réel/);
  assert.deepEqual(
    Array.from(page.document.querySelectorAll('.project-desc')).map((description) => description.textContent),
    [
      'Personal finance app: multiple wallets, transaction tracking and statistics to manage your daily budget.',
      'Typing test app with timed, quote and zen modes, an interactive keyboard, mechanical sounds and accuracy stats.',
      'Complete real estate website with a landing page, property catalogue, editorial journal and floor-plan-based 3D tour.',
      'Multi-page corporate website covering home, about, services, projects, blog and contact, with reusable components and consistent styling.',
      'Digital portfolio and product catalogue for a beauty brand, featuring its story, values, flagship products and direct WhatsApp ordering.',
      'Customizable portfolio template with a modular structure, reusable sections and a design-system foundation.',
      'Collaborative platform for anonymous reporting of digital threats in Benin, including scams, fake profiles, harassment and phishing.'
    ]
  );
  page.window.openP(0);
  await flush();
  const projectDetails = page.document.querySelector('.mbody').textContent;
  assert.match(projectDetails, /StatusPublished/);
  assert.doesNotMatch(projectDetails, /Publié/);
  assert.equal(page.document.documentElement.lang, 'en');

  page.window.setLang('fr');
  await flush();
  assert.equal(page.document.querySelector('#projects .lead').textContent, 'Des idées. Des solutions. Un impact réel.');
  assert.equal(page.document.querySelector('.project-desc').textContent, 'Application mobile de gestion financière personnelle : portefeuilles multiples, suivi des transactions et statistiques pour piloter son budget au quotidien.');
  assert.match(page.document.querySelector('#mq1 .mqt').textContent, /Code propre/);
  assert.doesNotMatch(page.document.querySelector('#mq1 .mqt').textContent, /Clean code|Real-world impact/);
});

test('accueil : parcours présenté en accordéons compactes', (t) => {
  const page = loadPage('index.html', INDEX_SCRIPTS, 'http://localhost/index.html');
  t.after(() => page.close());

  const experiences = page.document.querySelectorAll('#tlExp .journey-detail');
  const education = page.document.querySelectorAll('#tlEdu .journey-detail');

  assert.ok(experiences.length >= 1, 'une expérience doit être rendue');
  assert.ok(education.length >= 1, 'une formation doit être rendue');
  assert.equal(experiences[0].hasAttribute('open'), true, 'première expérience ouverte');
  for (const detail of [...experiences, ...education]) {
    assert.ok(detail.querySelector(':scope > summary'), 'chaque accordéon doit avoir un summary');
  }
});

test('accueil : parcours utilise les données locales personnalisées', (t) => {
  const page = loadPage('index.html', INDEX_SCRIPTS, 'http://localhost/index.html', {
    seedLocalStorage: {
      exp: [{ id: 99, t: 'Custom role', o: 'Custom org', l: 'Remote', p: '2026', d: 'Custom detail' }],
      edu: []
    }
  });
  t.after(() => page.close());

  assert.match(page.document.getElementById('tlExp').textContent, /Custom role/);
  assert.match(page.document.getElementById('tlExp').textContent, /Custom org/);
});

test('CV : les boutons téléchargent les données courantes et une action séparée ouvre l’aperçu', (t) => {
  const page = loadPage('index.html', INDEX_SCRIPTS, 'http://localhost/index.html', {
    seedLocalStorage: {
      projects: [],
      profile: {
        nom: 'Amina T.',
        titre: 'Architecte logiciel',
        en_titre: 'Software Architect',
        bio: 'Profil personnalisé',
        en_bio: 'Custom profile'
      },
      set: { hide_cv: false }
    }
  });
  t.after(() => page.close());

  assert.ok(page.window.EA_CV_PDF, 'le générateur PDF du CV doit être chargé');
  const calls = [];
  page.window.EA_CV_PDF.download = (data, language) => calls.push({ data, language });
  page.window.setLang('fr');
  page.document.getElementById('cvBtn2').click();
  page.window.setLang('en');
  page.document.getElementById('cvBtn3').click();

  assert.equal(calls.length, 2, 'les deux boutons doivent lancer un téléchargement');
  assert.equal(calls[0].data.name, 'Amina T.');
  assert.equal(calls[0].data.title, 'Architecte logiciel');
  assert.ok(calls[0].data.contact.includes('abattieucher@gmail.com'), 'un profil partiel conserve les coordonnées de départ');
  assert.ok(calls[0].data.experience.length > 0, 'les expériences de départ sont utilisées si elles sont absentes');
  assert.equal(calls[0].language, 'fr');
  assert.equal(calls[1].data.title, 'Software Architect');
  assert.equal(calls[1].language, 'en');
  assert.equal(page.document.body.classList.contains('hide-cv'), false);

  const preview = page.document.getElementById('cvPreviewBtn');
  assert.ok(preview, 'une action distincte doit ouvrir l’aperçu imprimable');
  preview.click();
  assert.equal(page.document.getElementById('cv').classList.contains('open'), true);
});

test('CV : le réglage hide_cv masque aussi le téléchargement et l’aperçu', (t) => {
  const page = loadPage('index.html', INDEX_SCRIPTS, 'http://localhost/index.html', {
    seedLocalStorage: { projects: [], set: { hide_cv: true } }
  });
  t.after(() => page.close());

  assert.ok(page.window.EA_CV_PDF, 'le générateur PDF du CV doit être chargé');
  let downloads = 0;
  page.window.EA_CV_PDF.download = () => { downloads += 1; };
  page.document.getElementById('cvBtn2').click();
  page.document.getElementById('cvPreviewBtn').click();

  const css = fs.readFileSync(path.join(repoRoot, 'assets/css/app.css'), 'utf8');
  assert.equal(page.window.HIDE_CV, true);
  assert.equal(page.document.body.classList.contains('hide-cv'), true);
  assert.equal(downloads, 0);
  assert.equal(page.document.getElementById('cv').classList.contains('open'), false);
  assert.match(css, /body\.hide-cv[^{}]*#cvPreviewBtn/);
});

test('fiche projet : rendu complet pour akoue-app', async (t) => {
  const page = loadPage('project.html', PROJECT_SCRIPTS, 'http://localhost/project.html?project=akoue-app');
  t.after(() => page.close());
  await flush();
  assert.equal(page.document.querySelector('.hero-title').textContent.trim(), 'Akouè App');
  assert.equal(page.document.querySelectorAll('#projectPreviewGrid img').length, 4, 'galerie');
  assert.equal(page.document.querySelector('#projectNotFound').hidden, true);
  assert.equal(page.errors.length, 0, page.errors.join(' | '));
});

test('fiche projet : slug inconnu affiche la page introuvable', async (t) => {
  const page = loadPage('project.html', PROJECT_SCRIPTS, 'http://localhost/project.html?project=inconnu-xyz');
  t.after(() => page.close());
  await flush();
  assert.equal(page.document.querySelector('#projectNotFound').hidden, false);
  assert.equal(page.document.querySelector('#projectDetail').hidden, true);
});

function apiRow(overrides = {}) {
  return Object.assign({
    id: 'api-1',
    slug: 'projet-api',
    title: 'Projet API',
    short_desc: 'Depuis l’API',
    long_desc: 'Description API.',
    status: 'published',
    featured: false,
    sort_order: 1,
    role: 'Conception',
    sector: 'Web',
    demo_url: 'https://example.com',
    repo_url: null,
    demo_visible: true,
    repo_visible: false,
    published_at: '2026-11-14T00:00:00Z',
    updated_at: '2026-11-14T00:00:00Z',
    impact: [],
    features: ['Fonction API'],
    portfolio_project_categories: [{ portfolio_categories: { slug: 'web', name: 'Web' } }],
    portfolio_project_tags: [{ portfolio_tags: { slug: 'web', name: 'Web' } }],
    portfolio_project_technologies: [{ portfolio_technologies: { slug: 'react', name: 'React', icon: null } }],
    portfolio_media: []
  }, overrides);
}

function apiFetch(rows, fail) {
  return (url) => {
    const decoded = decodeURIComponent(String(url));
    if (fail) return Promise.reject(new Error('offline'));
    if (decoded.indexOf('/rest/v1/portfolio_projects?') >= 0) {
      return Promise.resolve({
        ok: true,
        status: 200,
        headers: { get: (name) => (/content-range/i.test(name) ? '0-' + Math.max(0, rows.length - 1) + '/' + rows.length : null) },
        json: () => Promise.resolve(rows),
        text: () => Promise.resolve('')
      });
    }
    return Promise.resolve({ ok: false, status: 503, headers: { get: () => null }, json: () => Promise.resolve(null), text: () => Promise.resolve('') });
  };
}

const flush = (ms = 60) => new Promise((resolve) => setTimeout(resolve, ms));

test('accueil : carrousel alimenté par l’API et brouillons ignorés', async (t) => {
  const rows = [apiRow(), apiRow({ id: 'api-2', slug: 'brouillon', title: 'Brouillon API', status: 'draft' })];
  const page = loadPage('index.html', INDEX_SCRIPTS, 'http://localhost/index.html', { fetch: apiFetch(rows) });
  t.after(() => page.close());
  await flush();
  const cards = page.document.querySelectorAll('#projectCarousel .project-card');
  assert.equal(cards.length, 1, 'un seul projet publié attendu');
  assert.match(page.document.getElementById('projectCarousel').textContent, /Projet API/);
  assert.doesNotMatch(page.document.getElementById('projectCarousel').textContent, /Brouillon API/);
  assert.equal(page.document.body.dataset.dataSource, 'api');
});

test('accueil : repli catalogue quand l’API échoue', async (t) => {
  const page = loadPage('index.html', INDEX_SCRIPTS, 'http://localhost/index.html', { fetch: apiFetch([], true) });
  t.after(() => page.close());
  await flush();
  assert.equal(page.document.querySelectorAll('#projectCarousel .project-card').length, 7);
  assert.equal(page.document.body.dataset.dataSource, 'catalog');
});

test('fiche projet : projet servi par l’API hors catalogue', async (t) => {
  const page = loadPage('project.html', PROJECT_SCRIPTS, 'http://localhost/project.html?project=projet-api', { fetch: apiFetch([apiRow()]) });
  t.after(() => page.close());
  await flush();
  assert.equal(page.document.querySelector('.hero-title').textContent.trim(), 'Projet API');
  assert.equal(page.document.querySelector('#projectNotFound').hidden, true);
});

test('fiche projet : API introuvable mais catalogue connu -> repli local', async (t) => {
  const page = loadPage('project.html', PROJECT_SCRIPTS, 'http://localhost/project.html?project=akoue-app', { fetch: apiFetch([]) });
  t.after(() => page.close());
  await flush();
  assert.equal(page.document.querySelector('.hero-title').textContent.trim(), 'Akouè App');
  assert.equal(page.document.querySelector('#projectNotFound').hidden, true);
});

test('fiche projet : un brouillon renvoyé par erreur n’est pas affiché', async (t) => {
  const page = loadPage('project.html', PROJECT_SCRIPTS, 'http://localhost/project.html?project=projet-api', { fetch: apiFetch([apiRow({ status: 'draft' })]) });
  t.after(() => page.close());
  await flush();
  assert.equal(page.document.querySelector('#projectNotFound').hidden, false);
  assert.equal(page.document.querySelector('#projectDetail').hidden, true);
});

test('fiche projet : aperçu local d’un brouillon', async (t) => {
  const page = loadPage('project.html', PROJECT_SCRIPTS, 'http://localhost/project.html?project=mon-brouillon&preview=1', {
    seedLocalStorage: { projects: [{ id: 99, n: 'Mon Brouillon', d: 'Description brouillon', st: 'Brouillon', cat: 'Web', t: 'React', f: [], impact: [] }] }
  });
  t.after(() => page.close());
  await flush();
  assert.equal(page.document.querySelector('.hero-title').textContent.trim(), 'Mon Brouillon');
  assert.equal(page.document.getElementById('projectNotFound').hidden, true);
});

test('fiche projet : bouton teaser vidéo présent si video_url et ouverture de la modale smartphone', async (t) => {
  const page = loadPage('project.html', PROJECT_SCRIPTS, 'http://localhost/project.html?project=projet-video&preview=1', {
    seedLocalStorage: {
      projects: [{
        id: 101,
        n: 'Projet Vidéo',
        d: 'Projet avec teaser vidéo TikTok',
        st: 'Publié',
        cat: 'Web',
        t: 'Next.js',
        video_url: 'https://www.tiktok.com/@eucher/video/7123456789012345678',
        f: [],
        impact: []
      }]
    }
  });
  t.after(() => page.close());
  await flush();
  const teaserBtn = page.document.querySelector('.btn-teaser');
  assert.ok(teaserBtn, 'le bouton teaser doit être présent');
  assert.match(teaserBtn.textContent, /Teaser vidéo/);

  teaserBtn.click();
  const backdrop = page.document.querySelector('#phoneModalBackdrop');
  assert.ok(backdrop, 'la modale smartphone doit être créée');
  const iframe = backdrop.querySelector('iframe');
  assert.ok(iframe, 'l’iframe TikTok doit être présente');
  assert.match(iframe.getAttribute('src'), /tiktok\.com\/embed\/v2\/7123456789012345678/);
});
