# Saba Yasmeen M Kamdod: Portfolio

Personal portfolio website built with **React 18 + Vite + Framer Motion**.

## Features
- Light / dark theme toggle (remembers your choice)
- Typing animation for roles, animated stat counters, 3D-tilt photo
- Scroll progress bar, active-section navbar, mobile menu
- Experience timeline that draws itself as you scroll
- Project filters (All / AI / Web / ML), 3D-tilt cards, pop-up project details
- Skills, education, hackathons, certifications sections
- Working contact form (Formspree) with validation
- `Ctrl + K` quick search to jump to any section or project
- Resume download, back-to-top button, fully responsive, respects "reduce motion"

---

## 1. Run it on your computer (VS Code)

You need **Node.js 18 or newer**. Check by typing `node -v` in a terminal. If it's missing, install the LTS version from https://nodejs.org.

1. Unzip `saba-portfolio.zip`.
2. Open VS Code → **File → Open Folder…** → choose the `saba-portfolio` folder.
3. Open the terminal: **Terminal → New Terminal**.
4. Install packages (first time only):
   ```bash
   npm install
   ```
5. Start the site:
   ```bash
   npm run dev
   ```
6. Your browser opens at **http://localhost:5173**. Any change you save shows up instantly.
7. To stop it, click in the terminal and press `Ctrl + C`.

## 2. Add your photo

1. Use a clear, professional headshot. A square crop works best.
2. Rename it to exactly **`profile.jpg`**.
3. Put it in the **`public`** folder (next to `Saba_Yasmeen_Resume.pdf`).
4. Refresh the page. Until a photo is added, your initials "SK" are shown.

## 3. Connect the contact form (Formspree, free)

1. Go to https://formspree.io and sign up with your Gmail.
2. Click **New Form**, name it "Portfolio", and use your Gmail as the email.
3. Copy the form ID from the endpoint. Example: `https://formspree.io/f/xyzabcde` → the ID is `xyzabcde`.
4. In the project folder, copy `.env.example` and rename the copy to **`.env`**.
5. Inside `.env`, write: `VITE_FORMSPREE_ID=xyzabcde` (your ID).
6. Stop the server (`Ctrl + C`) and run `npm run dev` again.
7. Send a test message. The first time, Formspree emails you to confirm.

Until the form is connected, the **Send** button opens the visitor's email app instead.

## 4. Change any text

All content (summary, projects, skills, education…) lives in **`src/data/portfolio.js`**.
Edit it, save, and the site updates. Colors and fonts are at the top of **`src/index.css`**.
To update the resume, replace `public/Saba_Yasmeen_Resume.pdf` with your new file (same name).

## 5. Deploy on Vercel (recommended, free)

1. Create a GitHub repository (for example `portfolio`) and push this folder:
   ```bash
   git init
   git add .
   git commit -m "Portfolio website"
   git branch -M main
   git remote add origin https://github.com/sabaykamdod07/portfolio.git
   git push -u origin main
   ```
2. Go to https://vercel.com → **Sign up with GitHub**.
3. **Add New → Project** → import the `portfolio` repo.
4. Vercel detects **Vite** automatically (Build command `npm run build`, Output directory `dist`).
5. Open **Environment Variables** and add `VITE_FORMSPREE_ID` = your Formspree ID.
6. Click **Deploy**. In about a minute you get a link like `https://portfolio-xxxx.vercel.app`.
7. Every time you `git push`, Vercel redeploys automatically.

## Deploy on Render (alternative)

1. https://render.com → **New → Static Site** → connect your GitHub repo.
2. Build command: `npm install && npm run build`
3. Publish directory: `dist`
4. Add the environment variable `VITE_FORMSPREE_ID`, then **Create Static Site**.

---

## Project structure
```
saba-portfolio/
├─ public/
│  ├─ Saba_Yasmeen_Resume.pdf   ← resume visitors download
│  ├─ profile.jpg               ← add your photo here
│  └─ favicon.svg
├─ src/
│  ├─ data/portfolio.js         ← ALL website text
│  ├─ components/               ← one file per section
│  ├─ hooks/                    ← theme + active section logic
│  ├─ App.jsx                   ← puts all sections together
│  ├─ main.jsx                  ← entry point
│  └─ index.css                 ← all styles, colours, fonts
├─ .env.example                 ← copy to .env for the contact form
├─ index.html
├─ package.json
└─ vite.config.js
```
