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
