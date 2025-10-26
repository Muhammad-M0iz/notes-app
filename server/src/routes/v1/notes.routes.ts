import { Router } from 'express';
import { listNotes, updateNoteColor, summarizeNote } from '../../controllers/note.controller.js';
import { validate } from './validate.js';
import { aiSummarizationRateLimit } from '../../middleware/rate-limiter.js';
import {
  listNotesValidation,
  updateNoteColorValidation,
} from '../../validations/note.validation.js';

const router = Router();

router.get('/notes', listNotesValidation, validate, listNotes);
router.patch('/notes/:noteId/color', updateNoteColorValidation, validate, updateNoteColor);
router.post('/notes/:noteId/summarize', aiSummarizationRateLimit, summarizeNote);

export default router;
