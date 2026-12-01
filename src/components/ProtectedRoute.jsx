import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import FeedbackStatus from './FeedbackStatus';

export default function ProtectedRoute({ children, requireAdmin = false }) {
  const { user, isAdmin, loading } = useAuth();

  if (loading) {
    return <FeedbackStatus tipo="loading" mensagem="Verificando sessão..." />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && !isAdmin) {
    return <Navigate to="/eventos" replace />;
  }

  return children;
}