// Importing Modules
const mongoose = require('mongoose')

// Schema
const noteSchema = mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    folder: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'folder',
        required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    createdAt: {
        type: String,
        default: Date.now
    },
    content: {
        type: String
    },
    plainText: {
        type: String
    },
    status: {
        type: String,
        enum: ['active', 'archived', 'trash'],
        default: 'active',
        required: true
    },
    isFavourite: {
        type: Boolean,
        default: false
    }
})

// Creating Model
const Note = mongoose.model('note', noteSchema);

// Exporting Model
module.exports = Note