// Importing Modules
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/auth.middleware')

// Controlllers
const siteControllers = require('../controllers/folders.controllers')

// Folder Routes (Protected)
router.get('/', authMiddleware, siteControllers.getAllFolders)
router.get('/:id', authMiddleware, siteControllers.getFolder)
router.post('/', authMiddleware, siteControllers.createFolder)
router.patch('/:id', authMiddleware, siteControllers.updateFolder)
router.delete('/:id', authMiddleware, siteControllers.deleteFolder)

module.exports = router