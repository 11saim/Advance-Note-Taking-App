// Models
const Folder = require('../models/folders.model')
const Note = require('../models/notes.model');

// Controllers
const getAllFolders = async (req, res) => {
    try {
        const { active, trash } = req.query;
        const userId = req.user.id;

        let query = { user: userId };

        if (active) {
            query.status = 'active';
        }

        if (trash) {
            query.status = 'trash';
        }

        const folders = await Folder.find(query);

        res.json({ success: true, data: folders });

    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error!' });
    }
};

const getFolder = async (req, res) => {
    try {
        const id = req.params.id;
        const folder = await Folder.findOne({ _id: id, user: req.user.id });
        if (!folder) {
            return res.status(404).json({ error: 'Folder Not Found!' })
        }
        res.json({ data: folder })
    } catch (error) {
        res.status(500).json({ error: 'Internel Server Error!' })
    }
}

const createFolder = async (req, res) => {
    try {
        const { name } = req.body;
        const folder = await Folder.create({ name, user: req.user.id });
        res.status(201).json({ success: true, data: folder })
    } catch (error) {
        res.status(500).json({ error: 'Internel Server Error!' })
    }
}

const updateFolder = async (req, res) => {
    try {
        const id = req.params.id;
        const folder = await Folder.findOneAndUpdate(
            { _id: id, user: req.user.id },
            req.body,
            { runValidators: true, new: true }
        );

        if (!folder) {
            return res.status(404).json({ error: 'Folder Not Found!' })
        }

        res.status(200).json({ success: true, data: folder })
    } catch (error) {
        res.status(500).json({ error: 'Internel Server Error!' })
    }
}

const deleteFolder = async (req, res) => {
    try {
        const id = req.params.id;
        const folder = await Folder.findOne({ _id: id, user: req.user.id });
        if (!folder) {
            return res.status(404).json({ error: 'Folder Not Found!' });
        }
        await Note.deleteMany({ folder: id, user: req.user.id });
        await folder.deleteOne();
        res.status(200).json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error!' });
    }
};

module.exports = {
    getAllFolders, getFolder, createFolder, updateFolder, deleteFolder
}