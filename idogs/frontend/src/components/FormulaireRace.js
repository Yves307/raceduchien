import { useState } from 'react';
import api from '../api/api';
import '../styles/modal.css';

export default function FormulaireRace({ race, onFermer, onEnregistre }) {
  const [valeurs, setValeurs] = useState({
    nom: race?.nom || '',
    origine: race?.origine || '',
    taille_moyenne: race?.taille_moyenne || '',
    esperance_vie: race?.esperance_vie || '',
    caractere: race?.caractere || '',
    description: race?.description || '',
  });
  const [image, setImage] = useState(null);
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState('');

  const modifierChamp = (champ) => (e) => setValeurs({ ...valeurs, [champ]: e.target.value });

  const soumettre = async (e) => {
    e.preventDefault();
    setErreur('');
    setEnCours(true);
    try {
      const donnees = new FormData();
      Object.entries(valeurs).forEach(([cle, val]) => donnees.append(cle, val));
      if (image) donnees.append('image', image);

      if (race) {
        await api.put(`/races/${race.id}`, donnees, { headers: { 'Content-Type': 'multipart/form-data' } });
      } else {
        await api.post('/races', donnees, { headers: { 'Content-Type': 'multipart/form-data' } });
      }
      onEnregistre();
    } catch (err) {
      setErreur(err.response?.data?.message || "Erreur lors de l'enregistrement.");
    } finally {
      setEnCours(false);
    }
  };

  return (
    <div className="modal-fond" onClick={onFermer}>
      <div className="modal-carte" onClick={(e) => e.stopPropagation()}>
        <h3>{race ? 'Modifier la race' : 'Ajouter une race'}</h3>
        <form onSubmit={soumettre}>
          <div className="champ">
            <label>Nom de la race</label>
            <input value={valeurs.nom} onChange={modifierChamp('nom')} required />
          </div>
          <div className="modal-ligne">
            <div className="champ"><label>Origine</label><input value={valeurs.origine} onChange={modifierChamp('origine')} /></div>
            <div className="champ"><label>Espérance de vie</label><input value={valeurs.esperance_vie} onChange={modifierChamp('esperance_vie')} placeholder="ex : 12-15 ans" /></div>
          </div>
          <div className="champ">
            <label>Taille moyenne</label>
            <input value={valeurs.taille_moyenne} onChange={modifierChamp('taille_moyenne')} placeholder="ex : 55-65 cm" />
          </div>
          <div className="champ">
            <label>Caractère</label>
            <input value={valeurs.caractere} onChange={modifierChamp('caractere')} placeholder="ex : Loyal, joueur, protecteur" />
          </div>
          <div className="champ">
            <label>Description</label>
            <textarea rows="4" value={valeurs.description} onChange={modifierChamp('description')} />
          </div>
          <div className="champ">
            <label>Photo réelle de la race {race ? '(laisser vide pour garder l\'actuelle)' : ''}</label>
            <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
          </div>

          {erreur && <p className="message-erreur">{erreur}</p>}

          <div className="modal-actions">
            <button type="button" className="bouton bouton-secondaire" onClick={onFermer}>Annuler</button>
            <button type="submit" className="bouton bouton-principal" disabled={enCours}>
              {enCours ? 'Enregistrement...' : 'Enregistrer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
