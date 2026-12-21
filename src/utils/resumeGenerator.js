import {
  ACTIVITIES,
  CERTIFICATIONS,
  EDUCATION,
  INTERESTS,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData.js';

/**
 * Generates and opens a clean, ATS-friendly printable Resume HTML view
 * when `/resume.pdf` has not been dropped into `public/` yet.
 * If the user places their own `public/resume.pdf`, it downloads that file directly.
 */
export async function triggerResumeDownload() {
  try {
    const res = await fetch(PROFILE.resumePath, { method: 'HEAD' });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('pdf')) {
      const link = document.createElement('a');
      link.href = PROFILE.resumePath;
      link.download = 'Lakshit_PJN_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
      return { mode: 'pdf' };
    }
  } catch {
    // Fall through to generated printable resume
  }

  const allSkills = SKILL_CATEGORIES.flatMap((cat) => cat.skills.map((s) => s.name));
  const resumeHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${PROFILE.name} — Resume</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
      color: #0B192C;
      background: #F4F6F9;
      padding: 32px 16px;
      line-height: 1.5;
    }
    .page {
      max-width: 820px;
      margin: 0 auto;
      background: #FFFFFF;
      padding: 44px 48px;
      border-top: 6px solid #00BFA6;
      box-shadow: 0 20px 50px rgba(11, 25, 44, 0.1);
    }
    header {
      border-bottom: 1px solid #CBD5E1;
      padding-bottom: 18px;
      margin-bottom: 22px;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
    }
    h1 { font-size: 28px; letter-spacing: 0.02em; color: #0B192C; }
    .subtitle { font-size: 13px; color: #009B86; font-weight: 600; margin-top: 4px; }
    .contact { font-size: 12px; color: #334155; text-align: right; }
    .contact div { margin-bottom: 3px; }
    h2 {
      font-size: 12px;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: #19376D;
      border-bottom: 1.5px solid #00BFA6;
      display: inline-block;
      padding-bottom: 2px;
      margin: 18px 0 10px;
    }
    p { font-size: 13px; color: #334155; }
    .item { margin-bottom: 12px; }
    .item-title { font-size: 14px; font-weight: 700; color: #0B192C; }
    .item-meta { font-size: 12px; color: #009B86; font-weight: 600; }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
    .chip {
      font-size: 11px;
      padding: 4px 10px;
      background: #F4F6F9;
      border: 1px solid #CBD5E1;
      border-radius: 4px;
      color: #0B192C;
    }
    .actions {
      max-width: 820px;
      margin: 0 auto 14px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
      color: #475569;
    }
    .btn {
      background: #0B192C;
      color: #FFFFFF;
      border: none;
      padding: 9px 18px;
      border-radius: 6px;
      font-weight: 600;
      cursor: pointer;
    }
    @media print {
      body { background: #FFFFFF; padding: 0; }
      .page { box-shadow: none; padding: 24px 28px; }
      .actions { display: none; }
    }
  </style>
</head>
<body>
  <div class="actions">
    <span>Tip: Click "Print / Save as PDF" or place your own file at <strong>public/resume.pdf</strong>.</span>
    <button class="btn" onclick="window.print()">Print / Save as PDF</button>
  </div>
  <div class="page">
    <header>
      <div>
        <h1>${PROFILE.displayName}</h1>
        <div class="subtitle">${PROFILE.headlineTitle}</div>
      </div>
      <div class="contact">
        <div>${PROFILE.email}</div>
        <div>${PROFILE.phone}</div>
        <div>linkedin.com/in/lakshit-p-j-n-014331430</div>
      </div>
    </header>

    <h2>Profile</h2>
    <p>${PROFILE.intro} ${PROFILE.goal}</p>

    <h2>Education</h2>
    ${EDUCATION.map(
      (ed) => `
      <div class="item">
        <div class="item-title">${ed.institution}</div>
        <div class="item-meta">${ed.department} • ${ed.level}</div>
        <p>${ed.summary}</p>
      </div>`
    ).join('')}

    <h2>Projects & Innovations</h2>
    ${PROJECTS.map(
      (p) => `
      <div class="item">
        <div class="item-title">${p.title}</div>
        <div class="item-meta">${p.event}</div>
        <p>${p.description}</p>
      </div>`
    ).join('')}

    <h2>Hackathons & Activities</h2>
    ${ACTIVITIES.map(
      (a) => `
      <div class="item">
        <div class="item-title">${a.title}</div>
        <div class="item-meta">${a.tag} — ${a.subtitle}</div>
        <p>${a.description}</p>
      </div>`
    ).join('')}

    <h2>Technical Skills</h2>
    <div class="chips">${allSkills.map((s) => `<span class="chip">${s}</span>`).join('')}</div>

    <h2>Certifications & Learning</h2>
    ${CERTIFICATIONS.map(
      (c) => `
      <div class="item">
        <div class="item-title">${c.title}</div>
        <div class="item-meta">${c.issuer}</div>
        <p>${c.description}</p>
      </div>`
    ).join('')}

    <h2>Engineering Interests</h2>
    <div class="chips">${INTERESTS.map((i) => `<span class="chip">${i.title}</span>`).join('')}</div>
  </div>
</body>
</html>`;

  const win = window.open('', '_blank', 'noopener,noreferrer');
  if (win) {
    win.document.open();
    win.document.write(resumeHtml);
    win.document.close();
    return { mode: 'generated' };
  }

  // Fallback if pop-up blocked: download as HTML file
  const blob = new Blob([resumeHtml], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Lakshit_PJN_Resume.html';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  return { mode: 'downloaded-html' };
}
