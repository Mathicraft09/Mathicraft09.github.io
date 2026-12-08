# Portfolio – Mathieu Abbet

Site en ligne : **https://mathicraft09.github.io/**

React 19 + TypeScript + Vite, routage avec React Router (`HashRouter`), README des projets affichés avec `react-markdown`.

## Commandes

```bash
npm ci            # installer les dépendances
npm run dev       # développement : http://localhost:5173
npm run lint      # vérifier le code
npm run build     # compiler dans dist/
npm run preview   # tester dist/ : http://localhost:4173
```

## Publication

Chaque `git push` sur `main` déclenche `.github/workflows/deploy.yml` (lint → build → GitHub Pages).
Réglage requis : **Settings → Pages → Source : GitHub Actions**.

Méthode manuelle de secours : `npm run deploy` (publie `dist/` sur la branche `gh-pages`).

## Structure

```
src/
├── main.tsx          # point d'entrée + HashRouter
├── App.tsx           # header, routes, thème clair/sombre
├── projets.ts        # ⭐ liste des projets (ajouter un projet ici)
├── Accueil.tsx       # page d'accueil
├── Projet.tsx        # page « Mes Projets » (/#/projets et /#/projets/<id>)
├── Lien.tsx          # page « Mes Liens »
└── README_projet/    # README Markdown de chaque projet
public/               # fichiers copiés tels quels (CV, images…)
```

## Routes

| URL | Page |
|-----|------|
| `/#/` | Accueil |
| `/#/projets` | Tous les projets |
| `/#/projets/<id>` | Un projet mis en avant (README ouvert) |
| `/#/liens` | Liens et contact |
