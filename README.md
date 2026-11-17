# Abinesh G — Developer Portfolio

React + Vite portfolio showcasing professional work, personal projects, technical skills, education, publications, certifications, and coding practice.

## Local development

```powershell
npm.cmd install
npm.cmd run dev
```

Open http://localhost:5173/

## Build and check

```powershell
npm.cmd run lint
npm.cmd run build
npm.cmd run preview
```

## Edit portfolio content

Edit **`src/data/portfolio.js`** for all personal details, jobs, projects, links, skills, education, publications, certifications, and coding counts.

- Professional projects are described publicly without linking confidential repositories or internal resources.
- Coding-platform counts originate in an earlier résumé and are not automatically refreshed.
- Review certification names and training-provider names against your certificates before publishing.
- Add your public résumé PDF to `public/Abinesh_G_Resume.pdf`, then set `profile.resumeUrl: '/Abinesh_G_Resume.pdf'` in `src/data/portfolio.js`.
- Portrait is `public/Profile.png` and used through `profile.portrait`.

## Customize later

- `src/App.jsx`: sections and layout.
- `src/App.css`: component styling.
- `src/index.css`: global styling.
- React Bits animations will be added after all content is reviewed.

## Deployment

Vercel supports Vite React projects; build command `npm run build` and output directory `dist`.

**Before publishing:** review all public links, work descriptions, personal details, and rights to any images.

## Cinematic redesign preview

A new immersive visual experience is being developed on `design/cinematic-emerald-story` (single PR). It uses the complete existing content in `src/data/portfolio.js` and includes:

- Full-screen editorial hero with React Bits SplitText and interactive ProfileCard
- GSAP-driven scroll reveals, subtle parallax, and a chapter-style navigation rail
- Three featured professional projects with **conceptual CSS/SVG scenes** (not actual internal product screenshots)
- Filterable archive for all remaining personal/professional projects
- Interactive categorized skills, research, education, certifications, coding profiles, and contact actions
- Responsive navigation and reduced-motion support

### Local testing

```powershell
git fetch origin
git switch design/cinematic-emerald-story
git pull --ff-only origin design/cinematic-emerald-story
npm.cmd install
npm.cmd run build
npm.cmd run dev
```

**Important:** The current GitHub `package-lock.json` does not contain GSAP packages even though `package.json` does. Run `npm.cmd install`, then commit the updated lockfile on the feature branch before merging:

```powershell
git add package-lock.json
git commit -m "build: synchronize GSAP dependency lockfile"
git push origin design/cinematic-emerald-story
```

### Content and publication checks

- Do not publicly link workplace code, internal dashboards, private APIs, or confidential documents.
- The featured graphics are purposely labeled illustrative and are not screenshots of production interfaces.
- The résumé ticket opens an email request until a real PDF is added to `public/` and `profile.resumeUrl` is configured.
- Confirm coding totals, certificate issuers, dates, and wording against your latest résumé before deploying.
