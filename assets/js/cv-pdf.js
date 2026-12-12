(function (global) {
  'use strict';

  var jsPDF = global.jspdf && global.jspdf.jsPDF;
  if (typeof jsPDF !== 'function') {
    throw new Error('jsPDF must be loaded before the CV PDF generator.');
  }

  var margin = 16;
  var accent = [230, 0, 18];

  function text(value) {
    return value == null ? '' : String(value).trim();
  }

  function create(cv, language) {
    if (!cv || typeof cv !== 'object') {
      throw new TypeError('CV data must be an object.');
    }

    var en = language === 'en';
    var labels = en ? {
      profile: 'Profile',
      education: 'Education',
      certifications: 'Licenses & Certifications',
      experience: 'Professional Experience',
      skills: 'Skills',
      languages: 'Languages',
      interests: 'Interests'
    } : {
      profile: 'Profil',
      education: 'Formation',
      certifications: 'Licences et certifications',
      experience: 'Expérience professionnelle',
      skills: 'Compétences',
      languages: 'Langues',
      interests: 'Centres d’intérêt'
    };
    var doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    var pageWidth = doc.internal.pageSize.getWidth();
    var pageHeight = doc.internal.pageSize.getHeight();
    var contentWidth = pageWidth - margin * 2;
    var y = 18;

    function continuationHeader() {
      doc.setTextColor(95, 95, 95);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.text(text(cv.name) + ' — CV', margin, 11);
      doc.setDrawColor(accent[0], accent[1], accent[2]);
      doc.setLineWidth(0.5);
      doc.line(margin, 14, pageWidth - margin, 14);
      y = 20;
    }

    function newPage() {
      doc.addPage();
      continuationHeader();
    }

    function write(value, options) {
      options = options || {};
      var content = text(value);
      if (!content) return;

      var fontSize = options.fontSize || 10;
      var lineHeight = fontSize * 0.48;
      var x = options.x || margin;
      var width = options.width || contentWidth;
      var paragraphs = content.split(/\r?\n/);
      doc.setFont('helvetica', options.style || 'normal');
      doc.setFontSize(fontSize);
      doc.setTextColor.apply(doc, options.color || [35, 35, 35]);

      paragraphs.forEach(function (paragraph) {
        var lines = paragraph ? doc.splitTextToSize(paragraph, width) : [''];
        lines.forEach(function (line) {
          if (y + lineHeight > pageHeight - margin - 5) newPage();
          if (line) doc.text(line, x, y);
          y += lineHeight;
        });
        y += options.paragraphGap || 0;
      });
    }

    function section(title) {
      if (y + 10 > pageHeight - margin - 5) newPage();
      y += 3;
      doc.setDrawColor(accent[0], accent[1], accent[2]);
      doc.setLineWidth(0.7);
      doc.line(margin, y + 1, margin + 7, y + 1);
      write(title, { fontSize: 12, style: 'bold', color: accent });
      y += 1;
    }

    function entry(item) {
      item = item || {};
      write(item.title, { fontSize: 10.5, style: 'bold' });
      var metadata = [item.organization, item.location, item.period].map(text).filter(Boolean);
      if (metadata.length) {
        write(metadata.join(' · '), { fontSize: 8.5, color: [90, 90, 90] });
      }
      (Array.isArray(item.details) ? item.details : []).forEach(function (detail) {
        write('- ' + text(detail), { fontSize: 9, x: margin + 3, width: contentWidth - 3 });
      });
      y += 2;
    }

    function list(items) {
      (Array.isArray(items) ? items : []).forEach(function (item) {
        if (text(item)) write('- ' + text(item), { fontSize: 9 });
      });
    }

    doc.setFillColor(accent[0], accent[1], accent[2]);
    doc.rect(0, 0, pageWidth, 7, 'F');
    write(cv.name || 'CV', { fontSize: 22, style: 'bold' });
    write(cv.title, { fontSize: 12, color: [75, 75, 75] });
    write((Array.isArray(cv.contact) ? cv.contact : []).map(text).filter(Boolean).join(' · '), {
      fontSize: 8.5,
      color: [80, 80, 80]
    });
    doc.setDrawColor(accent[0], accent[1], accent[2]);
    doc.setLineWidth(0.8);
    doc.line(margin, y + 2, pageWidth - margin, y + 2);
    y += 7;

    if (text(cv.profile)) {
      section(labels.profile);
      write(cv.profile, { fontSize: 9.5, paragraphGap: 1 });
    }

    if (cv.education && cv.education.length) {
      section(labels.education);
      cv.education.forEach(entry);
    }

    if (cv.certifications && cv.certifications.length) {
      section(labels.certifications);
      cv.certifications.forEach(function (certificate) {
        certificate = certificate || {};
        write(certificate.title, { fontSize: 9.5, style: 'bold' });
        var metadata = [certificate.organization, certificate.date, certificate.id, certificate.url].map(text).filter(Boolean);
        if (metadata.length) write(metadata.join(' · '), { fontSize: 8.5, color: [90, 90, 90] });
        y += 1;
      });
    }

    if (cv.experience && cv.experience.length) {
      section(labels.experience);
      cv.experience.forEach(entry);
    }

    if (cv.skills && cv.skills.length) {
      section(labels.skills);
      cv.skills.forEach(function (group) {
        if (!group) return;
        write([text(group.category), (group.items || []).map(text).filter(Boolean).join(' · ')].filter(Boolean).join(': '), {
          fontSize: 9
        });
      });
    }

    if (cv.languages && cv.languages.length) {
      section(labels.languages);
      list(cv.languages);
    }

    if (cv.interests && cv.interests.length) {
      section(labels.interests);
      list(cv.interests);
    }

    var pageCount = doc.getNumberOfPages();
    for (var page = 1; page <= pageCount; page += 1) {
      doc.setPage(page);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(125, 125, 125);
      doc.text(page + ' / ' + pageCount, pageWidth - margin, pageHeight - 7, { align: 'right' });
    }
    doc.setPage(pageCount);
    return doc;
  }

  function filename(name) {
    var stem = text(name)
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    return (stem || 'CV') + '-CV.pdf';
  }

  function download(cv, language) {
    var doc = create(cv, language);
    doc.save(filename(cv.name));
    return doc;
  }

  global.EA_CV_PDF = { create: create, download: download };
})(window);
