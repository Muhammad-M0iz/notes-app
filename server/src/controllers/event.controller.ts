import asyncHandler from '../utils/async-handler.js';
import ApiResponse from '../utils/api-response.js';
import ApiError from '../utils/api-error.js';
import { eventService } from '../services/event.service.js';

export const createEvent = asyncHandler(async (req, res) => {
  const event = await eventService.createEvent(req.body.name);
  res.status(201).json(new ApiResponse(201, event, 'Event created'));
});

export const listEvents = asyncHandler(async (_req, res) => {
  const events = await eventService.listEvents();
  res.status(200).json(new ApiResponse(200, events, 'Events fetched'));
});

export const getEvent = asyncHandler(async (req, res) => {
  const order = (req.query.order as 'asc' | 'desc') === 'asc' ? 'asc' : 'desc';
  const event = await eventService.getEventWithNotes(req.params.eventId, order);
  if (!event) throw new ApiError(404, 'Event not found');
  res.status(200).json(new ApiResponse(200, event, 'Event fetched'));
});

export const updateEvent = asyncHandler(async (req, res) => {
  const updated = await eventService.updateEvent(req.params.eventId, {
    name: req.body.name,
  });
  if (!updated) throw new ApiError(404, 'Event not found');
  res.status(200).json(new ApiResponse(200, updated, 'Event updated'));
});

export const deleteEvent = asyncHandler(async (req, res) => {
  const deleted = await eventService.deleteEvent(req.params.eventId);
  if (!deleted) throw new ApiError(404, 'Event not found');
  res.status(200).json(new ApiResponse(200, deleted, 'Event deleted'));
});

// Notes within event
export const createEventNote = asyncHandler(async (req, res) => {
  const note = await eventService.createNote(req.params.eventId, req.body);
  res.status(201).json(new ApiResponse(201, note, 'Note created'));
});

export const listEventNotes = asyncHandler(async (req, res) => {
  const { search } = req.query as { search?: string };
  const order = (req.query.order as 'asc' | 'desc') === 'asc' ? 'asc' : 'desc';
  const notes = await eventService.listNotes(req.params.eventId, { search, order });
  res.status(200).json(new ApiResponse(200, notes, 'Notes fetched'));
});

export const getEventNoteById = asyncHandler(async (req, res) => {
  const note = await eventService.getNoteById(req.params.eventId, req.params.noteId);
  res.status(200).json(new ApiResponse(200, note, 'Note fetched'));
});

export const updateEventNote = asyncHandler(async (req, res) => {
  const updated = await eventService.updateNote(
    req.params.eventId,
    req.params.noteId,
    req.body
  );
  res.status(200).json(new ApiResponse(200, updated, 'Note updated'));
});

export const deleteEventNote = asyncHandler(async (req, res) => {
  await eventService.deleteNote(req.params.eventId, req.params.noteId);
  res.status(200).json(new ApiResponse(200, true as any, 'Note deleted'));
});
