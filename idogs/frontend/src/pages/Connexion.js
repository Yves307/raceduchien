import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/auth.css';

export default function Connexion() {
  const { connexion, erreur } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [enCours, setEnCours] = useState(false);

  const soumettre = async (e) => {
    e.preventDefault();
    setEnCours(true);
    const ok = await connexion(email, motDePasse);
    setEnCours(false);
    if (ok) navigate('/dashboard');
  };

  return (
    <div className="auth-page">
      <div className="carte auth-carte">
        <span className="etiquette-collier">🐾 Bienvenue</span>
        <h2>Connexion à IDogs</h2>
        <form onSubmit={soumettre}>
          <div className="champ">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="champ">
            <label>Mot de passe</label>
            <input type="password" value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} required />
          </div>
          {erreur && <p className="message-erreur">{erreur}</p>}
          <button type="submit" className="bouton bouton-principal" style={{ width: '100%', justifyContent: 'center' }} disabled={enCours}>
            {enCours ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>
        <p className="auth-lien">Pas encore de compte ? <Link to="/inscription">Créer un compte</Link></p>
      </div>
    </div>
  );
}
