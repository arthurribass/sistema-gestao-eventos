import { useState } from 'react';
import FeedbackStatus from '../components/FeedbackStatus';
import { useTodasInscricoes } from '../hooks/useInscricoes';
import { useRegistrarPresenca } from '../hooks/usePresencas';

export default function AdminPresencasPage() {
  const { data: inscricoes = [], isLoading, isError, error } = useTodasInscricoes();
  const registrarMutation = useRegistrarPresenca();

  const [observacoes, setObservacoes] = useState({});
  const [feedback, setFeedback] = useState({ tipo: '', mensagem: '' });

  async function handleMarcar(id_inscricao, presente) {
    setFeedback({ tipo: '', mensagem: '' });
    try {
      await registrarMutation.mutateAsync({
        id_inscricao,
        presente,
        observacao: observacoes[id_inscricao] || '',
      });
      setFeedback({
        tipo: 'sucesso',
        mensagem: 'Presença registrada com sucesso!',
      });
    } catch (err) {
      setFeedback({ tipo: 'erro', mensagem: err.message });
    }
  }

  return (
    <main className="container">
      <h1>Controle de Presenças (Admin)</h1>

      <FeedbackStatus tipo={feedback.tipo} mensagem={feedback.mensagem} />
      {isLoading && (
        <FeedbackStatus tipo="loading" mensagem="Carregando inscrições..." />
      )}
      {isError && <FeedbackStatus tipo="erro" mensagem={error.message} />}

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Participante</th>
              <th>Evento</th>
              <th>Status Inscrição</th>
              <th>Situação Presença</th>
              <th>Observação</th>
              <th>Registrar</th>
            </tr>
          </thead>
          <tbody>
            {inscricoes.map((item) => {
              const presenca = Array.isArray(item.presencas)
                ? item.presencas[0]
                : item.presencas;

              return (
                <tr key={item.id_inscricao}>
                  <td>{item.nome_participante}</td>
                  <td>{item.eventos?.nome}</td>
                  <td>{item.status}</td>
                  <td>
                    {presenca
                      ? presenca.presente
                        ? 'Presente'
                        : 'Ausente'
                      : 'Não registrada'}
                  </td>
                  <td>
                    <input
                      type="text"
                      placeholder="Observação opcional"
                      defaultValue={presenca?.observacao || ''}
                      onChange={(e) =>
                        setObservacoes({
                          ...observacoes,
                          [item.id_inscricao]: e.target.value,
                        })
                      }
                    />
                  </td>
                  <td className="actions-cell">
                    <button
                      onClick={() => handleMarcar(item.id_inscricao, true)}
                      className="btn-primary"
                      disabled={item.status !== 'confirmada'}
                    >
                      Presente
                    </button>
                    <button
                      onClick={() => handleMarcar(item.id_inscricao, false)}
                      className="btn-danger"
                      disabled={item.status !== 'confirmada'}
                    >
                      Falta
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </main>
  );
}