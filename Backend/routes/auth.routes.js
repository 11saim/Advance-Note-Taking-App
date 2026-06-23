// Importing Modules
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/auth.middleware')

// Controllers
const authControllers = require('../controllers/auth.controllers')

// Auth Routes
router.post('/signup', authControllers.signup)
router.post('/login', authControllers.login)
router.get('/me', authMiddleware, authControllers.getMe)

module.exports = router
