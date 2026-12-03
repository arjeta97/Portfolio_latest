# Arjeta's Portfolio

A responsive personal portfolio built with React, Vite, and Tailwind CSS. It
includes an introduction, about section, skills, selected projects, and a
contact call to action.

## Run locally

Requirements: Node.js and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Other commands

```sh
npm run build
npm run preview
npm run lint
```

## Deploy to GitHub Pages

The GitHub Actions workflow builds and deploys the site whenever changes are
pushed to `main`. In the repository settings, set **Pages → Build and
deployment → Source** to **GitHub Actions**. After the first successful
workflow, the site will be available at
`https://arjeta97.github.io/Portfolio_latest/`.

## Personalize

Update the project list in `src/components/Projects.jsx`. The contact button
opens the visitor's default email app; add a recipient address to its `mailto:`
link in `src/components/Contact.jsx` when you have the address you want to use.
