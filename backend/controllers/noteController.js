const Note = require('../models/Note');
const { sendSuccess, sendError } = require('../utils/response');

const buildSearchQuery = (userId, q, category, pinned) => {
  const query = { userId };

  if (q) {
    const regex = new RegExp(q.trim(), 'i');
    query.$or = [
      { title: regex },
      { content: regex },
      { category: regex },
      { tags: regex },
    ];
  }

  if (category) {
    query.category = category;
  }

  if (typeof pinned !== 'undefined') {
    query.pinned = pinned === 'true';
  }

  return query;
};

// @desc    Get user notes with filters, pagination, and search
// @route   GET /api/notes
// @access  Private
const getNotes = async (req, res) => {
  const userId = req.user._id;
  const { q, category, pinned, page = 1, limit = 10 } = req.query;

  const query = buildSearchQuery(userId, q, category, pinned);

  const skip = (Number(page) - 1) * Number(limit);
  const totalCount = await Note.countDocuments(query);
  const notes = await Note.find(query)
    .sort({ pinned: -1, updatedAt: -1, createdAt: -1 })
    .skip(skip)
    .limit(Number(limit));

  return sendSuccess(res, {
    data: {
      notes,
      pagination: {
        total: totalCount,
        page: Number(page),
        limit: Number(limit),
        pages: Math.ceil(totalCount / Number(limit)),
      },
    },
  }, 'Notes loaded');
};

// @desc    Get a single note by id
// @route   GET /api/notes/:id
// @access  Private
const getNoteById = async (req, res) => {
  const note = await Note.findOne({ _id: req.params.id, userId: req.user._id });
  if (!note) {
    return sendError(res, 404, 'Note not found');
  }
  return sendSuccess(res, { data: { note } }, 'Note loaded');
};

// @desc    Create a new note
// @route   POST /api/notes
// @access  Private
const createNote = async (req, res) => {
  const { title, content, category, tags } = req.body;

  const note = await Note.create({
    title,
    content,
    category: category || 'General',
    tags: Array.isArray(tags)
      ? tags.map((tag) => tag.trim()).filter(Boolean)
      : String(tags || '')
          .split(',')
          .map((tag) => tag.trim())
          .filter(Boolean),
    userId: req.user._id,
  });

  return sendSuccess(res, { data: { note } }, 'Note created');
};

// @desc    Update a note
// @route   PUT /api/notes/:id
// @access  Private
const updateNote = async (req, res) => {
  const note = await Note.findOne({ _id: req.params.id, userId: req.user._id });
  if (!note) {
    return sendError(res, 404, 'Note not found');
  }

  note.title = req.body.title || note.title;
  note.content = req.body.content || note.content;
  note.category = req.body.category || note.category;
  note.tags = Array.isArray(req.body.tags)
    ? req.body.tags.map((tag) => tag.trim()).filter(Boolean)
    : String(req.body.tags || '')
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean);
  note.pinned = typeof req.body.pinned === 'boolean' ? req.body.pinned : note.pinned;

  await note.save();

  return sendSuccess(res, { data: { note } }, 'Note updated');
};

// @desc    Delete a note
// @route   DELETE /api/notes/:id
// @access  Private
const deleteNote = async (req, res) => {
  const note = await Note.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!note) {
    return sendError(res, 404, 'Note not found');
  }

  return sendSuccess(res, { data: { noteId: note._id } }, 'Note deleted');
};

// @desc    Toggle pin state for a note
// @route   PATCH /api/notes/pin/:id
// @access  Private
const togglePinNote = async (req, res) => {
  const note = await Note.findOne({ _id: req.params.id, userId: req.user._id });
  if (!note) {
    return sendError(res, 404, 'Note not found');
  }

  note.pinned = !note.pinned;
  await note.save();

  return sendSuccess(res, { data: { note } }, note.pinned ? 'Note pinned' : 'Note unpinned');
};

// @desc    Search notes by query string
// @route   GET /api/notes/search
// @access  Private
const searchNotes = async (req, res) => {
  const userId = req.user._id;
  const { q, category, pinned } = req.query;
  const query = buildSearchQuery(userId, q, category, pinned);
  const notes = await Note.find(query).sort({ pinned: -1, updatedAt: -1 });

  return sendSuccess(res, { data: { notes } }, 'Search results');
};

module.exports = {
  getNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
  togglePinNote,
  searchNotes,
};
