import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/api';
import '../styles/admin.css';

const STATUTS = ['en_attente', 'confirmee', 'expediee', 'livree', 'annulee'];

export default function Admin() {
  const [commandes, setCommandes] = useState([]);
  const [chargement, setChargement] = useState(true);

  const charger = useCallback(async () => {
    setChargement(true);
    const { data } = await api.get('/commandes');
    setCommandes(data);
    setChargement(false);
  }, []);

  useEffect(() => { charger(); }, [charger]);

  const changerStatut = async (id, statut) => {
    await api.put(`/commandes/${id}/statut`, { statut });
    charger();
  };

  const totalVentes = commandes.reduce((s, c) => s + Number(c.total), 0);

  return (
    <div className="admin-page">
      <div className="conteneur">
        <div className="titre-section" style={{ marginBottom: 30 }}>
          <span className="etiquette-collier">🛡 Espace admin</span>
          <h2>Tableau de bord administrateur</h2>
          <p>Gérez les commandes des clients, et accédez à la gestion des chiens et des races.</p>
        </div>

        <div className="admin-stats">
          <div className="carte admin-stat"><span>{commandes.length}</span><p>Commandes reçues</p></div>
          <div className="carte admin-stat"><span>{totalVentes.toLocaleString('fr-FR')} Ar</span><p>Chiffre d'affaires</p></div>
          <div className="carte admin-stat-liens">
            <Link to="/dashboard" className="bouton bouton-secondaire">Gérer les chiens</Link>
            <Link to="/informations" className="bouton bouton-secondaire">Gérer les races</Link>
          </div>
        </div>

        <h3 style={{ marginTop: 40 }}>Commandes des clients</h3>
        {chargement ? (
          <p className="chargement">Chargement des commandes...</p>
        ) : (
          <div className="carte admin-table-zone">
            <table className="admin-table">
              <thead>
                <tr><th>N°</th><th>Client</th><th>Contact</th><th>Total</th><th>Statut</th><th>Date</th></tr>
              </thead>
              <tbody>
                {commandes.map((c) => (
                  <tr key={c.id}>
                    <td><Link to={`/commande/${c.id}/imprimer`}>#{String(c.id).padStart(6, '0')}</Link></td>
                    <td>{c.nom_client}</td>
                    <td>{c.telephone_client}<br /><span className="admin-email">{c.email_client}</span></td>
                    <td>{Number(c.total).toLocaleString('fr-FR')} Ar</td>
                    <td>
                      <select value={c.statut} onChange={(e) => changerStatut(c.id, e.target.value)}>
                        {STATUTS.map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
                      </select>
                    </td>
                    <td>{new Date(c.created_at).toLocaleDateString('fr-FR')}</td>
                  </tr>
                ))}
                {commandes.length === 0 && (
                  <tr><td colSpan="6" style={{ textAlign: 'center', color: 'var(--texte-doux)' }}>Aucune commande pour le moment.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
