import { useState } from 'react'
import './App.css'

const emptyUserData = { userName: '', userEmail: '', userAge: '' }

function App() {
  const [userData, setUserData] = useState({
    userName: '',
    userEmail: '',
    userAge: '',
  })
  const [arr, setArr] = useState([])

  const handleChange = (e) => {
    const { name, value } = e.target
    setUserData((prev) => ({ ...prev, [name]: value }))
  }

  const handleClick = (e) => {
    e.preventDefault()
    const obj = {
      id: Date.now(),
      userName: userData.userName,
      userEmail: userData.userEmail,
      userAge: userData.userAge,
    }
    setArr((prev) => [...prev, obj])
    setUserData(emptyUserData)
    alert('Successfully added task')
  }

  return (
    <main className="page">
      <section className="card">
        <h1>Create a record</h1>
        <p className="intro">Enter a name, email, and age to add a record to the list.</p>
        <form className="record-form" onSubmit={handleClick}>
          <label htmlFor="userName">Name</label>
          <input id="userName" type="text" name="userName" placeholder="Enter the name" value={userData.userName} onChange={handleChange} required />
          <label htmlFor="userEmail">Email</label>
          <input id="userEmail" type="email" name="userEmail" placeholder="name@example.com" value={userData.userEmail} onChange={handleChange} required />
          <label htmlFor="userAge">Age</label>
          <input id="userAge" type="number" name="userAge" placeholder="Enter the age" min="0" value={userData.userAge} onChange={handleChange} required />
          <button type="submit">Add Task</button>
        </form>
      </section>
      <section className="records" aria-live="polite">
        <div className="records-heading"><h2>Records</h2><span>{arr.length}</span></div>
        {arr.length === 0 ? (
          <p className="empty-state">No records yet. Add one using the form.</p>
        ) : (
          <ul className="record-list">
            {arr.map((record) => (
              <li className="record" key={record.id}>
                <div><h3>{record.userName}</h3><p>{record.userEmail}</p></div>
                <span className="age">Age {record.userAge}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

export default App


