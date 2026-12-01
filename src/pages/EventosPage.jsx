import { useState } from 'react';
import EventoCard from '../components/EventoCard';
import FeedbackStatus from '../components/FeedbackStatus';
import { useCategorias, useEventos } from '../hooks/useEventos';
import { useInscreverEvento, useMinhasInscricoes } from '../hooks/useInscricoes';

export default function EventosPage() {
  const { data: eventos = [], isLoading, isError, error } = useEventos();
  const { data: categorias = [] } = useCategorias();
  const { data: inscricoes = [] } = useMinhasInscricoes();
  const inscreverMutation = useInscreverEvento();

  const [filtroCategoria, setFiltroCategoria] = useState('');
  const [feedback, setFeedback] = useState({ tipo: '', mensagem: '' });

  const idsInscritos = new Set(
    inscricoes
      .filter((i) => i.status === 'confirmada')
      .map((i) => i.id_evento)
  );

  const eventosFiltrados = filtroCategoria
    ? eventos.filter(
        (ev) => String(ev.id_categoria_evento) === String(filtroCategoria)
      )
    : eventos;

  async function handleInscrever(id_evento) {
    setFeedback({ tipo: '', mensagem: '' });
    try {
      await inscreverMutation.mutateAsync(id_evento);
      setFeedback({
        tipo: 'sucesso',
        mensagem: 'Inscrição realizada com sucesso!',
      });
    } catch (err) {
      setFeedback({
        tipo: 'erro',
        mensagem: err.message || 'Não foi possível concluir a inscrição.',
      });
    }
  }

  return (
    <main className="container">
      <div className="page-header">
        <h1>Eventos Disponíveis</h1>
        <select
          value={filtroCategoria}
          onChange={(e) => setFiltroCategoria(e.target.value)}
          className="select-filter"
        >
          <option value="">Todas as categorias</option>
          {categorias.map((cat) => (
            <option key={cat.id_categoria_evento} value={cat.id_categoria_evento}>
              {cat.nome}
            </option>
          ))}
        </select>
      </div>

      <FeedbackStatus tipo={feedback.tipo} mensagem={feedback.mensagem} />

      {isLoading && (
        <FeedbackStatus tipo="loading" mensagem="Carregando eventos..." />
      )}
      {isError && (
        <FeedbackStatus
          tipo="erro"
          mensagem={`Erro ao carregar eventos: ${error.message}`}
        />
      )}

      {!isLoading && !isError && eventosFiltrados.length === 0 && (
        <p>Nenhum evento encontrado para o filtro selecionado.</p>
      )}

      <div className="grid">
        {eventosFiltrados.map((evento) => (
          <EventoCard
            key={evento.id_evento}
            evento={evento}
            jaInscrito={idsInscritos.has(evento.id_evento)}
            onInscrever={handleInscrever}
            isInscrevendo={inscreverMutation.isPending}
          />
        ))}
      </div>
    </main>
  );
}