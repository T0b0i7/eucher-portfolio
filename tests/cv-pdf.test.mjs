import test from 'node:test';
import assert from 'node:assert/strict';
import { loadPage, INDEX_SCRIPTS } from './helpers.mjs';

const CV = {
  name: 'Élodie A. / Martin',
  title: 'Ingénieure logiciel',
  contact: ['Porto-Novo, Bénin', 'elodie@example.com'],
  profile: 'Développeuse passionnée par l’innovation numérique.',
  education: [],
  certifications: [{
    title: 'Certification d’ingénieure',
    organization: 'École française',
    date: '2025',
    id: 'CERT-42',
    url: 'https://example.com/certificat'
  }],
  experience: [{
    title: 'Développeuse',
    organization: 'Équipe française',
    period: '2024 – présent',
    details: Array.from({ length: 70 }, (_, index) =>
      `Réalisation ${index + 1} : conception d’une solution fiable et accessible.`
    )
  }],
  skills: [{ category: 'Compétences', items: ['Développement web', 'Sécurité'] }],
  languages: ['Français : courant'],
  interests: ['Innovation numérique']
};

function loadCvPage(t) {
  const page = loadPage('index.html', INDEX_SCRIPTS, 'http://localhost/index.html');
  t.after(() => page.close());
  assert.ok(page.window.EA_CV_PDF, 'le générateur PDF du CV doit être chargé');
  return page;
}

test('CV PDF : crée un PDF multi-page et conserve les accents français', (t) => {
  const page = loadCvPage(t);

  const pdf = page.window.EA_CV_PDF.create(CV, 'fr');
  const output = pdf.output();

  assert.match(output, /^%PDF-/);
  assert.ok(pdf.getNumberOfPages() > 1, 'le CV long doit occuper plusieurs pages');
  assert.ok(output.includes('Ingénieure logiciel'), 'le texte accentué doit rester lisible');
  assert.ok(output.includes('https://example.com/certificat'), 'le lien de certification doit figurer dans le PDF');
});

test('CV PDF : utilise un nom de fichier dérivé du profil et nettoyé', async (t) => {
  const page = loadCvPage(t);

  let filename;
  let clicked;
  const anchorClick = new Promise((resolve) => { clicked = resolve; });
  const originalCreateObjectURL = page.window.URL.createObjectURL;
  const originalRevokeObjectURL = page.window.URL.revokeObjectURL;
  const originalDispatchEvent = page.window.HTMLAnchorElement.prototype.dispatchEvent;
  page.window.URL.createObjectURL = (blob) => {
    assert.equal(blob.type, 'application/pdf');
    return 'blob:cv-pdf';
  };
  page.window.URL.revokeObjectURL = () => {};
  page.window.HTMLAnchorElement.prototype.dispatchEvent = function (event) {
    if (event.type === 'click') {
      filename = this.download;
      clicked();
      return true;
    }
    return originalDispatchEvent.call(this, event);
  };

  try {
    page.window.EA_CV_PDF.download(CV, 'fr');
    await anchorClick;
  } finally {
    page.window.URL.createObjectURL = originalCreateObjectURL;
    page.window.URL.revokeObjectURL = originalRevokeObjectURL;
    page.window.HTMLAnchorElement.prototype.dispatchEvent = originalDispatchEvent;
  }

  assert.equal(filename, 'Elodie-A-Martin-CV.pdf');
});
