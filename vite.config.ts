import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev
export default defineConfig({
  // Ce dépôt est un « site utilisateur » (Mathicraft09.github.io) → servi à la racine, donc '/'.
  // Pour un autre dépôt (ex. Kanban), il faudrait base: '/Kanban/' (voir GITHUB-PAGES-POSSIBILITES.md).
  base: '/',
  plugins: [react()],
})
