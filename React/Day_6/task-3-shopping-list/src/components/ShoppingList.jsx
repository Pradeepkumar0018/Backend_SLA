import React, { useState } from 'react'

function ShoppingList() {
  const [products, setProducts] = useState(['Milk', 'Rice', 'Bread'])
  const [input, setInput] = useState('')
  const [editing, setEditing] = useState(null)
  const [message, setMessage] = useState('')

  function saveProducts(event) {
    event.preventDefault()
    const names = input.split(',').map(name => name.trim()).filter(Boolean)
    if (!names.length) return
    if (editing !== null && names.length !== 1) {
      setMessage('Enter one product to edit.')
      return
    }
    const existing = products.filter((_, index) => index !== editing).map(name => name.toLowerCase())
    const unique = []
    for (const name of names) {
      if (existing.includes(name.toLowerCase())) {
        setMessage('Duplicate products are not allowed.')
        return
      }
      existing.push(name.toLowerCase())
      unique.push(name)
    }
    if (editing === null) {
      setProducts(previous => [...previous, ...unique])
    } else {
      setProducts(previous => previous.map((product, index) => index === editing ? unique[0] : product))
    }
    resetInput()
  }

  function resetInput() {
    setInput('')
    setEditing(null)
    setMessage('')
  }

  return (
    <main>
      <h1>Shopping List</h1>
      <form onSubmit={saveProducts}>
        <input aria-label="Products" placeholder="Milk, Rice, Bread" value={input} onChange={event => setInput(event.target.value)} />
        <button>{editing === null ? 'Add Products' : 'Save Product'}</button>
        {editing !== null && <button type="button" onClick={resetInput}>Cancel</button>}
      </form>
      <p>Use commas to add multiple products.</p>
      {message && <p role="alert">{message}</p>}
      <ul>
        {products.map((product, index) => (
          <li key={index}>{product}{' '}
            <button onClick={() => { setEditing(index); setInput(product); setMessage('') }}>Edit</button>{' '}
            <button onClick={() => { setProducts(previous => previous.filter((_, i) => i !== index)); resetInput() }}>Delete</button>
          </li>
        ))}
      </ul>
      <button onClick={() => { setProducts(previous => [...previous].sort((a, b) => a.localeCompare(b))); resetInput() }}>Sort Alphabetically</button>{' '}
      <button onClick={() => { setProducts([]); resetInput() }}>Clear List</button>
    </main>
  )
}

export default ShoppingList
