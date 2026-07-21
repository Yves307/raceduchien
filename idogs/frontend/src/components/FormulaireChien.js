import { useState } from 'react';
import api from '../api/api';
import '../styles/modal.css';

export default function FormulaireChien({ chien, races, onFermer, onEnregistre }) {
  const [valeurs, setValeurs] = useState({
    nom: chien?.nom || '',
    race_id: chien?.race_id || '',
    age: chien?.age || '',
    taille: chien?.taille || '',
    poids: chien?.poids || '',
    couleur: chien?.couleur || 'Marron et blanc',
    prix: chien?.prix || '',
    stock: chien?.stock ?? 1,
    description: chien?.description || '',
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

      if (chien) {
        await api.put(`/chiens/${chien.id}`, donnees, { headers: { 'Content-Type': 'multipart/form-data' } });
      } else {
        await api.post('/chiens', donnees, { headers: { 'Content-Type': 'multipart/form-data' } });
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
        <h3>{chien ? 'Modifier le chien' : 'Ajouter un chien'}</h3>
        <form onSubmit={soumettre}>
          <div className="champ">
            <label>Nom du chien</label>
            <input value={valeurs.nom} onChange={modifierChamp('nom')} required />
          </div>
          <div className="champ">
            <label>Race</label>
            <select value={valeurs.race_id} onChange={modifierChamp('race_id')} required>
              <option value="">-- Choisir une race --</option>
              {races.map((r) => (
                <option key={r.id} value={r.id}>{r.nom}</option>
              ))}
            </select>
          </div>
          <div className="modal-ligne">
            <div className="champ"><label>Âge</label><input value={valeurs.age} onChange={modifierChamp('age')} placeholder="ex : 3 mois" /></div>
            <div className="champ"><label>Taille</label><input value={valeurs.taille} onChange={modifierChamp('taille')} placeholder="ex : 40 cm" /></div>
          </div>
          <div className="modal-ligne">
            <div className="champ"><label>Poids</label><input value={valeurs.poids} onChange={modifierChamp('poids')} placeholder="ex : 12 kg" /></div>
            <div className="champ"><label>Couleur</label><input value={valeurs.couleur} onChange={modifierChamp('couleur')} /></div>
          </div>
          <div className="modal-ligne">
            <div className="champ"><label>Prix (Ar)</label><input type="number" min="0" value={valeurs.prix} onChange={modifierChamp('prix')} required /></div>
            <div className="champ"><label>Stock</label><input type="number" min="0" value={valeurs.stock} onChange={modifierChamp('stock')} required /></div>
          </div>
          <div className="champ">
            <label>Description</label>
            <textarea rows="3" value={valeurs.description} onChange={modifierChamp('description')} />
          </div>
          <div className="champ">
            <label>Photo réelle du chien {chien ? '(laisser vide pour garder l\'actuelle)' : ''}</label>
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
