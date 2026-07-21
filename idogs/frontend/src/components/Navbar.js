import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import '../styles/navbar.css';

export default function Navbar() {
  const { utilisateur, deconnexion } = useAuth();
  const { nombreArticles } = useCart();
  const [recherche, setRecherche] = useState('');
  const navigate = useNavigate();

  const soumettreRecherche = (e) => {
    e.preventDefault();
    navigate(`/commande?recherche=${encodeURIComponent(recherche)}`);
  };

  return (
    <header className="navbar">
      <div className="navbar-haut">
        <Link to="/" className="navbar-logo">
          I<span>Dogs</span>
        </Link>

        <form className="navbar-recherche" onSubmit={soumettreRecherche}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Rechercher une race, un chien..."
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />
        </form>

        <div className="navbar-icones">
          <Link to="/commande" className="navbar-icone-bouton" aria-label="Panier">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {nombreArticles > 0 && <span className="navbar-panier-badge">{nombreArticles}</span>}
          </Link>

          {utilisateur ? (
            <button
              className="navbar-icone-bouton"
              aria-label="Se déconnecter"
              onClick={() => {
                deconnexion();
                navigate('/');
              }}
              title={`Connecté : ${utilisateur.nom}`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </button>
          ) : (
            <Link to="/connexion" className="navbar-icone-bouton" aria-label="Se connecter">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </Link>
          )}
        </div>
      </div>

      <nav className="navbar-bas">
        <div className="navbar-liens">
          <NavLink to="/dashboard" className={({ isActive }) => `navbar-lien${isActive ? ' actif' : ''}`}>
            Dashboard
          </NavLink>
          <NavLink to="/commande" className={({ isActive }) => `navbar-lien${isActive ? ' actif' : ''}`}>
            Commande
          </NavLink>
          <NavLink to="/informations" className={({ isActive }) => `navbar-lien${isActive ? ' actif' : ''}`}>
            Informations
          </NavLink>
          <NavLink to="/a-propos" className={({ isActive }) => `navbar-lien${isActive ? ' actif' : ''}`}>
            À propos
          </NavLink>
          {utilisateur?.role === 'admin' && (
            <NavLink to="/admin" className={({ isActive }) => `navbar-lien navbar-lien-admin${isActive ? ' actif' : ''}`}>
              🛡 Espace admin
            </NavLink>
          )}
        </div>
      </nav>
    </header>
  );
}
