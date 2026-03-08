const express = require('express')
const router = express.Router()
const notes = require('../controllers/notesController')
const auth = require('../middleware/authMiddleware')

router.use(auth)

router.post('/', notes.createNote)
router.get('/', notes.getMyNotes)
router.get('/all', (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' })
  next()
}, notes.getAllNotes)
router.get('/:id', notes.getNoteById)
router.put('/:id', notes.updateNote)
router.delete('/:id', notes.deleteNote)

module.exports = router
