import { deletePrompt } from '@/repositories/prompts';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useDeletePrompt() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (promptId) => {
      console.log('Deleting prompt with ID:', promptId);
      
      if (!promptId) {
        throw new Error('Prompt ID is required');
      }

      const result = await deletePrompt(promptId);
      console.log('Prompt deleted successfully:', result);
      return result;
    },
    onSuccess: () => {
      console.log('Invalidating folders query after delete');
      queryClient.invalidateQueries(['folders']);
    },
    onError: (error) => {
      console.error('Error deleting prompt:', error);
    },
  });
}
