import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../services/supabase';
import { useAuth } from '../contexts/AuthContext';

export function useMinhasInscricoes() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['minhas-inscricoes', user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('inscricoes')
        .select('*, eventos(*, categorias_eventos(nome)), presencas(*)')
        .eq('user_id', user.id)
        .order('data_inscricao', { ascending: false });

      if (error) throw error;
      return data;
    },
  });
}

export function useTodasInscricoes() {
  return useQuery({
    queryKey: ['todas-inscricoes'],
    queryFn: async () => {
      const { data: inscricoes, error } = await supabase
        .from('inscricoes')
        .select('*, eventos(nome, data_evento), presencas(*)')
        .order('data_inscricao', { ascending: false });

      if (error) throw error;

      const { data: perfis } = await supabase
        .from('perfis')
        .select('user_id, nome');

      const mapaPerfis = Object.fromEntries(
        (perfis || []).map((p) => [p.user_id, p.nome])
      );

      return inscricoes.map((item) => ({
        ...item,
        nome_participante: mapaPerfis[item.user_id] || item.user_id,
      }));
    },
  });
}

export function useInscreverEvento() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id_evento) => {
      const { error } = await supabase.from('inscricoes').insert([
        {
          id_evento,
          user_id: user.id,
          status: 'confirmada',
        },
      ]);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['minhas-inscricoes'] });
      queryClient.invalidateQueries({ queryKey: ['todas-inscricoes'] });
    },
  });
}

export function useCancelarInscricao() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id_inscricao) => {
      const { error } = await supabase
        .from('inscricoes')
        .update({ status: 'cancelada' })
        .eq('id_inscricao', id_inscricao);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['minhas-inscricoes'] });
      queryClient.invalidateQueries({ queryKey: ['todas-inscricoes'] });
    },
  });
}