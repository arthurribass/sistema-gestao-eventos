import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import AdminEventosPage from './pages/AdminEventosPage';
import AdminPresencasPage from './pages/AdminPresencasPage';
import EventosPage from './pages/EventosPage';
import LoginPage from './pages/LoginPage';
import MinhasInscricoesPage from './pages/MinhasInscricoesPage';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/eventos"
          element={
            <ProtectedRoute>
              <EventosPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/minhas-inscricoes"
          element={
            <ProtectedRoute>
              <MinhasInscricoesPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/eventos"
          element={
            <ProtectedRoute requireAdmin>
              <AdminEventosPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/presencas"
          element={
            <ProtectedRoute requireAdmin>
              <AdminPresencasPage />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/eventos" replace />} />
      </Routes>
    </BrowserRouter>
  );
}