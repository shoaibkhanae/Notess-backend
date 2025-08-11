const Note = require('../models/Note');
const { validationResult } = require('express-validator');

const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.find({ user: req.user.id });
    res.status(200).json(notes);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch notes' });
  }
};

const getSingleNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) return res.status(404).json({ message: 'Note not found' });

    if (note.user.toString() !== req.user.id)
      return res.status(403).json({ message: 'Not authorized to view this note' });

    res.json(note);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch note' });
  }
};

const createNote = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { title, content } = req.body;

    const newNote = new Note({
      title,
      content,
      user: req.user.id,
    });

    await newNote.save();
    res.status(201).json(newNote);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create note' });
  }
};

const updateNote = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { title, content } = req.body;

    const note = await Note.findById(req.params.id);

    if (!note) return res.status(404).json({ message: 'Note not found' });

    if (note.user.toString() !== req.user.id)
      return res.status(403).json({ message: 'Not authorized to update this note' });

    note.title = title;
    note.content = content;

    const updatedNote = await note.save();

    res.json(updatedNote);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update note' });
  }
};

const deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) return res.status(404).json({ message: 'Note not found' });

    if (note.user.toString() !== req.user.id)
      return res.status(403).json({ message: 'Not authorized to delete this note' });

    await note.deleteOne();

    res.json({ message: 'Note deleted', note });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete note' });
  }
};


module.exports = {
  getAllNotes,
  createNote,
  updateNote,
  deleteNote,
  getSingleNote,
};
