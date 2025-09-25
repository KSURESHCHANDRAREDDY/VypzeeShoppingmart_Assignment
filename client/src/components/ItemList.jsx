import React from 'react'

export default function ItemList({ items, onEdit, onDelete }) {
  return (
    <div className="table">
      <div className="table-row header">
        <div>Name</div>
        <div>Qty</div>
        <div>Category</div>
        <div>Note</div>
        <div className="right">Actions</div>
      </div>
      {items.map(item => (
        <div key={item.id} className="table-row">
          <div className="name"><strong>{item.name}</strong></div>
          <div>{item.quantity}</div>
          <div>{item.category}</div>
          <div className="note">{item.note}</div>
          <div className="right">
            <button className="btn small" onClick={() => onEdit(item)}>Edit</button>
            <button className="btn small danger" onClick={() => onDelete(item.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  )
}
