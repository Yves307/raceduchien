import { Link } from 'react-router-dom';
import '../styles/footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-haut">
        <div>
          <div className="footer-logo">I<span>Dogs</span></div>
          <p>IDogs accompagne les familles malgaches dans l'adoption de chiens de race, avec des fiches
            complètes et un suivi sérieux du chiot jusqu'à son nouveau foyer.</p>
        </div>
        <div>
          <h4>Navigation</h4>
          <ul>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/commande">Commande</Link></li>
            <li><Link to="/informations">Informations</Link></li>
            <li><Link to="/a-propos">À propos</Link></li>
          </ul>
        </div>
        <div>
          <h4>Compte</h4>
          <ul>
            <li><Link to="/connexion">Connexion</Link></li>
            <li><Link to="/inscription">Créer un compte</Link></li>
            <li><Link to="/admin">Espace admin</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>Antananarivo, Madagascar</li>
            <li>contact@idogs.mg</li>
            <li>+261 34 00 000 00</li>
          </ul>
        </div>
      </div>
      <div className="footer-bas">© {new Date().getFullYear()} IDogs — Tous droits réservés.</div>
    </footer>
  );
}
