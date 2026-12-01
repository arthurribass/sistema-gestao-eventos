import { useState } from 'react';
import FeedbackStatus from '../components/FeedbackStatus';
import {
  useCancelarInscricao,
  useMinhasInscricoes,
} from '../hooks/useInscricoes';

export default function MinhasInscricoesPage() {
  const { data: inscricoes = [], isLoading, isError, error } = useMinhasInscricoes();
  const cancelarMutation = useCancelarInscricao();
  const [feedback, setFeedback] = useState({ tipo: '', mensagem: '' });

  async function handleCancelar(id_inscricao) {
    setFeedback({ tipo: '', mensagem: '' });
    try {
      await cancelarMutation.mutateAsync(id_inscricao);
      setFeedback({
        tipo: 'sucesso',
        mensagem: 'Inscrição cancelada com sucesso.',
      });
    } catch (err) {
      setFeedback({ tipo: 'erro', mensagem: err.message });
    }
  }

  return (
    <main className="container">
      <h1>Minhas Inscrições</h1>

      <FeedbackStatus tipo={feedback.tipo} mensagem={feedback.mensagem} />
      {isLoading && (
        <FeedbackStatus tipo="loading" mensagem="Carregando inscrições..." />
      )}
      {isError && <FeedbackStatus tipo="erro" mensagem={error.message} />}

      {!isLoading && inscricoes.length === 0 && (
        <p>Você ainda não possui inscrições.</p>
      )}

      <div className="table-wrapper">
        {inscricoes.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>Evento</th>
                <th>Data</th>
                <th>Local</th>
                <th>Status Inscrição</th>
                <th>Presença</th>
                <th>Ação</th>
              </tr>
            </thead>
            <tbody>
              {inscricoes.map((item) => {
                const presenca = Array.isArray(item.presencas)
                  ? item.presencas[0]
                  : item.presencas;

                return (
                  <tr key={item.id_inscricao}>
                    <td>{item.eventos?.nome}</td>
                    <td>
                      {item.eventos?.data_evento
                        ? new Date(item.eventos.data_evento).toLocaleString('pt-BR')
                        : '-'}
                    </td>
                    <td>{item.eventos?.local}</td>
                    <td>{item.status}</td>
                    <td>
                      {presenca
                        ? presenca.presente
                          ? 'Presente'
                          : 'Ausente'
                        : 'Aguardando'}
                    </td>
                    <td>
                      {item.status === 'confirmada' && (
                        <button
                          onClick={() => handleCancelar(item.id_inscricao)}
                          className="btn-danger"
                          disabled={cancelarMutation.isPending}
                        >
                          Cancelar
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </main>
  );
}