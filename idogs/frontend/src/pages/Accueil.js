import { Link } from 'react-router-dom';
import '../styles/accueil.css';

export default function Accueil() {
  return (
    <div className="accueil-page">
      <section className="accueil-hero">
        <div className="conteneur accueil-hero-contenu">
          <span className="etiquette-collier">🐾 IDogs — Race &amp; caractère</span>
          <h1>Trouvez le compagnon marron et blanc de vos rêves</h1>
          <p>IDogs présente de vrais chiens de race, avec de vraies photos et des fiches complètes,
            pour une adoption en toute confiance.</p>
          <div className="accueil-hero-boutons">
            <Link to="/commande" className="bouton bouton-or">Découvrir les chiens</Link>
            <Link to="/informations" className="bouton bouton-secondaire">Voir les races</Link>
          </div>
        </div>
      </section>

      <section className="conteneur accueil-avantages">
        <div className="carte accueil-avantage">
          <h3>Photos authentiques</h3>
          <p>Chaque profil est vérifié et photographié par notre équipe, sans image importée d'un autre site.</p>
        </div>
        <div className="carte accueil-avantage">
          <h3>Suivi complet</h3>
          <p>Un dashboard professionnel détaille l'âge, la taille, le poids et le caractère de chaque chien.</p>
        </div>
        <div className="carte accueil-avantage">
          <h3>Commande simplifiée</h3>
          <p>Panier, compte client et bon de commande imprimable pour une adoption sereine.</p>
        </div>
      </section>
    </div>
  );
}
