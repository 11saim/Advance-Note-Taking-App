// Importing Modules
const mongoose = require('mongoose')

// Schema
const folderSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    status: {
        type: String,
        enum: ['active', 'trash'],
        default: 'active',
        required: true
    },
})

// Creating Model
const Folder = mongoose.model('folder', folderSchema)

// Exporting Model
module.exports = Folder