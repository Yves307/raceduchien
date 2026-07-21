import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/auth.css';

export default function Inscription() {
  const { inscription, erreur } = useAuth();
  const navigate = useNavigate();
  const [valeurs, setValeurs] = useState({ nom: '', email: '', mot_de_passe: '', telephone: '', adresse: '' });
  const [enCours, setEnCours] = useState(false);

  const modifierChamp = (champ) => (e) => setValeurs({ ...valeurs, [champ]: e.target.value });

  const soumettre = async (e) => {
    e.preventDefault();
    setEnCours(true);
    const ok = await inscription(valeurs);
    setEnCours(false);
    if (ok) navigate('/dashboard');
  };

  return (
    <div className="auth-page">
      <div className="carte auth-carte">
        <span className="etiquette-collier">🐾 Rejoignez-nous</span>
        <h2>Créer un compte IDogs</h2>
        <form onSubmit={soumettre}>
          <div className="champ">
            <label>Nom complet</label>
            <input value={valeurs.nom} onChange={modifierChamp('nom')} required />
          </div>
          <div className="champ">
            <label>Email</label>
            <input type="email" value={valeurs.email} onChange={modifierChamp('email')} required />
          </div>
          <div className="champ">
            <label>Mot de passe</label>
            <input type="password" value={valeurs.mot_de_passe} onChange={modifierChamp('mot_de_passe')} required minLength={6} />
          </div>
          <div className="champ">
            <label>Téléphone</label>
            <input value={valeurs.telephone} onChange={modifierChamp('telephone')} />
          </div>
          <div className="champ">
            <label>Adresse</label>
            <input value={valeurs.adresse} onChange={modifierChamp('adresse')} />
          </div>
          {erreur && <p className="message-erreur">{erreur}</p>}
          <button type="submit" className="bouton bouton-principal" style={{ width: '100%', justifyContent: 'center' }} disabled={enCours}>
            {enCours ? 'Création...' : 'Créer mon compte'}
          </button>
        </form>
        <p className="auth-lien">Déjà un compte ? <Link to="/connexion">Se connecter</Link></p>
      </div>
    </div>
  );
}
