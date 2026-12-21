import React, { useState } from 'react'

function UserProfileManagement() {
  const [user, setUser] = useState({ name: 'Bala', age: 22, city: 'Chennai' })
  const [name, setName] = useState('Bala')
  const [age, setAge] = useState('22')
  const [email, setEmail] = useState('')

  function updateAge() {
    if (age !== '' && Number(age) >= 0) {
      setUser(previous => ({ ...previous, age: Number(age) }))
    }
  }

  function updateBoth(event) {
    event.preventDefault()
    if (!name.trim() || age === '' || Number(age) < 0) return
    setUser(previous => ({ ...previous, name: name.trim(), age: Number(age) }))
  }

  function deleteCity() {
    setUser(previous => {
      const { city, ...remaining } = previous
      return remaining
    })
  }

  return (
    <main>
      <h1>User Profile Management</h1>
      <form onSubmit={event => {
        event.preventDefault()
        setUser(previous => ({ ...previous, email: email.trim() }))
      }}>
        <label>Email <input type="email" required value={email} onChange={event => setEmail(event.target.value)} /></label>{' '}
        <button>Add Email</button>
      </form>
      <form onSubmit={updateBoth}>
        <p>
          <label>Name <input required value={name} onChange={event => setName(event.target.value)} /></label>{' '}
          <button type="button" onClick={() => { if (name.trim()) setUser(previous => ({ ...previous, name: name.trim() })) }}>Update Name</button>
        </p>
        <p>
          <label>Age <input type="number" min="0" required value={age} onChange={event => setAge(event.target.value)} /></label>{' '}
          <button type="button" onClick={updateAge}>Update Age</button>
        </p>
        <button>Update Name and Age</button>
      </form>
      <p><button onClick={deleteCity}>Delete City</button></p>
      <h2>Current User</h2>
      <pre>{JSON.stringify(user, null, 2)}</pre>
    </main>
  )
}

export default UserProfileManagement
