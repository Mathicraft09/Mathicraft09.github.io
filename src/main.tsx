import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

// HashRouter : les URLs ressemblent à https://mathicraft09.github.io/#/projets
// C'est la solution la plus simple sur GitHub Pages (pas de serveur pour
// rediriger /projets vers index.html, donc un BrowserRouter donnerait une 404
// quand on recharge la page ou qu'on partage un lien).
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)
