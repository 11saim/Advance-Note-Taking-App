// Models
const Folder = require('../models/folders.model')
const Note = require('../models/notes.model')

// Controllers
const getAllNotesByFolder = async (req, res) => {
    try {
        const id = req.params.id;
        const userId = req.user.id;
        const folder = await Folder.findOne({ _id: id, user: userId });
        if (!folder) {
            return res.status(404).json({ error: 'Folder Not Found!' })
        }
        const notes = await Note.find({ folder: id, user: userId, status: 'active', isFavourite: false }).populate('folder')
        res.json({
            success: true,
            data: {
                folder: folder.name,
                notes
            }
        })
    } catch (error) {
        res.status(500).json({ error: 'Internel Server Error!' })
    }
}

const getNote = async (req, res) => {
    try {
        const id = req.params.id;
        const notes = await Note.findOne({ _id: id, user: req.user.id }).populate('folder');

        if (!notes) {
            return res.status(404).json({ error: 'Note Not Found!' })
        }

        res.json({ success: true, data: notes })
    } catch (error) {
        res.status(500).json({ error: 'Internel Server Error!' })
    }
}

const createNote = async (req, res) => {
    try {
        const { title, content } = req.body;
        const folder = req.params.id;
        const note = new Note({
            title,
            content,
            folder,
            user: req.user.id
        })
        await note.save();
        res.status(201).json({ success: true, data: note });
    } catch (error) {
        res.status(500).json({ error: 'Internel Server Error!' })
    }
}

const updateNote = async (req, res) => {
    try {
        const id = req.params.id;
        const note = await Note.findOne({ _id: id, user: req.user.id });

        if (!note) {
            return res.status(404).json({ error: 'Note Not Found!' });
        }

        const incomingStatus = req.body.status ?? note.status;

        if (req.body.isFavourite !== undefined && incomingStatus !== 'active') {
            return res.status(400).json({ error: 'Cannot favourite a note that is not active!' });
        }

        if (req.body.status && req.body.status !== 'active') {
            req.body.isFavourite = false;
        }

        const updatedNote = await Note.findOneAndUpdate(
            { _id: id, user: req.user.id },
            req.body,
            { runValidators: true, new: true }
        );

        res.status(200).json({ success: true, data: updatedNote });
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error!' });
    }
}

const deleteNote = async (req, res) => {
    try {
        const id = req.params.id;
        const note = await Note.findOne({ _id: id, user: req.user.id });

        if (!note) {
            return res.status(404).json({ error: 'Note Not Found!' })
        }

        await note.deleteOne();

        res.status(200).json({ success: true })
    } catch (error) {
        res.status(500).json({ error: 'Internel Server Error!' })
    }
}

const getAllNotes = async (req, res) => {
    try {
        const { search, archived, favorite, trash, recent } = req.query;
        const userId = req.user.id;
        let query = { user: userId };
        let folder = null;

        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } }
            ];
            folder = "Searched: " + search;
        }

        if (archived) {
            query.status = 'archived';
            folder = "Archived";
        }

        if (trash) {
            query.status = 'trash';
            folder = "Trash";
        }

        if (favorite) {
            query.isFavourite = true;
            folder = "Favorite";
        }

        if (recent) {
            query.status = { $ne: 'trash' };
        }

        const recentNotes = async (limit = 10) => {
            const results = await Note.find(query)
                .populate('folder')
                .sort({ createdAt: -1 })
                .limit(limit);

            const filtered = results.filter(
                note => note.folder && note.folder.status === "active"
            );

            if (filtered.length < 3 && results.length === limit) {
                return recentNotes(limit + 10);
            }

            return filtered.slice(0, 3);
        };

        let notes;

        if (recent) {
            notes = await recentNotes();
        } else if (search || favorite || archived) {
            notes = await Note.find(query).populate('folder');
            notes = notes.filter(
                note => note.folder && note.folder.status === "active"
            );
        } else {
            notes = await Note.find(query).populate('folder');
        }

        res.json({ success: true, data: { folder, notes } });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error!' });
    }
};

module.exports = {
    getAllNotesByFolder, getNote, createNote, updateNote, deleteNote, getAllNotes
}