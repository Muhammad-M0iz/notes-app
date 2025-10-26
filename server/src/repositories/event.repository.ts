import { SortOrder } from 'mongoose';
import { BaseRepository } from './base.repository.js';
import Event, { IEvent } from '../models/event.model.js';
import Note, { INote } from '../models/note.model.js';
import ApiError from '../utils/api-error.js';

class EventRepository extends BaseRepository<IEvent> {
  constructor() {
    super(Event);
  }

  async findByIdWithNotes(id: string): Promise<IEvent | null> {
    return this.model.findById(id).populate('notes').exec();
  }

  async findByIdWithNotesSorted(
    id: string,
    order: 'asc' | 'desc' = 'desc'
  ): Promise<IEvent | null> {
    const sort: Record<string, SortOrder> = { createdAt: order === 'asc' ? 1 : -1 };
    return this.model
      .findById(id)
      .populate({ path: 'notes', options: { sort } })
      .exec();
  }

  async getNotesForEvent(
    eventId: string,
    options?: { search?: string; order?: 'asc' | 'desc' }
  ): Promise<INote[]> {
    const event = await this.model.findById(eventId).select('notes').exec();
    if (!event) throw new ApiError(404, 'Event not found');

    const filter: any = { _id: { $in: event.notes } };
    if (options?.search && options.search.trim()) {
      filter.content = { $regex: options.search, $options: 'i' };
    }
    const sort: Record<string, SortOrder> = {
      createdAt: options?.order === 'asc' ? 1 : -1,
    };
    return Note.find(filter).sort(sort).exec();
  }

  async getNoteByIdForEvent(eventId: string, noteId: string): Promise<INote> {
    const event = await this.model.findById(eventId).select('notes').exec();
    if (!event) throw new ApiError(404, 'Event not found');
    const isMember = event.notes.some((n) => n?.toString() === noteId);
    if (!isMember) throw new ApiError(404, 'Note not found in this event');
    const note = await Note.findById(noteId).exec();
    if (!note) throw new ApiError(404, 'Note not found');
    return note;
  }

  async updateNoteForEvent(
    eventId: string,
    noteId: string,
    payload: Partial<Pick<INote, 'title' | 'content' | 'color'>>
  ): Promise<INote> {
    const event = await this.model.findById(eventId).select('notes').exec();
    if (!event) throw new ApiError(404, 'Event not found');
  const isMember = (event.notes as any[]).some((n) => String(n) === noteId);
    if (!isMember) throw new ApiError(404, 'Note not found in this event');
    const updated = await Note.findByIdAndUpdate(noteId, payload, { new: true }).exec();
    if (!updated) throw new ApiError(404, 'Note not found');
    return updated;
  }

  async createNoteForEvent(
    eventId: string,
    noteData: {
      title?: string;
      content: string;
      color?: string;
    }
  ): Promise<INote | null> {
    const event = await this.model.findById(eventId).select('_id').exec();
    if (!event) throw new ApiError(404, 'Event not found');
    const newNote = await Note.create(noteData);
    await this.model.findByIdAndUpdate(eventId, { $push: { notes: newNote._id } });
    return newNote;
  }

  async deleteNoteFromEvent(eventId: string, noteId: string): Promise<void> {
    const event = await this.model.findById(eventId).select('_id').exec();
    if (!event) throw new ApiError(404, 'Event not found');
    await this.model.findByIdAndUpdate(eventId, { $pull: { notes: noteId } });
    await Note.findByIdAndDelete(noteId).exec();
  }

  async delete(id: string): Promise<IEvent | null> {
    const event = await this.model.findById(id).exec();
    if (!event) throw new ApiError(404, 'Event not found');
    await Note.deleteMany({ _id: { $in: event.notes } }).exec();
    await this.model.findByIdAndDelete(id).exec();
    return event;
  }
}

export const eventRepository = new EventRepository();