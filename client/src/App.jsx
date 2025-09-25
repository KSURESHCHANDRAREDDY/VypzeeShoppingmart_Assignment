import React, { useEffect, useMemo, useState } from 'react'
import ItemForm from './components/ItemForm.jsx'
import ItemList from './components/ItemList.jsx'

const initialFilters = { query: '', category: 'All' }

export default function App() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState(null)
  const [filters, setFilters] = useState(initialFilters)

  async function fetchItems() {
    try {
      setLoading(true)
      const res = await fetch('/api/items')
      if (!res.ok) throw new Error('Failed to load items')
      const data = await res.json()
      setItems(data)
      setError('')
    } catch (err) {
      setError(err.message || 'Error loading items')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchItems()
  }, [])

  async function addItem(payload) {
    try {
      const res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      if (!res.ok) throw new Error('Failed to add item')
      const created = await res.json()
      setItems(prev => [created, ...prev])
    } catch (err) {
      alert(err.message || 'Error adding item')
    }
  }

  async function updateItem(id, payload) {
    try {
      const res = await fetch(`/api/items/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      if (!res.ok) throw new Error('Failed to update item')
      const updated = await res.json()
      setItems(prev => prev.map(i => (i.id === id ? updated : i)))
      setEditing(null)
    } catch (err) {
      alert(err.message || 'Error updating item')
    }
  }

  async function deleteItem(id) {
    if (!confirm('Delete this item?')) return
    try {
      const res = await fetch(`/api/items/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed to delete item')
      setItems(prev => prev.filter(i => i.id !== id))
    } catch (err) {
      alert(err.message || 'Error deleting item')
    }
  }

  const categories = useMemo(() => {
    const set = new Set(['All'])
    for (const i of items) set.add(i.category || 'General')
    return Array.from(set)
  }, [items])

  const filtered = useMemo(() => {
    const q = filters.query.toLowerCase()
    const cat = filters.category
    return items.filter(i => {
      const matchesQuery = [i.name, i.category, i.note].some(v => (v || '').toLowerCase().includes(q))
      const matchesCat = cat === 'All' || i.category === cat
      return matchesQuery && matchesCat
    })
  }, [items, filters])

  return (
    <div className="container">
      <header className="app-header">
        <h1>Shopping List</h1>
        <p className="subtitle">Add, edit, and track your shopping items.</p>
      </header>

      <section className="card">
        <h2 className="section-title">Add New Item</h2>
        <ItemForm onSubmit={addItem} />
      </section>

      <section className="card">
        <div className="list-header">
          <h2 className="section-title">Items</h2>
          <div className="filters">
            <input
              type="text"
              placeholder="Search..."
              value={filters.query}
              onChange={e => setFilters(f => ({ ...f, query: e.target.value }))}
            />
            <select
              value={filters.category}
              onChange={e => setFilters(f => ({ ...f, category: e.target.value }))}
            >
              {categories.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <button className="btn secondary" onClick={() => setFilters(initialFilters)}>Reset</button>
          </div>
        </div>

        {loading && <div className="info">Loading items...</div>}
        {error && <div className="error">{error}</div>}
        {!loading && !error && filtered.length === 0 && (
          <div className="empty">No items yet. Add your first item above!</div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <ItemList
            items={filtered}
            onEdit={setEditing}
            onDelete={deleteItem}
          />
        )}
      </section>

      {editing && (
        <div className="modal-backdrop" onClick={() => setEditing(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>Edit Item</h3>
            <ItemForm
              initial={editing}
              onSubmit={(payload) => updateItem(editing.id, payload)}
              onCancel={() => setEditing(null)}
            />
          </div>
        </div>
      )}

      <footer className="footer">Built with React + Express</footer>
    </div>
  )
}
