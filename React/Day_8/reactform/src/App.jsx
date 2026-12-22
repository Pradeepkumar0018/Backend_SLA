import React, { useState } from 'react'

const App = () => {
  const [name, setName] = useState('')
  const [mail, setMail] = useState('')
  const [age, setAge] = useState('')
  const [users, setUsers] = useState([])
  const [editIndex, setEditIndex] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()

    const user = { name, mail, age }

    if (editIndex === null) {
      setUsers([...users, user])
    } else {
      setUsers(users.map((item, index) =>
        index === editIndex ? user : item
      ))
    }

    setName('')
    setMail('')
    setAge('')
    setEditIndex(null)
  }

  const editUser = (index) => {
    setName(users[index].name)
    setMail(users[index].mail)
    setAge(users[index].age)
    setEditIndex(index)
  }

  const deleteUser = (index) => {
    setUsers(users.filter((item, i) => i !== index))
    setName('')
    setMail('')
    setAge('')
    setEditIndex(null)
  }

  return (
    <div>
      <h1>User Form</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input 
          type="email"
          placeholder="Mail"
          value={mail}
          onChange={(e) => setMail(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Age"
          min="0"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />

        <button type="submit">
          {editIndex === null ? 'Add' : 'Update'}
        </button>
      </form>

      <h2>User List</h2>

      {users.map((user, index) => (
        <div key={index}>
          <p>Name: {user.name}</p>
          <p>Mail: {user.mail}</p>
          <p>Age: {user.age}</p>

          <button onClick={() => editUser(index)}>Edit</button>
          <button onClick={() => deleteUser(index)}>Delete</button>
          <hr />
        </div>
      ))}
    </div>
  )
}

export default App