import { createContext, useContext, useState } from 'react';
import api from '../api/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [utilisateur, setUtilisateur] = useState(() => {
    const stocke = localStorage.getItem('idogs_utilisateur');
    return stocke ? JSON.parse(stocke) : null;
  });
  const [erreur, setErreur] = useState('');

  const connexion = async (email, mot_de_passe) => {
    setErreur('');
    try {
      const { data } = await api.post('/auth/connexion', { email, mot_de_passe });
      localStorage.setItem('idogs_token', data.token);
      localStorage.setItem('idogs_utilisateur', JSON.stringify(data.utilisateur));
      setUtilisateur(data.utilisateur);
      return true;
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur de connexion.');
      return false;
    }
  };

  const inscription = async (infos) => {
    setErreur('');
    try {
      const { data } = await api.post('/auth/inscription', infos);
      localStorage.setItem('idogs_token', data.token);
      localStorage.setItem('idogs_utilisateur', JSON.stringify(data.utilisateur));
      setUtilisateur(data.utilisateur);
      return true;
    } catch (err) {
      setErreur(err.response?.data?.message || "Erreur lors de l'inscription.");
      return false;
    }
  };

  const deconnexion = () => {
    localStorage.removeItem('idogs_token');
    localStorage.removeItem('idogs_utilisateur');
    setUtilisateur(null);
  };

  return (
    <AuthContext.Provider value={{ utilisateur, connexion, inscription, deconnexion, erreur, setErreur }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
