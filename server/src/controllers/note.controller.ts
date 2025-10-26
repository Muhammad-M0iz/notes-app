import asyncHandler from '../utils/async-handler.js';
import ApiResponse from '../utils/api-response.js';
import ApiError from '../utils/api-error.js';
import { noteService } from '../services/note.service.js';

export const listNotes = asyncHandler(async (req, res) => {
  const { search } = req.query as { search?: string };
  const order = (req.query.order as 'asc' | 'desc') === 'asc' ? 'asc' : 'desc';
  const notes = await noteService.listNotes(search, order);
  res.status(200).json(new ApiResponse(200, notes, 'Notes fetched'));
});

export const updateNoteColor = asyncHandler(async (req, res) => {
  const updated = await noteService.updateColor(req.params.noteId, req.body.color);
  if (!updated) throw new ApiError(404, 'Note not found');
  res.status(200).json(new ApiResponse(200, updated, 'Color updated'));
});

export const summarizeNote = asyncHandler(async (req, res) => {
  const { noteId } = req.params;
  const summary = await noteService.summarizeNote(noteId);
  res.status(200).json(new ApiResponse(200, { summary }, 'Note summarized successfully'));
});