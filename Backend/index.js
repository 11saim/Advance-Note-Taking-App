// Importing Modules
const express = require('express');
const app = express();
const dotenv = require('dotenv')
const mongoose = require('mongoose')
const cors = require('cors')
dotenv.config()
const PORT = process.env.PORT

// Middlewares
app.use(express.urlencoded({ extended: false }))
app.use(express.json())
app.use(
    cors({
        origin: "http://localhost:5173",
        methods: ["GET", "POST", "PATCH", "DELETE"],
        credentials: true,
    })
);

// Website Routes
const authRoutes = require('./routes/auth.routes')
const folderRoutes = require('./routes/folders.routes')
const noteRoutes = require('./routes/notes.routes')

// Models
const User = require('./models/user.model')
const Folder = require('./models/folders.model')
const Note = require('./models/notes.model')

// Database Connection
mongoose.connect(process.env.MONGO_URL).then(() => {
    console.log('Database Connected SuccessFully!')
})

// Routing
app.use('/api/auth', authRoutes)
app.use('/api/folders', folderRoutes)
app.use('/api/notes', noteRoutes)

// Server Listening
app.listen(PORT, () => {
    console.log(`Server Is Running On Port ${PORT}!`)
})
