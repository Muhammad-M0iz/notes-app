import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import {
  createEventNote,
  deleteEventNote,
  fetchEventNoteById,
  fetchEventNotes,
  updateEventNote,
  type NoteQueryParams,
} from '../api/events';
import { updateNoteColor } from '../api/notes';
import { getErrorMessage } from '../utils/error';
import type { Note } from '../types';

const baseNotesKey = (eventId: string) => ['events', eventId, 'notes'] as const;

const buildNotesKey = (eventId: string, params: NoteQueryParams) => [
  ...baseNotesKey(eventId),
  params.search ?? '',
  params.order ?? 'desc',
];

export const useEventNotesQuery = (
  eventId: string | undefined,
  params: NoteQueryParams
) =>
  useQuery({
    queryKey: eventId ? buildNotesKey(eventId, params) : ['events', 'notes', 'idle'],
    queryFn: () => fetchEventNotes(eventId!, params),
    enabled: Boolean(eventId),
    placeholderData: (previousData: Note[] | undefined) => previousData,
  });

export const useCreateNoteMutation = (eventId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: Partial<Pick<Note, 'title' | 'content' | 'color'>>) =>
      createEventNote(eventId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: baseNotesKey(eventId), exact: false });
      queryClient.invalidateQueries({ queryKey: ['events'] });
      toast.success('Note created');
    },
    onError: (error: unknown) => toast.error(getErrorMessage(error, 'Failed to create note')),
  });
};

export const useUpdateNoteMutation = (eventId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      noteId,
      payload,
    }: {
      noteId: string;
      payload: Partial<Pick<Note, 'title' | 'content' | 'color'>>;
    }) => updateEventNote(eventId, noteId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: baseNotesKey(eventId), exact: false });
      queryClient.invalidateQueries({ queryKey: ['events'] });
      toast.success('Note updated');
    },
    onError: (error: unknown) => toast.error(getErrorMessage(error, 'Failed to update note')),
  });
};

export const useDeleteNoteMutation = (eventId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (noteId: string) => deleteEventNote(eventId, noteId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: baseNotesKey(eventId), exact: false });
      queryClient.invalidateQueries({ queryKey: ['events'] });
      toast.success('Note deleted');
    },
    onError: (error: unknown) => toast.error(getErrorMessage(error, 'Failed to delete note')),
  });
};

export const useUpdateNoteColorMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ noteId, color }: { noteId: string; color: string }) =>
      updateNoteColor(noteId, color),
    onSuccess: (_data: Note, variables: { noteId: string; color: string }) => {
      queryClient.invalidateQueries({
        queryKey: ['events', variables.noteId],
        exact: false,
      });
      queryClient.invalidateQueries({ queryKey: ['events'] });
      toast.success('Note color updated');
    },
    onError: (error: unknown) => toast.error(getErrorMessage(error, 'Failed to update color')),
  });
};

const noteKey = (eventId: string, noteId: string) => [
  ...baseNotesKey(eventId),
  noteId,
] as const;

export const useEventNoteQuery = (
  eventId: string | undefined,
  noteId: string | undefined
) =>
  useQuery({
    queryKey:
      eventId && noteId
        ? noteKey(eventId, noteId)
        : ['events', 'notes', 'detail', 'idle'],
    queryFn: () => fetchEventNoteById(eventId!, noteId!),
    enabled: Boolean(eventId) && Boolean(noteId),
  });