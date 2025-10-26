import { Router } from 'express';
import {
  createEvent,
  deleteEvent,
  getEvent,
  listEvents,
  createEventNote,
  listEventNotes,
  getEventNoteById,
  updateEventNote,
  deleteEventNote,
  updateEvent,
} from '../../controllers/event.controller.js';
import validate from './validate.js';
import {
  createEventValidation,
  getEventValidation,
  updateEventValidation,
  eventIdParamValidation,
  createEventNoteValidation,
  listEventNotesValidation,
  getEventNoteByIdValidation,
  updateEventNoteValidation,
  deleteEventNoteValidation,
} from '../../validations/event.validation.js';

const router = Router();

// Events
router.post('/events', createEventValidation, validate, createEvent);
router.get('/events', listEvents);
router.get('/events/:eventId', getEventValidation, validate, getEvent);
router.patch('/events/:eventId', updateEventValidation, validate, updateEvent);
router.delete('/events/:eventId', eventIdParamValidation, validate, deleteEvent);

// Notes within event
router.post(
  '/events/:eventId/notes',
  createEventNoteValidation,
  validate,
  createEventNote
);
router.get(
  '/events/:eventId/notes',
  listEventNotesValidation,
  validate,
  listEventNotes
);
router.get(
  '/events/:eventId/notes/:noteId',
  getEventNoteByIdValidation,
  validate,
  getEventNoteById
);
router.patch(
  '/events/:eventId/notes/:noteId',
  updateEventNoteValidation,
  validate,
  updateEventNote
);
router.delete(
  '/events/:eventId/notes/:noteId',
  deleteEventNoteValidation,
  validate,
  deleteEventNote
);

export default router;
