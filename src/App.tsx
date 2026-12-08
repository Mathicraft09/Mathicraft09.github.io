import { useState, useEffect } from "react";
import { Link, NavLink, Navigate, Route, Routes } from "react-router-dom";
import "./App.css"
import Accueil from './Accueil';
import Projet from './Projet.tsx'
import Lien from './Lien.tsx'

type Theme = "light" | "dark";

// Thème initial : celui enregistré, sinon celui du système
function themeInitial(): Theme {
  try {
    const t = localStorage.getItem("theme");
    if (t === "light" || t === "dark") return t;
  } catch { /* localStorage indisponible */ }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function App() {
  const [theme, setTheme] = useState<Theme>(themeInitial);

  useEffect(() => {
    document.body.classList.toggle("dark-theme", theme === "dark");
    try { localStorage.setItem("theme", theme); } catch { /* ignore */ }
  }, [theme]);

  const toggleTheme = () => setTheme(prev => (prev === "light" ? "dark" : "light"));

  return (
    <>
      <header className="app-header header-container">
        <Link to="/" className="header-logo">
          <h1>Mathieu Abbet</h1>
        </Link>
        <nav className="nav-menu">
          <NavLink className="nav-link" to="/projets">Mes Projets</NavLink>
          <NavLink className="nav-link" to="/liens">Mes Liens</NavLink>
          <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Changer de thème">
            {theme === "light" ? "Dark" : "Light"}
          </button>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/projets" element={<Projet />} />
          <Route path="/projets/:id" element={<Projet />} />
          <Route path="/liens" element={<Lien />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer>
        <div>© {new Date().getFullYear()} Mathieu Abbet</div>
      </footer>
    </>
  );
}

export default App;
