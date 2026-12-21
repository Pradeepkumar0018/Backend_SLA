import React, { useState } from 'react'

const initialNumbers = [10, 20, 30, 40, 50]

function NumberManagement() {
  const [numbers, setNumbers] = useState(initialNumbers)
  const [input, setInput] = useState('')
  const [editing, setEditing] = useState(null)

  function saveNumber(event) {
    event.preventDefault()
    const number = Number(input)
    if (!input.trim() || !Number.isFinite(number)) return
    if (editing === null) {
      setNumbers(previous => [...previous, number])
    } else {
      setNumbers(previous => previous.map((item, index) => index === editing ? number : item))
    }
    setInput('')
    setEditing(null)
  }

  function clearEditing() {
    setEditing(null)
    setInput('')
  }

  return (
    <main>
      <h1>Number Management</h1>
      <form onSubmit={saveNumber}>
        <input type="number" step="any" aria-label="Number" value={input} onChange={event => setInput(event.target.value)} />
        <button>{editing === null ? 'Add Number' : 'Save Number'}</button>
        {editing !== null && <button type="button" onClick={clearEditing}>Cancel</button>}
      </form>
      <p>
        <button onClick={() => setNumbers(previous => previous.map(number => number + 10))}>Increase All by 10</button>{' '}
        <button onClick={() => { setNumbers(previous => previous.filter(number => number % 2 !== 0)); clearEditing() }}>Delete All Even</button>{' '}
        <button onClick={() => { setNumbers([...initialNumbers]); clearEditing() }}>Reset</button>
      </p>
      <ul>
        {numbers.map((number, index) => (
          <li key={index}>{number}{' '}
            <button onClick={() => { setEditing(index); setInput(String(number)) }}>Update</button>
          </li>
        ))}
      </ul>
      <p>Sum: {numbers.reduce((sum, number) => sum + number, 0)}</p>
    </main>
  )
}

export default NumberManagement
