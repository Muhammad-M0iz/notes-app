import { body, param, query } from 'express-validator';

export const createEventValidation = [body('name').isString().trim().notEmpty()];

export const updateEventValidation = [
  param('eventId').isString().notEmpty(),
  body('name').optional().isString().trim().notEmpty(),
];

export const eventIdParamValidation = [param('eventId').isString().notEmpty()];

export const getEventValidation = [
  param('eventId').isString().notEmpty(),
  query('order').optional().isIn(['asc', 'desc']),
];

export const createEventNoteValidation = [
  param('eventId').isString().notEmpty(),
  body('content').isString().trim().notEmpty(),
  body('title').optional().isString(),
  body('color').optional().isString(),
];

export const listEventNotesValidation = [
  param('eventId').isString().notEmpty(),
  query('search').optional().isString(),
  query('order').optional().isIn(['asc', 'desc']),
];

export const getEventNoteByIdValidation = [
  param('eventId').isString().notEmpty(),
  param('noteId').isString().notEmpty(),
];

export const updateEventNoteValidation = [
  param('eventId').isString().notEmpty(),
  param('noteId').isString().notEmpty(),
  body('title').optional().isString(),
  body('content').optional().isString(),
  body('color').optional().isString(),
];

export const deleteEventNoteValidation = [
  param('eventId').isString().notEmpty(),
  param('noteId').isString().notEmpty(),
];
