import { Router } from 'express';
import eventsRouter from './events.routes.js';
import notesRouter from './notes.routes.js';

const v1 = Router();

v1.use(eventsRouter);
v1.use(notesRouter);

export default v1;
