import http from './http';
import type { ApiResponse, Note } from '../types';

export const fetchNotes = async (params?: { search?: string; order?: 'asc' | 'desc' }): Promise<Note[]> => {
  const response = await http.get<ApiResponse<Note[]>>('/notes', { params });
  return response.data.data;
};

export const updateNoteColor = async (noteId: string, color: string): Promise<Note> => {
  const response = await http.patch<ApiResponse<Note>>(`/notes/${noteId}/color`, { color });
  return response.data.data;
};
