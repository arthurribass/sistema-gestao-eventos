export default function EventoCard({
  evento,
  jaInscrito,
  onInscrever,
  isInscrevendo,
}) {
  const dataFormatada = new Date(evento.data_evento).toLocaleString('pt-BR');

  return (
    <article className="card">
      <div className="card-header">
        <span className="tag">{evento.categorias_eventos?.nome || 'Geral'}</span>
        <span className={`status status-${evento.status}`}>{evento.status}</span>
      </div>

      <h3>{evento.nome}</h3>
      <p className="card-desc">{evento.descricao}</p>

      <ul className="card-meta">
        <li><strong>Data:</strong> {dataFormatada}</li>
        <li><strong>Local:</strong> {evento.local}</li>
        <li><strong>Capacidade:</strong> {evento.capacidade} vagas</li>
      </ul>

      <div className="card-actions">
        {jaInscrito ? (
          <button disabled className="btn-disabled">
            Inscrito
          </button>
        ) : (
          <button
            onClick={() => onInscrever(evento.id_evento)}
            disabled={isInscrevendo || evento.status !== 'aberto'}
            className="btn-primary"
          >
            {isInscrevendo ? 'Inscrevendo...' : 'Inscrever-se'}
          </button>
        )}
      </div>
    </article>
  );
}