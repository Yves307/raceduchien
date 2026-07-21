import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/api';
import '../styles/bon-commande.css';

export default function BonCommande() {
  const { id } = useParams();
  const [commande, setCommande] = useState(null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    api.get(`/commandes/${id}`)
      .then(({ data }) => setCommande(data))
      .catch((err) => setErreur(err.response?.data?.message || 'Commande introuvable.'));
  }, [id]);

  if (erreur) return <div className="conteneur bon-commande"><p className="message-erreur">{erreur}</p></div>;
  if (!commande) return <p className="chargement">Chargement du bon de commande...</p>;

  return (
    <div className="bon-commande-page">
      <div className="conteneur bon-commande">
        <div className="bon-commande-actions no-print">
          <Link to="/commande" className="bouton bouton-secondaire">← Retour à la boutique</Link>
          <button className="bouton bouton-principal" onClick={() => window.print()}>🖨 Imprimer le bon de commande</button>
        </div>

        <div className="carte bon-commande-feuille">
          <header className="bon-commande-entete">
            <div className="footer-logo" style={{ color: 'var(--brun-fonce)' }}>I<span style={{ color: 'var(--or-fonce)' }}>Dogs</span></div>
            <div>
              <h2>Bon de commande</h2>
              <p>N° {String(commande.id).padStart(6, '0')} — {new Date(commande.created_at).toLocaleDateString('fr-FR')}</p>
            </div>
          </header>

          <div className="bon-commande-client">
            <div>
              <h4>Client</h4>
              <p>{commande.nom_client}</p>
              <p>{commande.email_client}</p>
              <p>{commande.telephone_client}</p>
            </div>
            <div>
              <h4>Livraison</h4>
              <p>{commande.adresse_livraison}</p>
            </div>
            <div>
              <h4>Statut</h4>
              <p className="bon-commande-statut">{commande.statut.replace('_', ' ')}</p>
            </div>
          </div>

          <table className="bon-commande-table">
            <thead>
              <tr><th>Chien</th><th>Quantité</th><th>Prix unitaire</th><th>Sous-total</th></tr>
            </thead>
            <tbody>
              {commande.details.map((ligne) => (
                <tr key={ligne.id}>
                  <td>{ligne.nom_chien}</td>
                  <td>{ligne.quantite}</td>
                  <td>{Number(ligne.prix_unitaire).toLocaleString('fr-FR')} Ar</td>
                  <td>{(ligne.quantite * Number(ligne.prix_unitaire)).toLocaleString('fr-FR')} Ar</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="bon-commande-total">
            <span>Total à payer</span>
            <strong>{Number(commande.total).toLocaleString('fr-FR')} Ar</strong>
          </div>

          <p className="bon-commande-merci">Merci de votre confiance — IDogs, Antananarivo, Madagascar.</p>
        </div>
      </div>
    </div>
  );
}
