import React, { useState, useEffect } from 'react'
import './NoteApp.css'
import { FaRegEdit } from "react-icons/fa"
import { MdDelete } from "react-icons/md"

const NoteApp = () => {
  const [notes, setNotes] = useState(() => {
    const stored = JSON.parse(localStorage.getItem('allNotes'))
    return stored ? stored : []
  })

  const [title, setTitle] = useState('')
  const [NoteContent, setNoteContent] = useState('')
  const [showModal, setShowModal] = useState({
    active: false,
    content: '',
    type: ''
  })

  const triggerModal = (content, type) => {
    setShowModal({ active: true, content, type })
  }

  const AddNote = (e) => {
    e.preventDefault()
    if (title === '' && NoteContent === '') return
    const newNote = [...notes, { id: Date.now(), title, NoteContent }]
    setNotes(newNote)
    setNoteContent('')
    setTitle('')
    triggerModal('Note added successfully.', 'add')
  }

  useEffect(() => {
    localStorage.setItem('allNotes', JSON.stringify(notes))
  }, [notes])

  useEffect(() => {
    if (!showModal.active) return
    const timer = setTimeout(() => {
      setShowModal(m => ({ ...m, active: false }))
    }, 2000)
    return () => clearTimeout(timer)
  }, [showModal.active, showModal.content])

  const handleDelete = (id) => {
    setNotes(notes.filter(n => n.id !== id))
    triggerModal('Note deleted.', 'del')
  }

  const handleEdit = (id) => {
    const note = notes.find(n => n.id === id)
    setNoteContent(note.NoteContent)
    setTitle(note.title)
    setNotes(notes.filter(n => n.id !== id))
    triggerModal('Editing note — make your changes above.', 'add')
  }

  return (
    <div className="note-app">
      <h1>My Notes</h1>

      {showModal.active && (
        <div className={`modal ${showModal.type}`}>{showModal.content}</div>
      )}

      <form onSubmit={AddNote}>
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Note title"
        />
        <textarea
          rows={6}
          value={NoteContent}
          placeholder="Write your note here…"
          onChange={e => setNoteContent(e.target.value)}
        />
        <input type="submit" value="Add Note" id="btn" />
      </form>

      <div className="notes-grid">
        {notes.length === 0 ? (
          <div className="empty-state">
            <span>📝</span>
            No notes yet — add one above!
          </div>
        ) : (
          notes.map(({ id, title, NoteContent }) => (
            <article key={id}>
              <p>{title}</p>
              <p>{NoteContent}</p>
              <div>
                <button onClick={() => handleEdit(id)}>
                  <FaRegEdit /> Edit
                </button>
                <button onClick={() => handleDelete(id)}>
                  <MdDelete /> Delete
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  )
}

export default NoteApp