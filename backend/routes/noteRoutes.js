const express = require('express');
const { body, param, query } = require('express-validator');
const validateRequest = require('../middleware/validateRequest');
const { protect } = require('../middleware/authMiddleware');
const {
  getNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
  togglePinNote,
  searchNotes,
} = require('../controllers/noteController');

const router = express.Router();

router.use(protect);

router.get(
  '/',
  [
    query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive number'),
    query('limit').optional().isInt({ min: 1, max: 50 }).withMessage('Limit must be between 1 and 50'),
  ],
  validateRequest,
  getNotes
);

router.get('/search', [query('q').optional().isString()], validateRequest, searchNotes);

router.get('/:id', [param('id').isMongoId().withMessage('Invalid note id')], validateRequest, getNoteById);

router.post(
  '/',
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('content').trim().notEmpty().withMessage('Content is required'),
    body('category').optional().isString(),
  ],
  validateRequest,
  createNote
);

router.put(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid note id'),
    body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
    body('content').optional().trim().notEmpty().withMessage('Content cannot be empty'),
  ],
  validateRequest,
  updateNote
);

router.delete('/:id', [param('id').isMongoId().withMessage('Invalid note id')], validateRequest, deleteNote);

router.patch('/pin/:id', [param('id').isMongoId().withMessage('Invalid note id')], validateRequest, togglePinNote);

module.exports = router;
