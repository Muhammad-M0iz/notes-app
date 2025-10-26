import { useMutation } from '@tanstack/react-query';
import httpClient from '../api/http';
import type { ApiResponse } from '../types';

interface SummarizeData {
  summary: string;
}

export const useSummarizeNote = () => {
  return useMutation({
    mutationFn: async (noteId: string): Promise<string> => {
      const response = await httpClient.post<ApiResponse<SummarizeData>>(`/notes/${noteId}/summarize`);
      return response.data.data.summary;
    },
  });
};
