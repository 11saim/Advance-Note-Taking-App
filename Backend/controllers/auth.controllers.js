// Importing Modules
const jwt = require('jsonwebtoken')
const User = require('../models/user.model')

// Generate JWT Token
const generateToken = (user) => {
    return jwt.sign(
        { id: user._id, email: user.email, name: user.name },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
    )
}

// Controllers
const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body


        // Validation
        if (!name || !email || !password) {
            return res.status(400).json({ error: 'All fields are required.' })
        }

        if (password.length < 6) {
            return res.status(400).json({ error: 'Password must be at least 6 characters.' })
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(400).json({ error: 'Email already registered.' })
        }

        // Create user
        const user = await User.create({ name, email, password })

        // // Generate token
        const token = generateToken(user)

        res.status(201).json({
            success: true,
            data: {
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email
                },
                token
            }
        })
    } catch (error) {
        console.log('Signup error:', error.message)
        res.status(500).json({ error: 'Internal Server Error!' })
    }
}

const login = async (req, res) => {
    try {
        const { email, password } = req.body

        // Validation
        if (!email || !password) {
            return res.status(400).json({ error: 'All fields are required.' })
        }

        // Find user
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(401).json({ error: 'Invalid email or password.' })
        }

        // Check password
        const isMatch = await user.comparePassword(password)
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid email or password.' })
        }

        // Generate token
        const token = generateToken(user)

        res.status(200).json({
            success: true,
            data: {
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email
                },
                token
            }
        })
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error!' })
    }
}

const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password')
        if (!user) {
            return res.status(404).json({ error: 'User not found.' })
        }

        res.status(200).json({
            success: true,
            data: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        })
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error!' })
    }
}

module.exports = {
    signup, login, getMe
}
