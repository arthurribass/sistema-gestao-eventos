import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../services/supabase';

export function useRegistrarPresenca() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id_inscricao, presente, observacao }) => {
      const { error } = await supabase.from('presencas').upsert(
        {
          id_inscricao,
          presente,
          observacao,
          data_registro: new Date().toISOString(),
        },
        { onConflict: 'id_inscricao' }
      );
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todas-inscricoes'] });
      queryClient.invalidateQueries({ queryKey: ['minhas-inscricoes'] });
    },
  });
}