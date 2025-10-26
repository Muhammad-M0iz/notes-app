import { body, param, query } from 'express-validator';

export const listNotesValidation = [
  query('search').optional().isString(),
  query('order').optional().isIn(['asc', 'desc']),
];

export const updateNoteColorValidation = [
  param('noteId').isString().notEmpty(),
  body('color').isString().trim().notEmpty(),
];
