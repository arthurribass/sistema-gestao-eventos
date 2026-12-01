import { useState } from 'react';
import FeedbackStatus from '../components/FeedbackStatus';
import {
  useCategorias,
  useEventos,
  useExcluirEvento,
  useSalvarEvento,
} from '../hooks/useEventos';

const formInicial = {
  id_evento: null,
  id_categoria_evento: '',
  nome: '',
  descricao: '',
  data_evento: '',
  local: '',
  capacidade: 30,
  status: 'aberto',
};

export default function AdminEventosPage() {
  const { data: eventos = [], isLoading } = useEventos();
  const { data: categorias = [] } = useCategorias();
  const salvarMutation = useSalvarEvento();
  const excluirMutation = useExcluirEvento();

  const [form, setForm] = useState(formInicial);
  const [feedback, setFeedback] = useState({ tipo: '', mensagem: '' });

  function preencherEdicao(ev) {
    const dataLocal = new Date(ev.data_evento).toISOString().slice(0, 16);
    setForm({
      id_evento: ev.id_evento,
      id_categoria_evento: ev.id_categoria_evento,
      nome: ev.nome,
      descricao: ev.descricao || '',
      data_evento: dataLocal,
      local: ev.local,
      capacidade: ev.capacidade,
      status: ev.status,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFeedback({ tipo: '', mensagem: '' });

    try {
      const payload = {
        ...form,
        id_categoria_evento: Number(form.id_categoria_evento),
        capacidade: Number(form.capacidade),
        data_evento: new Date(form.data_evento).toISOString(),
      };
      if (!payload.id_evento) delete payload.id_evento;

      await salvarMutation.mutateAsync(payload);
      setForm(formInicial);
      setFeedback({
        tipo: 'sucesso',
        mensagem: form.id_evento
          ? 'Evento atualizado com sucesso!'
          : 'Evento criado com sucesso!',
      });
    } catch (err) {
      setFeedback({ tipo: 'erro', mensagem: err.message });
    }
  }

  async function handleExcluir(id_evento) {
    if (!confirm('Deseja realmente excluir este evento?')) return;
    try {
      await excluirMutation.mutateAsync(id_evento);
      setFeedback({ tipo: 'sucesso', mensagem: 'Evento excluído!' });
    } catch (err) {
      setFeedback({ tipo: 'erro', mensagem: err.message });
    }
  }

  return (
    <main className="container">
      <h1>Gerenciar Eventos (Admin)</h1>

      <FeedbackStatus tipo={feedback.tipo} mensagem={feedback.mensagem} />

      <form onSubmit={handleSubmit} className="form-card">
        <h2>{form.id_evento ? 'Editar Evento' : 'Novo Evento'}</h2>

        <div className="form-grid">
          <label>
            Nome do Evento
            <input
              type="text"
              required
              value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
            />
          </label>

          <label>
            Categoria
            <select
              required
              value={form.id_categoria_evento}
              onChange={(e) =>
                setForm({ ...form, id_categoria_evento: e.target.value })
              }
            >
              <option value="">Selecione...</option>
              {categorias.map((c) => (
                <option key={c.id_categoria_evento} value={c.id_categoria_evento}>
                  {c.nome}
                </option>
              ))}
            </select>
          </label>

          <label>
            Data e Hora
            <input
              type="datetime-local"
              required
              value={form.data_evento}
              onChange={(e) => setForm({ ...form, data_evento: e.target.value })}
            />
          </label>

          <label>
            Local
            <input
              type="text"
              required
              value={form.local}
              onChange={(e) => setForm({ ...form, local: e.target.value })}
            />
          </label>

          <label>
            Capacidade
            <input
              type="number"
              min="1"
              required
              value={form.capacidade}
              onChange={(e) => setForm({ ...form, capacidade: e.target.value })}
            />
          </label>

          <label>
            Status
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option value="aberto">Aberto</option>
              <option value="encerrado">Encerrado</option>
              <option value="cancelado">Cancelado</option>
            </select>
          </label>
        </div>

        <label>
          Descrição
          <textarea
            rows="2"
            value={form.descricao}
            onChange={(e) => setForm({ ...form, descricao: e.target.value })}
          />
        </label>

        <div className="form-actions">
          <button
            type="submit"
            className="btn-primary"
            disabled={salvarMutation.isPending}
          >
            {salvarMutation.isPending ? 'Salvando...' : 'Salvar Evento'}
          </button>
          {form.id_evento && (
            <button
              type="button"
              className="btn-outline"
              onClick={() => setForm(formInicial)}
            >
              Cancelar Edição
            </button>
          )}
        </div>
      </form>

      {isLoading ? (
        <FeedbackStatus tipo="loading" mensagem="Carregando eventos..." />
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Categoria</th>
                <th>Data</th>
                <th>Vagas</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {eventos.map((ev) => (
                <tr key={ev.id_evento}>
                  <td>{ev.nome}</td>
                  <td>{ev.categorias_eventos?.nome}</td>
                  <td>{new Date(ev.data_evento).toLocaleDateString('pt-BR')}</td>
                  <td>{ev.capacidade}</td>
                  <td>{ev.status}</td>
                  <td className="actions-cell">
                    <button
                      onClick={() => preencherEdicao(ev)}
                      className="btn-outline"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleExcluir(ev.id_evento)}
                      className="btn-danger"
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}