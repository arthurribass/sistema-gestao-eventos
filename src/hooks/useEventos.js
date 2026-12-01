import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../services/supabase';

export function useEventos() {
  return useQuery({
    queryKey: ['eventos'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('eventos')
        .select('*, categorias_eventos(nome)')
        .order('data_evento', { ascending: true });

      if (error) throw error;
      return data;
    },
  });
}

export function useCategorias() {
  return useQuery({
    queryKey: ['categorias'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('categorias_eventos')
        .select('*')
        .eq('ativo', true)
        .order('nome');

      if (error) throw error;
      return data;
    },
  });
}

export function useSalvarEvento() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (evento) => {
      if (evento.id_evento) {
        const { id_evento, categorias_eventos, ...dados } = evento;
        const { error } = await supabase
          .from('eventos')
          .update(dados)
          .eq('id_evento', id_evento);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('eventos').insert([evento]);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['eventos'] });
    },
  });
}

export function useExcluirEvento() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id_evento) => {
      const { error } = await supabase
        .from('eventos')
        .delete()
        .eq('id_evento', id_evento);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['eventos'] });
    },
  });
}