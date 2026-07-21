import '../styles/a-propos.css';

export default function APropos() {
  return (
    <div className="apropos-page">
      <div className="conteneur">
        <div className="titre-section">
          <span className="etiquette-collier">🐾 À propos</span>
          <h2>L'histoire d'IDogs</h2>
          <p>Tout ce qu'il faut savoir sur notre plateforme dédiée aux chiens de race.</p>
        </div>

        <div className="apropos-grille">
          <div className="carte apropos-bloc">
            <h3>Notre mission</h3>
            <p>IDogs met en relation les familles et de vrais chiens de race, avec des fiches complètes,
              des photos authentiques et un accompagnement du premier contact jusqu'à l'adoption. Chaque chien
              présenté sur la plateforme est réellement disponible et suivi par notre équipe.</p>
          </div>
          <div className="carte apropos-bloc">
            <h3>Comment ça marche</h3>
            <p>Consultez le <strong>Dashboard</strong> pour découvrir nos chiens disponibles avec leurs vraies
              photos et caractéristiques, explorez la page <strong>Informations</strong> pour en apprendre plus
              sur chaque race, puis rendez-vous sur la page <strong>Commande</strong> pour ajouter vos favoris au
              panier et finaliser votre adoption après création d'un compte.</p>
          </div>
          <div className="carte apropos-bloc">
            <h3>Notre technologie</h3>
            <p>La plateforme est développée avec React pour l'interface, un backend Node.js/Express et une
              base de données PostgreSQL propre à IDogs. Toutes les photos importées par notre équipe sont
              hébergées sur nos propres serveurs, sans dépendance à un site externe.</p>
          </div>
          <div className="carte apropos-bloc">
            <h3>Notre engagement</h3>
            <p>Chaque commande génère un bon de commande officiel et imprimable, garantissant la traçabilité de
              chaque adoption. Notre espace admin permet à notre équipe de tenir à jour, en temps réel, les
              informations sur les chiens et les races présentées.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
