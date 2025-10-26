import { noteRepository } from '../repositories/note.repository.js';
import { aiService } from './ai.service.js';

export type SortOrderOption = 'asc' | 'desc';

class NoteService {
  listNotes(search?: string, order: SortOrderOption = 'desc') {
    return search
      ? noteRepository.searchByContent(search, { order })
      : noteRepository.findAllSortedByDate(order);
  }

  updateColor(noteId: string, color: string) {
    return noteRepository.updateColor(noteId, color);
  }

  async summarizeNote(noteId: string) {
    const note = await noteRepository.findById(noteId);
    if (!note) {
      throw new Error('Note not found');
    }
    
    const summary = await aiService.summarizeContent(note.content);
    return summary;
  }
}

export const noteService = new NoteService();
