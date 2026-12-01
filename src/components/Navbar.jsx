import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const { user, perfil, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  if (!user) return null;

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <strong>EventosApp</strong>
        <span className="badge">{isAdmin ? 'Admin' : 'Usuário'}</span>
      </div>

      <nav className="navbar-links">
        <Link to="/eventos">Eventos</Link>
        <Link to="/minhas-inscricoes">Minhas Inscrições</Link>
        {isAdmin && (
          <>
            <Link to="/admin/eventos">Gerenciar Eventos</Link>
            <Link to="/admin/presencas">Controle de Presença</Link>
          </>
        )}
      </nav>

      <div className="navbar-user">
        <span>Olá, {perfil?.nome || user.email}</span>
        <button onClick={handleLogout} className="btn-outline">
          Sair
        </button>
      </div>
    </header>
  );
}