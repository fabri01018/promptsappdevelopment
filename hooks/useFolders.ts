import { getAllFoldersWithPrompts } from '@/repositories/folders';
import { useQuery } from '@tanstack/react-query';

export function useFolders() {
  return useQuery({
    queryKey: ['folders'],
    queryFn: getAllFoldersWithPrompts,
  });
}
