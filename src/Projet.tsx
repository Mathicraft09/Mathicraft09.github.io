import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { PROJETS } from './projets';
import './Projet.css';

function Projet() {
    // /#/projets/game-of-life → id = "game-of-life"
    const { id } = useParams();

    // Quand on arrive depuis l'Accueil, on descend jusqu'au projet choisi
    useEffect(() => {
        if (!id) { window.scrollTo(0, 0); return; }
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, [id]);

    return (
        <div className="projets">
            <h2>Mes Projets</h2>
            <section>
                {PROJETS.map(p => (
                    <article id={p.id} key={p.id} className={p.id === id ? 'cible' : undefined}>
                        <h3>{p.titre}</h3>
                        <p>{p.description}</p>
                        {/* le README est ouvert d'office pour le projet ciblé */}
                        <details open={p.id === id}>
                            <summary>Voir le README du projet</summary>
                            <div>
                                <ReactMarkdown>{p.readme}</ReactMarkdown>
                            </div>
                        </details>
                        <div className="boutons">
                            <a className="link-btn" href={p.github} target="_blank" rel="noopener noreferrer">
                                GitHub
                            </a>
                            {p.demo && (
                                <a className="link-btn" href={p.demo} target="_blank" rel="noopener noreferrer">
                                    Démo en ligne
                                </a>
                            )}
                        </div>
                    </article>
                ))}
            </section>
        </div>
    )
}

export default Projet;
