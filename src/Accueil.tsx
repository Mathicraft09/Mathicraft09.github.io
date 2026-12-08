import { Link } from 'react-router-dom';
import { PROJETS } from './projets';
import './Accueil.css';

function Accueil() {
  return (
    <>
      <div className="conteneur-princ">
        <section className="description-perso">
          <h2>Ma Personne :</h2>
          <ul className="liste-description">
            <li>Développeur Backend & Étudiant (en plein domptage de serveurs)</li>
            <li>
              Langages :
              <ul className="liste-langages">
                <li><strong>Main Python :</strong> du script rapide aux architectures robustes</li>
                <li>Aussi à l'aise avec <strong>JavaScript / TypeScript</strong> quand le Frontend appelle à l'aide</li>
                <li>Bases en <strong>C# et C++</strong> (assez pour comprendre la mémoire et prier à la compilation)</li>
              </ul>
            </li>
            <li>Passionné d'algorithmique et de résolution de problèmes complexes</li>
            <li>En guerre ouverte avec le CSS (il n'avait qu'à pas commencer aussi)</li>
            <li>Traduit efficacement le café en code fonctionnel</li>
          </ul>
        </section>
        <section className="projets-cours">
          <h2>Mes Projets :</h2>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Nom</th>
                  <th>Description</th>
                  <th>Détails</th>
                </tr>
              </thead>
              <tbody>
                {PROJETS.map(p => (
                  <tr key={p.id}>
                    <td>{p.nom}</td>
                    <td>{p.resume}</td>
                    <td>
                      <Link className="link-btn" to={`/projets/${p.id}`}>
                        {p.nom}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}

export default Accueil;
