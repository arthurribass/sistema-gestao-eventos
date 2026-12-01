export default function FeedbackStatus({ tipo, mensagem }) {
  if (!mensagem) return null;

  const estilos = {
    loading: 'feedback feedback-loading',
    erro: 'feedback feedback-erro',
    sucesso: 'feedback feedback-sucesso',
  };

  return <div className={estilos[tipo] || 'feedback'}>{mensagem}</div>;
}