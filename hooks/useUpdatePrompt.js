import { updatePrompt } from '@/repositories/prompts';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useUpdatePrompt() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, title, prompt, folderId }) => {
      console.log('Updating prompt:', id, { title, prompt, folderId });
      
      if (!id) {
        throw new Error('Prompt ID is required');
      }
      
      if (!title || !prompt) {
        throw new Error('Title and prompt are required');
      }

      const updateData = {
        id,
        title,
        prompt,
        folderId: folderId || 1 // Default to folder 1 if not provided
      };

      const result = await updatePrompt(updateData);
      console.log('Prompt updated successfully:', result);
      return result;
    },
    onSuccess: () => {
      console.log('Invalidating folders query after update');
      queryClient.invalidateQueries(['folders']);
    },
    onError: (error) => {
      console.error('Error updating prompt:', error);
    },
  });
}
