import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import api from '../api/api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { utilisateur } = useAuth();
  const [panier, setPanier] = useState([]);

  const chargerPanier = useCallback(async () => {
    if (!utilisateur) {
      setPanier([]);
      return;
    }
    try {
      const { data } = await api.get('/panier');
      setPanier(data);
    } catch (err) {
      // silencieux : l'utilisateur verra un panier vide
    }
  }, [utilisateur]);

  useEffect(() => {
    chargerPanier();
  }, [chargerPanier]);

  const ajouterAuPanier = async (chien_id, quantite = 1) => {
    await api.post('/panier', { chien_id, quantite });
    await chargerPanier();
  };

  const modifierQuantite = async (panier_id, quantite) => {
    await api.put(`/panier/${panier_id}`, { quantite });
    await chargerPanier();
  };

  const retirerDuPanier = async (panier_id) => {
    await api.delete(`/panier/${panier_id}`);
    await chargerPanier();
  };

  const viderPanierLocal = () => setPanier([]);

  const nombreArticles = panier.reduce((total, ligne) => total + ligne.quantite, 0);
  const totalPanier = panier.reduce((total, ligne) => total + Number(ligne.prix) * ligne.quantite, 0);

  return (
    <CartContext.Provider
      value={{ panier, ajouterAuPanier, modifierQuantite, retirerDuPanier, chargerPanier, viderPanierLocal, nombreArticles, totalPanier }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
