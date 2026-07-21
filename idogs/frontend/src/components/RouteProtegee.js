import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function RouteAdmin({ children }) {
  const { utilisateur } = useAuth();
  if (!utilisateur) return <Navigate to="/connexion" replace />;
  if (utilisateur.role !== 'admin') return <Navigate to="/" replace />;
  return children;
}

export function RouteClient({ children }) {
  const { utilisateur } = useAuth();
  if (!utilisateur) return <Navigate to="/connexion" replace />;
  return children;
}
