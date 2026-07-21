import { useEffect, useState, useCallback, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api, { urlImage } from '../api/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import '../styles/commande.css';

export default function Commande() {
  const { utilisateur } = useAuth();
  const { panier, ajouterAuPanier, modifierQuantite, retirerDuPanier, totalPanier, chargerPanier } = useCart();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [chiens, setChiens] = useState([]);
  const [races, setRaces] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [raceFiltre, setRaceFiltre] = useState('');
  const [formulaireOuvert, setFormulaireOuvert] = useState(false);
  const [infosClient, setInfosClient] = useState({ nom_client: '', email_client: '', telephone_client: '', adresse_livraison: '' });
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState('');

  const recherche = (searchParams.get('recherche') || '').toLowerCase();

  const charger = useCallback(async () => {
    setChargement(true);
    const [resChiens, resRaces] = await Promise.all([
      api.get('/chiens', { params: raceFiltre ? { race_id: raceFiltre } : {} }),
      api.get('/races'),
    ]);
    setChiens(resChiens.data);
    setRaces(resRaces.data);
    setChargement(false);
  }, [raceFiltre]);

  useEffect(() => { charger(); }, [charger]);

  useEffect(() => {
    if (utilisateur) {
      setInfosClient((v) => ({ ...v, nom_client: utilisateur.nom, email_client: utilisateur.email }));
    }
  }, [utilisateur]);

  const chiensAffiches = useMemo(
    () => chiens.filter((c) => c.nom.toLowerCase().includes(recherche) || (c.race_nom || '').toLowerCase().includes(recherche)),
    [chiens, recherche]
  );

  const gererAjout = async (chienId) => {
    if (!utilisateur) {
      navigate('/connexion');
      return;
    }
    await ajouterAuPanier(chienId, 1);
  };

  const ouvrirCommande = () => {
    if (!utilisateur) {
      navigate('/connexion');
      return;
    }
    if (panier.length === 0) return;
    setFormulaireOuvert(true);
  };

  const validerCommande = async (e) => {
    e.preventDefault();
    setErreur('');
    setEnCours(true);
    try {
      const { data } = await api.post('/commandes', infosClient);
      await chargerPanier();
      navigate(`/commande/${data.commande.id}/imprimer`);
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur lors de la validation de la commande.');
    } finally {
      setEnCours(false);
    }
  };

  return (
    <div className="commande-page">
      <div className="conteneur commande-layout">
        <div className="commande-catalogue">
          <div className="titre-section" style={{ marginBottom: 24 }}>
            <span className="etiquette-collier">🐾 Commande</span>
            <h2>Adoptez votre compagnon</h2>
            <p>Triez par race et ajoutez vos coups de cœur au panier.</p>
          </div>

          <div className="commande-filtres">
            <select value={raceFiltre} onChange={(e) => setRaceFiltre(e.target.value)}>
              <option value="">Toutes les races</option>
              {races.map((r) => <option key={r.id} value={r.id}>{r.nom}</option>)}
            </select>
            {recherche && (
              <span className="commande-filtre-recherche">
                Résultats pour « {recherche} »
                <button onClick={() => setSearchParams({})}>✕</button>
              </span>
            )}
          </div>

          {chargement ? (
            <p className="chargement">Chargement du catalogue...</p>
          ) : (
            <div className="commande-grille">
              {chiensAffiches.map((chien) => (
                <article key={chien.id} className="carte commande-carte">
                  <div className="commande-image-zone">
                    {chien.image_url ? <img src={urlImage(chien.image_url)} alt={chien.nom} /> : <div className="dashboard-image-vide">Photo non importée</div>}
                    {chien.stock <= 0 && <span className="commande-rupture">Indisponible</span>}
                  </div>
                  <div className="commande-infos">
                    <span className="information-origine">{chien.race_nom}</span>
                    <h3>{chien.nom}</h3>
                    <p className="commande-prix">{Number(chien.prix).toLocaleString('fr-FR')} Ar</p>
                    <button
                      className="bouton bouton-principal"
                      disabled={chien.stock <= 0}
                      onClick={() => gererAjout(chien.id)}
                    >
                      Ajouter au panier
                    </button>
                  </div>
                </article>
              ))}
              {chiensAffiches.length === 0 && <p className="chargement">Aucun chien ne correspond à votre recherche.</p>}
            </div>
          )}
        </div>

        <aside className="commande-panier carte">
          <h3>Votre panier</h3>
          {panier.length === 0 ? (
            <p className="commande-panier-vide">Votre panier est vide pour le moment.</p>
          ) : (
            <>
              <ul className="commande-panier-liste">
                {panier.map((ligne) => (
                  <li key={ligne.panier_id}>
                    <div>
                      <strong>{ligne.nom}</strong>
                      <span>{Number(ligne.prix).toLocaleString('fr-FR')} Ar</span>
                    </div>
                    <div className="commande-panier-qte">
                      <button onClick={() => modifierQuantite(ligne.panier_id, ligne.quantite - 1)}>-</button>
                      <span>{ligne.quantite}</span>
                      <button onClick={() => modifierQuantite(ligne.panier_id, ligne.quantite + 1)}>+</button>
                      <button className="commande-retirer" onClick={() => retirerDuPanier(ligne.panier_id)}>Retirer</button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="commande-panier-total">
                <span>Total</span>
                <strong>{totalPanier.toLocaleString('fr-FR')} Ar</strong>
              </div>
            </>
          )}
          <button className="bouton bouton-or commande-bouton-valider" disabled={panier.length === 0} onClick={ouvrirCommande}>
            Passer la commande
          </button>
          {!utilisateur && <p className="commande-note">Un compte est nécessaire pour finaliser la commande.</p>}
        </aside>
      </div>

      {formulaireOuvert && (
        <div className="modal-fond" onClick={() => setFormulaireOuvert(false)}>
          <div className="modal-carte" onClick={(e) => e.stopPropagation()}>
            <h3>Vos informations de livraison</h3>
            <form onSubmit={validerCommande}>
              <div className="champ">
                <label>Nom complet</label>
                <input value={infosClient.nom_client} onChange={(e) => setInfosClient({ ...infosClient, nom_client: e.target.value })} required />
              </div>
              <div className="champ">
                <label>Email</label>
                <input type="email" value={infosClient.email_client} onChange={(e) => setInfosClient({ ...infosClient, email_client: e.target.value })} required />
              </div>
              <div className="champ">
                <label>Téléphone</label>
                <input value={infosClient.telephone_client} onChange={(e) => setInfosClient({ ...infosClient, telephone_client: e.target.value })} required />
              </div>
              <div className="champ">
                <label>Adresse de livraison</label>
                <textarea rows="3" value={infosClient.adresse_livraison} onChange={(e) => setInfosClient({ ...infosClient, adresse_livraison: e.target.value })} required />
              </div>
              {erreur && <p className="message-erreur">{erreur}</p>}
              <div className="modal-actions">
                <button type="button" className="bouton bouton-secondaire" onClick={() => setFormulaireOuvert(false)}>Annuler</button>
                <button type="submit" className="bouton bouton-principal" disabled={enCours}>
                  {enCours ? 'Validation...' : 'Confirmer la commande'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
