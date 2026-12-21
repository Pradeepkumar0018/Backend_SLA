import React, { useState } from 'react'

function FormHandlingProcess() {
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
    setInput('')
    setEditing(null)
  }

  return (
    <main>
      <h1>Form Handling Process</h1>
      <form onSubmit={saveFruit}>
        <label htmlFor="fruit">Fruit</label>{' '}
        <input id="fruit" value={input} onChange={event => setInput(event.target.value)} />{' '}
        <button>{editing === null ? 'Add' : 'Update'}</button>
      </form>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>
            {fruit}{' '}
            <button onClick={() => { setInput(fruit); setEditing(index) }}>Edit</button>{' '}
            <button onClick={() => deleteFruit(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default FormHandlingProcess
