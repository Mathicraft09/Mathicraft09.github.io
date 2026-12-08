// Liste UNIQUE des projets affichés sur le site.
// Pour ajouter un projet : ajoute un objet ici (+ son README dans src/README_projet/),
// il apparaîtra automatiquement sur l'Accueil ET sur la page « Mes Projets ».
import KanbanMarkdown from './README_projet/kanban_readme.md?raw';
import EcoTrackerMarkdown from './README_projet/eco-tracker.md?raw';
import GameOfLifeMarkdown from './README_projet/game-of-life.md?raw';

export type Projet = {
  id: string;           // utilisé dans l'URL : /#/projets/<id>
  nom: string;          // nom court (tableau de l'Accueil)
  titre: string;        // titre sur la page Projets
  resume: string;       // description courte (Accueil)
  description: string;  // description (page Projets)
  github: string;       // lien vers le dépôt
  demo?: string;        // optionnel : lien vers une démo en ligne (ex. https://mathicraft09.github.io/Kanban/)
  readme: string;       // contenu Markdown du README
};

export const PROJETS: Projet[] = [
  {
    id: 'gestionnaire-kanban',
    nom: 'Kanban',
    titre: 'Kanban',
    resume: 'Petit gestionnaire de notes en React (localStorage)',
    description: 'Gestionnaire de notes personnelles stockées en localStorage.',
    github: 'https://github.com/Mathicraft09/Kanban',
    readme: KanbanMarkdown,
  },
  {
    id: 'eco-tracker',
    nom: 'Eco-Tracker',
    titre: 'Eco-Tracker',
    resume: 'Petit gestionnaire de budget en Svelte',
    description: 'Gestionnaire de budget.',
    github: 'https://github.com/Mathicraft09/Eco-Tracker',
    readme: EcoTrackerMarkdown,
  },
  {
    id: 'game-of-life',
    nom: 'Game of Life',
    titre: 'Jeu de la Vie de Conway',
    resume: 'Petit jeu de la vie en C++',
    description: 'Automate cellulaire en C++ avec interface graphique Raylib.',
    github: 'https://github.com/Mathicraft09/GameOfLife',
    readme: GameOfLifeMarkdown,
  },
];
