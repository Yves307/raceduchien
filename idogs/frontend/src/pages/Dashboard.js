import { useEffect, useState, useCallback } from 'react';
import api, { urlImage } from '../api/api';
import { useAuth } from '../context/AuthContext';
import FormulaireChien from '../components/FormulaireChien';
import '../styles/dashboard.css';

export default function Dashboard() {
  const { utilisateur } = useAuth();
  const estAdmin = utilisateur?.role === 'admin';

  const [chiens, setChiens] = useState([]);
  const [races, setRaces] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [formulaireOuvert, setFormulaireOuvert] = useState(false);
  const [chienEnEdition, setChienEnEdition] = useState(null);

  const charger = useCallback(async () => {
    setChargement(true);
    const [resChiens, resRaces] = await Promise.all([api.get('/chiens'), api.get('/races')]);
    setChiens(resChiens.data);
    setRaces(resRaces.data);
    setChargement(false);
  }, []);

  useEffect(() => { charger(); }, [charger]);

  const supprimer = async (id) => {
    if (!window.confirm('Supprimer définitivement ce chien du dashboard ?')) return;
    await api.delete(`/chiens/${id}`);
    charger();
  };

  return (
    <div className="dashboard-page">
      <div className="conteneur">
        <div className="titre-section">
          <span className="etiquette-collier">🐾 Dashboard professionnel</span>
          <h2>Gestion des chiens IDogs</h2>
          <p>Chaque profil présente une vraie photo et les caractéristiques principales du chien, à jour en temps réel depuis notre base de données.</p>
        </div>

        {estAdmin && (
          <div className="dashboard-barre-admin">
            <button className="bouton bouton-or" onClick={() => { setChienEnEdition(null); setFormulaireOuvert(true); }}>
              + Importer un nouveau chien
            </button>
          </div>
        )}

        {chargement ? (
          <p className="chargement">Chargement des profils...</p>
        ) : (
          <div className="dashboard-grille">
            {chiens.map((chien) => (
              <article key={chien.id} className="carte dashboard-carte">
                <div className="dashboard-image-zone">
                  {chien.image_url ? (
                    <img src={urlImage(chien.image_url)} alt={chien.nom} />
                  ) : (
                    <div className="dashboard-image-vide">Photo non importée</div>
                  )}
                  <span className="dashboard-race-tag">{chien.race_nom || 'Race inconnue'}</span>
                </div>
                <div className="dashboard-infos">
                  <h3>{chien.nom}</h3>
                  <ul className="dashboard-carac">
                    <li><strong>Âge :</strong> {chien.age || '—'}</li>
                    <li><strong>Taille :</strong> {chien.taille || '—'}</li>
                    <li><strong>Poids :</strong> {chien.poids || '—'}</li>
                    <li><strong>Couleur :</strong> {chien.couleur || '—'}</li>
                    <li><strong>Stock :</strong> {chien.stock}</li>
                  </ul>
                  {chien.description && <p className="dashboard-description">{chien.description}</p>}

                  {estAdmin && (
                    <div className="dashboard-actions-admin">
                      <button className="bouton bouton-secondaire" onClick={() => { setChienEnEdition(chien); setFormulaireOuvert(true); }}>
                        Modifier
                      </button>
                      <button className="bouton bouton-danger" onClick={() => supprimer(chien.id)}>Supprimer</button>
                    </div>
                  )}
                </div>
              </article>
            ))}
            {chiens.length === 0 && <p className="chargement">Aucun chien enregistré pour le moment.</p>}
          </div>
        )}
      </div>

      {formulaireOuvert && (
        <FormulaireChien
          chien={chienEnEdition}
          races={races}
          onFermer={() => setFormulaireOuvert(false)}
          onEnregistre={() => { setFormulaireOuvert(false); charger(); }}
        />
      )}
    </div>
  );
}
