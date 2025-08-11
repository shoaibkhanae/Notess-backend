const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
  getAllNotes,
  createNote,
  updateNote,
  deleteNote,
  getSingleNote,
} = require('../controllers/noteController');

// Validation rules
const noteValidation = [
  body('title').notEmpty().withMessage('Title is required'),
  body('content').notEmpty().withMessage('Content is required'),
];

// Routes
router.get('/', authMiddleware, getAllNotes);
router.get('/:id', authMiddleware, getSingleNote);
router.post('/', authMiddleware, noteValidation, createNote);
router.put('/:id', authMiddleware, noteValidation, updateNote);
router.delete('/:id', authMiddleware, deleteNote);

module.exports = router;
