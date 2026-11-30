import { Router } from 'express';
import { celebrate } from 'celebrate';
import {
  createNote,
  deleteNote,
  getAllNotes,
  getNoteById,
  updateNote,
} from '../controllers/notesController.js';
import { authenticate } from '../middleware/authenticate.js';
import { ctrlWrapper } from '../middleware/ctrlWrapper.js';
import {
  createNoteSchema,
  getAllNotesSchema,
  noteIdSchema,
  updateNoteSchema,
} from '../validations/notesValidation.js';

const notesRouter = Router();

notesRouter.use(ctrlWrapper(authenticate));
notesRouter.get('/notes', celebrate(getAllNotesSchema), ctrlWrapper(getAllNotes));
notesRouter.get('/notes/:noteId', celebrate(noteIdSchema), ctrlWrapper(getNoteById));
notesRouter.post('/notes', celebrate(createNoteSchema), ctrlWrapper(createNote));
notesRouter.patch('/notes/:noteId', celebrate(updateNoteSchema), ctrlWrapper(updateNote));
notesRouter.delete('/notes/:noteId', celebrate(noteIdSchema), ctrlWrapper(deleteNote));

export default notesRouter;
