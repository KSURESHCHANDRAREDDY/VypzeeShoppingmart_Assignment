import React, { useEffect, useState } from 'react'

export default function ItemForm({ initial, onSubmit, onCancel }) {
  const [name, setName] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [category, setCategory] = useState('General')
  const [note, setNote] = useState('')

  useEffect(() => {
    if (initial) {
      setName(initial.name || '')
      setQuantity(initial.quantity || 1)
      setCategory(initial.category || 'General')
      setNote(initial.note || '')
    }
  }, [initial])

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim()) return alert('Please enter a name')
    onSubmit({ name: name.trim(), quantity, category: category.trim() || 'General', note: note.trim() })
    if (!initial) {
      setName('')
      setQuantity(1)
      setCategory('General')
      setNote('')
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="grid">
        <div className="field">
          <label>Name</label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="e.g. Apples"
            required
          />
        </div>
        <div className="field">
          <label>Quantity</label>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={e => setQuantity(Number(e.target.value))}
          />
        </div>
        <div className="field">
          <label>Category</label>
          <input
            type="text"
            value={category}
            onChange={e => setCategory(e.target.value)}
            placeholder="e.g. Produce"
          />
        </div>
        <div className="field">
          <label>Note</label>
          <input
            type="text"
            value={note}
            onChange={e => setNote(e.target.value)}
            placeholder="Optional"
          />
        </div>
      </div>
      <div className="actions">
        {onCancel && (
          <button type="button" className="btn secondary" onClick={onCancel}>Cancel</button>
        )}
        <button type="submit" className="btn primary">{initial ? 'Save Changes' : 'Add Item'}</button>
      </div>
    </form>
  )
}
