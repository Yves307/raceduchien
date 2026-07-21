import { useEffect, useState, useCallback } from 'react';
import api, { urlImage } from '../api/api';
import { useAuth } from '../context/AuthContext';
import FormulaireRace from '../components/FormulaireRace';
import '../styles/information.css';

export default function Information() {
  const { utilisateur } = useAuth();
  const estAdmin = utilisateur?.role === 'admin';

  const [races, setRaces] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [formulaireOuvert, setFormulaireOuvert] = useState(false);
  const [raceEnEdition, setRaceEnEdition] = useState(null);
  const [raceOuverte, setRaceOuverte] = useState(null);

  const charger = useCallback(async () => {
    setChargement(true);
    const { data } = await api.get('/races');
    setRaces(data);
    setChargement(false);
  }, []);

  useEffect(() => { charger(); }, [charger]);

  const supprimer = async (id) => {
    if (!window.confirm('Supprimer définitivement cette race ?')) return;
    await api.delete(`/races/${id}`);
    setRaceOuverte(null);
    charger();
  };

  return (
    <div className="information-page">
      <div className="conteneur">
        <div className="titre-section">
          <span className="etiquette-collier">🐾 Informations</span>
          <h2>Les races de chiens IDogs</h2>
          <p>Découvrez le caractère, l'origine et les particularités de chaque race avant d'accueillir votre futur compagnon.</p>
        </div>

        {estAdmin && (
          <div className="dashboard-barre-admin">
            <button className="bouton bouton-or" onClick={() => { setRaceEnEdition(null); setFormulaireOuvert(true); }}>
              + Importer une nouvelle race
            </button>
          </div>
        )}

        {chargement ? (
          <p className="chargement">Chargement des races...</p>
        ) : (
          <div className="information-grille">
            {races.map((race) => (
              <article key={race.id} className="carte information-carte" onClick={() => setRaceOuverte(race)}>
                <div className="information-image-zone">
                  {race.image_url ? <img src={urlImage(race.image_url)} alt={race.nom} /> : <div className="dashboard-image-vide">Photo non importée</div>}
                </div>
                <div className="information-infos">
                  <h3>{race.nom}</h3>
                  <p className="information-origine">{race.origine || 'Origine non précisée'}</p>
                </div>
              </article>
            ))}
            {races.length === 0 && <p className="chargement">Aucune race enregistrée pour le moment.</p>}
          </div>
        )}
      </div>

      {raceOuverte && (
        <div className="modal-fond" onClick={() => setRaceOuverte(null)}>
          <div className="carte information-detail" onClick={(e) => e.stopPropagation()}>
            <button className="information-fermer" onClick={() => setRaceOuverte(null)}>✕</button>
            {raceOuverte.image_url && <img src={urlImage(raceOuverte.image_url)} alt={raceOuverte.nom} />}
            <div className="information-detail-corps">
              <h3>{raceOuverte.nom}</h3>
              <ul className="dashboard-carac">
                <li><strong>Origine :</strong> {raceOuverte.origine || '—'}</li>
                <li><strong>Taille moyenne :</strong> {raceOuverte.taille_moyenne || '—'}</li>
                <li><strong>Espérance de vie :</strong> {raceOuverte.esperance_vie || '—'}</li>
                <li><strong>Caractère :</strong> {raceOuverte.caractere || '—'}</li>
              </ul>
              <p>{raceOuverte.description}</p>

              {estAdmin && (
                <div className="dashboard-actions-admin">
                  <button className="bouton bouton-secondaire" onClick={() => { setRaceEnEdition(raceOuverte); setFormulaireOuvert(true); }}>
                    Modifier
                  </button>
                  <button className="bouton bouton-danger" onClick={() => supprimer(raceOuverte.id)}>Supprimer</button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {formulaireOuvert && (
        <FormulaireRace
          race={raceEnEdition}
          onFermer={() => setFormulaireOuvert(false)}
          onEnregistre={() => { setFormulaireOuvert(false); setRaceOuverte(null); charger(); }}
        />
      )}
    </div>
  );
}
