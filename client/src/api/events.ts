import http from './http';
import type { ApiResponse, Event, Note } from '../types';

export interface NoteQueryParams {
  search?: string;
  order?: 'asc' | 'desc';
}

export const fetchEvents = async (): Promise<Event[]> => {
  const response = await http.get<ApiResponse<Event[]>>('/events');
  return response.data.data;
};

export const createEvent = async (name: string): Promise<Event> => {
  const response = await http.post<ApiResponse<Event>>('/events', { name });
  return response.data.data;
};

export const updateEvent = async (
  eventId: string,
  payload: { name: string }
): Promise<Event> => {
  const response = await http.patch<ApiResponse<Event>>(`/events/${eventId}`, payload);
  return response.data.data;
};

export const deleteEvent = async (eventId: string): Promise<Event> => {
  const response = await http.delete<ApiResponse<Event>>(`/events/${eventId}`);
  return response.data.data;
};

export const fetchEventNotes = async (
  eventId: string,
  params: NoteQueryParams
): Promise<Note[]> => {
  const response = await http.get<ApiResponse<Note[]>>(`/events/${eventId}/notes`, {
    params,
  });
  return response.data.data;
};

export const createEventNote = async (
  eventId: string,
  payload: Partial<Pick<Note, 'title' | 'content' | 'color'>>
): Promise<Note> => {
  const response = await http.post<ApiResponse<Note>>(`/events/${eventId}/notes`, payload);
  return response.data.data;
};

export const updateEventNote = async (
  eventId: string,
  noteId: string,
  payload: Partial<Pick<Note, 'title' | 'content' | 'color'>>
): Promise<Note> => {
  const response = await http.patch<ApiResponse<Note>>(
    `/events/${eventId}/notes/${noteId}`,
    payload
  );
  return response.data.data;
};

export const deleteEventNote = async (
  eventId: string,
  noteId: string
): Promise<boolean> => {
  const response = await http.delete<ApiResponse<boolean>>(`/events/${eventId}/notes/${noteId}`);
  return response.data.data;
};

export const fetchEventNoteById = async (
  eventId: string,
  noteId: string
): Promise<Note> => {
  const response = await http.get<ApiResponse<Note>>(
    `/events/${eventId}/notes/${noteId}`
  );
  return response.data.data;
};