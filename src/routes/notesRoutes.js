import { Router } from 'express';
import {
  createNote,
  deleteNote,
  getAllNotes,
  getNoteById,
  updateNote,
} from '../controllers/notesController.js';
import { authenticate } from '../middleware/authenticate.js';
import { ctrlWrapper } from '../middleware/ctrlWrapper.js';

const notesRouter = Router();

notesRouter.use(ctrlWrapper(authenticate));
notesRouter.get('/notes', ctrlWrapper(getAllNotes));
notesRouter.get('/notes/:noteId', ctrlWrapper(getNoteById));
notesRouter.post('/notes', ctrlWrapper(createNote));
notesRouter.patch('/notes/:noteId', ctrlWrapper(updateNote));
notesRouter.delete('/notes/:noteId', ctrlWrapper(deleteNote));

export default notesRouter;
