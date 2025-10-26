import { BaseRepository } from './base.repository.js';
import Note, { INote } from '../models/note.model.js';
import { FilterQuery, SortOrder } from 'mongoose';

class NoteRepository extends BaseRepository<INote> {
  constructor() {
    super(Note);
  }

  async updateNote(
    id: string,
    payload: Partial<Pick<INote, 'title' | 'content' | 'color'>>
  ): Promise<INote | null> {
    return this.update(id, payload as any);
  }

  async updateColor(id: string, color: string): Promise<INote | null> {
    return this.update(id, { color } as any);
  }

  async findAllSortedByDate(order: 'asc' | 'desc' = 'desc'): Promise<INote[]> {
    const sort: Record<string, SortOrder> = { createdAt: order === 'asc' ? 1 : -1 };
    return this.model.find({}).sort(sort).exec();
  }

  async searchByContent(
    query: string,
    options?: { order?: 'asc' | 'desc' }
  ): Promise<INote[]> {
    const filter: FilterQuery<INote> = {
      content: { $regex: query, $options: 'i' },
    };
    const sort: Record<string, SortOrder> = {
      createdAt: options?.order === 'asc' ? 1 : -1,
    };
    return this.model.find(filter).sort(sort).exec();
  }

  async searchWithinIds(
    noteIds: string[],
    query?: string,
    options?: { order?: 'asc' | 'desc' }
  ): Promise<INote[]> {
    const filter: FilterQuery<INote> = { _id: { $in: noteIds } as any };
    if (query && query.trim()) {
      filter.content = { $regex: query, $options: 'i' } as any;
    }
    const sort: Record<string, SortOrder> = {
      createdAt: options?.order === 'asc' ? 1 : -1,
    };
    return this.model.find(filter).sort(sort).exec();
  }
}

export const noteRepository = new NoteRepository();