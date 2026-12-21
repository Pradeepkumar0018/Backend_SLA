import React, { useState } from 'react'

function FruitManagement() {
  const [fruits, setFruits] = useState(['Apple', 'Mango', 'Banana'])
  const [input, setInput] = useState('')
  const [editing, setEditing] = useState(null)

  function saveFruit(event) {
    event.preventDefault()
    const fruit = input.trim()
    if (!fruit) return
    if (editing === null) {
      setFruits(previous => [...previous, fruit])
    } else {
      setFruits(previous => previous.map((item, index) => index === editing ? fruit : item))
    }
    setInput('')
    setEditing(null)
  }

  function deleteFruit(index) {
    setFruits(previous => previous.filter((_, i) => i !== index))
    setEditing(null)
    setInput('')
  }

  return (
    <main>
      <h1>Fruit Management</h1>
      <form onSubmit={saveFruit}>
        <input aria-label="Fruit name" value={input} onChange={event => setInput(event.target.value)} />
        <button>{editing === null ? 'Add Fruit' : 'Save Fruit'}</button>
        {editing !== null && <button type="button" onClick={() => { setEditing(null); setInput('') }}>Cancel</button>}
      </form>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>
            {fruit}{' '}
            <button onClick={() => { setEditing(index); setInput(fruit) }}>Update</button>{' '}
            <button onClick={() => deleteFruit(index)}>Delete</button>
          </li>
        ))}
      </ul>
      <p>Total fruits: {fruits.length}</p>
    </main>
  )
}

export default FruitManagement
