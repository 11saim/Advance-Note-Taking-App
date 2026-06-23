// Importing Modules
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/auth.middleware')

// Controlllers
const siteControllers = require('../controllers/notes.controllers')

// Note Routes (Protected)
router.get('/folders/:id', authMiddleware, siteControllers.getAllNotesByFolder)
router.get('/:id', authMiddleware, siteControllers.getNote)
router.post('/folders/:id', authMiddleware, siteControllers.createNote)
router.patch('/:id', authMiddleware, siteControllers.updateNote)
router.delete('/:id', authMiddleware, siteControllers.deleteNote)

// Filters
router.get('/', authMiddleware, siteControllers.getAllNotes)

module.exports = router