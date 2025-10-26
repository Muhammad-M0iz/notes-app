import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import {
  createEvent,
  deleteEvent,
  fetchEvents,
  updateEvent,
} from '../api/events';
import { getErrorMessage } from '../utils/error';

const eventsKey = ['events'];

export const useEventsQuery = () =>
  useQuery({
    queryKey: eventsKey,
    queryFn: fetchEvents,
  });

export const useCreateEventMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (name: string) => createEvent(name),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: eventsKey });
      toast.success('Event created');
    },
    onError: (error: unknown) =>
      toast.error(getErrorMessage(error, 'Failed to create event')),
  });
};

export const useUpdateEventMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ eventId, name }: { eventId: string; name: string }) =>
      updateEvent(eventId, { name }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: eventsKey });
      toast.success('Event updated');
    },
    onError: (error: unknown) =>
      toast.error(getErrorMessage(error, 'Failed to update event')),
  });
};

export const useDeleteEventMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (eventId: string) => deleteEvent(eventId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: eventsKey });
      toast.success('Event deleted');
    },
    onError: (error: unknown) =>
      toast.error(getErrorMessage(error, 'Failed to delete event')),
  });
};
