import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import FeedbackStatus from '../components/FeedbackStatus';

export default function LoginPage() {
  const { user, login, cadastrar } = useAuth();
  const navigate = useNavigate();

  const [modoCadastro, setModoCadastro] = useState(false);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');
  const [enviando, setEnviando] = useState(false);

  if (user) {
    return <Navigate to="/eventos" replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErro('');
    setSucesso('');
    setEnviando(true);

    try {
      if (modoCadastro) {
        await cadastrar(nome, email, senha);
        setSucesso('Conta criada com sucesso! Redirecionando...');
      } else {
        await login(email, senha);
      }
      navigate('/eventos');
    } catch (err) {
      setErro(err.message || 'Erro ao autenticar.');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className="auth-container">
      <div className="auth-card">
        <h1>{modoCadastro ? 'Criar Conta' : 'Entrar no Sistema'}</h1>
        <p className="subtitle">Gerenciamento de Eventos e Inscrições</p>

        <FeedbackStatus tipo="erro" mensagem={erro} />
        <FeedbackStatus tipo="sucesso" mensagem={sucesso} />

        <form onSubmit={handleSubmit} className="form">
          {modoCadastro && (
            <label>
              Nome completo
              <input
                type="text"
                required
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Seu nome"
              />
            </label>
          )}

          <label>
            E-mail
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@email.com"
            />
          </label>

          <label>
            Senha
            <input
              type="password"
              required
              minLength={6}
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="Mínimo 6 caracteres"
            />
          </label>

          <button type="submit" disabled={enviando} className="btn-primary">
            {enviando
              ? 'Processando...'
              : modoCadastro
              ? 'Cadastrar'
              : 'Entrar'}
          </button>
        </form>

        <button
          type="button"
          className="btn-link"
          onClick={() => {
            setModoCadastro(!modoCadastro);
            setErro('');
            setSucesso('');
          }}
        >
          {modoCadastro
            ? 'Já tem conta? Faça login'
            : 'Não tem conta? Cadastre-se'}
        </button>
      </div>
    </main>
  );
}