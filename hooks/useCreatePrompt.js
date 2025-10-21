import { insertPrompt } from '@/repositories/prompts';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useCreatePrompt() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newPrompt) => {
      console.log('Creating prompt with data:', newPrompt);
      
      // Validate required fields
      if (!newPrompt.title || !newPrompt.prompt) {
        throw new Error('Title and prompt are required');
      }
      
      // Set default folderId if not provided
      const promptData = {
        title: newPrompt.title,
        prompt: newPrompt.prompt,
        folderId: newPrompt.folderId || 1 // Default to folder 1
      };

      const result = await insertPrompt(promptData);
      console.log('Prompt created successfully:', result);
      return result;
    },
    onSuccess: (data) => {
      console.log('Mutation success, invalidating folders query');
      queryClient.invalidateQueries(['folders']);
    },
    onError: (error) => {
      console.error('Mutation error:', error);
    },
  });
}

