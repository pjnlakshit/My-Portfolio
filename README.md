# Lakshit P J N — Personal Portfolio Website

A modern, responsive, deployment-ready Civil Engineering portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

- **Brand Favicon:** `LPN` (`public/favicon.svg`)
- **Profile Photograph:** `public/profile-photo.jpg` (displayed prominently in Hero, About, and Contact)
- **Project Visuals:** `public/projects/` (Smart Water Purification, Renewable Energy, Greywater Reuse)
- **Hosting Ready:** Pre-configured for **Vercel** (`vercel.json`) and **Netlify** (`netlify.toml` + `public/_redirects`)

---

## Local Development

```powershell
# 1. Navigate to the project folder
cd "C:\Users\pjnla\.gemini\antigravity\scratch\lakshit-portfolio"

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open `http://localhost:5173` in Google Chrome.

To build the production bundle (`dist/`):

```powershell
npm run build
npm run preview
```

---

## Publish Online & Get a Public Website URL

### Option 1: Netlify Drop (Fastest — No Git Needed, ~60 Seconds)
1. Run `npm run build` to generate the `dist/` folder (already built and verified!).
2. Go to **https://app.netlify.com/drop** and sign in (free).
3. Drag and drop the **`dist`** folder (`C:\Users\pjnla\.gemini\antigravity\scratch\lakshit-portfolio\dist`) onto the page.
4. Netlify instantly publishes your site at a live public URL like `https://your-site.netlify.app`.
5. In **Site configuration → Domain management**, you can rename the subdomain (e.g., `lakshit-pjn.netlify.app`) or connect a custom domain.

### Option 2: Vercel (Recommended for Continuous Updates via GitHub)
1. Push this folder to a new GitHub repository.
2. Go to **https://vercel.com/new** and import your repository.
3. Vercel automatically detects **Vite** using `vercel.json`:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. *(Optional)* Under **Environment Variables**, add `VITE_FORMSPREE_ENDPOINT` to enable direct contact form emails.
5. Click **Deploy** — you immediately receive a public HTTPS URL like `https://lakshit-pjn.vercel.app`.

### Option 3: Netlify via GitHub
1. Push this folder to GitHub.
2. Go to **https://app.netlify.com** → **Add new site** → **Import an existing project**.
3. Netlify reads `netlify.toml` automatically (`npm run build`, publish `dist`).
4. Click **Deploy site**!

---

## Enabling Direct Contact Form Emails (Formspree)

The contact form never fakes submissions. Without an endpoint configured, visitors see a clear message and a pre-filled **Send via Email App (`mailto:`)** button.

1. Create a free form at **https://formspree.io** pointing to `pjnlakshit@gmail.com`.
2. Copy `.env.example` to `.env` and add:
   ```env
   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/yourFormId
   ```
3. Rebuild (`npm run build`) or add the same variable in Vercel / Netlify **Environment Variables**.

---

## Updating Content & Media

- **Text, Interests, Education, Projects, Skills, Certifications:** edit `src/data/portfolioData.js`
- **Profile Photo:** replace `public/profile-photo.jpg`
- **Resume PDF:** place your PDF at `public/resume.pdf` (when missing, **Download Resume** opens a printable resume view you can save as PDF)
- **Project Diagrams / Photos:** attach previews inside any project modal, or add files inside `public/projects/`
- **Certificate / Badge Images:** upload previews directly inside any certification card, or add files inside `public/certificates/`

---

## Zero-Install Offline Copy

A standalone offline copy (no Node.js required) is also included in `chrome-webpage/index.html` — double-click `chrome-webpage/Open_Portfolio_in_Chrome.bat` anytime.
