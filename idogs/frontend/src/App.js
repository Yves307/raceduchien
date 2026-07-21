import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { RouteAdmin, RouteClient } from './components/RouteProtegee';

import Accueil from './pages/Accueil';
import Dashboard from './pages/Dashboard';
import Commande from './pages/Commande';
import Information from './pages/Information';
import APropos from './pages/APropos';
import Connexion from './pages/Connexion';
import Inscription from './pages/Inscription';
import Admin from './pages/Admin';
import BonCommande from './pages/BonCommande';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <div className="app-shell">
            <Navbar />
            <main className="contenu">
              <Routes>
                <Route path="/" element={<Accueil />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/commande" element={<Commande />} />
                <Route path="/informations" element={<Information />} />
                <Route path="/a-propos" element={<APropos />} />
                <Route path="/connexion" element={<Connexion />} />
                <Route path="/inscription" element={<Inscription />} />
                <Route
                  path="/commande/:id/imprimer"
                  element={
                    <RouteClient>
                      <BonCommande />
                    </RouteClient>
                  }
                />
                <Route
                  path="/admin"
                  element={
                    <RouteAdmin>
                      <Admin />
                    </RouteAdmin>
                  }
                />
                <Route path="*" element={<Accueil />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
