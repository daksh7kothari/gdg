const pool = require("../db/database")

exports.createNote = async (req, res) => {
  const { title, content } = req.body
  const userId = req.user.id
  if (!title) return res.status(400).json({ error: 'Title is required' })

  try {
    const note = await pool.query(
      "INSERT INTO notes (title, content, user_id) VALUES ($1,$2,$3) RETURNING *",
      [title, content || null, userId]
    )
    res.status(201).json(note.rows[0])
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
}

exports.getMyNotes = async (req, res) => {
  const userId = req.user.id
  try {
    const notes = await pool.query('SELECT * FROM notes WHERE user_id=$1 ORDER BY created_at DESC', [userId])
    res.json(notes.rows)
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
}

exports.getAllNotes = async (req, res) => {
  try {
    const notes = await pool.query('SELECT * FROM notes ORDER BY created_at DESC')
    res.json(notes.rows)
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
}

exports.getNoteById = async (req, res) => {
  const { id } = req.params
  try {
    const q = await pool.query('SELECT * FROM notes WHERE id=$1', [id])
    const note = q.rows[0]
    if (!note) return res.status(404).json({ error: 'Note not found' })

    // ownership check
    if (req.user.role !== 'admin' && note.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Forbidden' })
    }

    res.json(note)
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
}

exports.updateNote = async (req, res) => {
  const { id } = req.params
  const { title, content } = req.body
  try {
    const q = await pool.query('SELECT * FROM notes WHERE id=$1', [id])
    const note = q.rows[0]
    if (!note) return res.status(404).json({ error: 'Note not found' })
    if (req.user.role !== 'admin' && note.user_id !== req.user.id) return res.status(403).json({ error: 'Forbidden' })

    const updated = await pool.query(
      'UPDATE notes SET title=$1, content=$2, updated_at = CURRENT_TIMESTAMP WHERE id=$3 RETURNING *',
      [title || note.title, content || note.content, id]
    )
    res.json(updated.rows[0])
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
}

exports.deleteNote = async (req, res) => {
  const { id } = req.params
  try {
    const q = await pool.query('SELECT * FROM notes WHERE id=$1', [id])
    const note = q.rows[0]
    if (!note) return res.status(404).json({ error: 'Note not found' })
    if (req.user.role !== 'admin' && note.user_id !== req.user.id) return res.status(403).json({ error: 'Forbidden' })

    await pool.query('DELETE FROM notes WHERE id=$1', [id])
    res.status(204).send()
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
}
