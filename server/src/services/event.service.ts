import { eventRepository } from '../repositories/event.repository.js';
import { INote } from '../models/note.model.js';
import { IEvent } from '../models/event.model.js';

export type SortOrderOption = 'asc' | 'desc';

class EventService {
  createEvent(name: string) {
    return eventRepository.create({ name } as any);
  }

  listEvents() {
    return eventRepository.find();
  }

  getEventWithNotes(eventId: string, order: SortOrderOption = 'desc') {
    return eventRepository.findByIdWithNotesSorted(eventId, order);
  }

  updateEvent(eventId: string, payload: Partial<Pick<IEvent, 'name'>>) {
    return eventRepository.update(eventId, payload as any);
  }

  deleteEvent(eventId: string) {
    return eventRepository.delete(eventId);
  }

  createNote(eventId: string, note: Partial<INote>) {
    return eventRepository.createNoteForEvent(eventId, note as any);
  }

  listNotes(eventId: string, opts: { search?: string; order?: SortOrderOption }) {
    return eventRepository.getNotesForEvent(eventId, opts);
  }

  getNoteById(eventId: string, noteId: string) {
    return eventRepository.getNoteByIdForEvent(eventId, noteId);
  }

  updateNote(
    eventId: string,
    noteId: string,
    payload: Partial<Pick<INote, 'title' | 'content' | 'color'>>
  ) {
    return eventRepository.updateNoteForEvent(eventId, noteId, payload);
  }

  deleteNote(eventId: string, noteId: string) {
    return eventRepository.deleteNoteFromEvent(eventId, noteId);
  }
}

export const eventService = new EventService();
