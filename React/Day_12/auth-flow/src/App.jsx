import { useEffect, useState } from 'react'
import { Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import './App.css'

const emptyForm = { userName: '', userEmail: '', userPassword: '' }

function readUsers() {
  return JSON.parse(localStorage.getItem('users') || '[]')
}

function Register() {
  const [userData, setUserData] = useState(emptyForm)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleChange(e) {
    setUserData({ ...userData, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    const users = readUsers()

    if (users.some((user) => user.userEmail === userData.userEmail)) {
      setError('An account with this email already exists.')
      return
    }

    localStorage.setItem('users', JSON.stringify([...users, userData]))
    setUserData(emptyForm)
    navigate('/login', { state: { registered: true } })
  }

  return (
    <AuthCard title="Create an account" subtitle="Register to get started.">
      <form onSubmit={handleSubmit}>
        <Field label="Name" name="userName" value={userData.userName} onChange={handleChange} placeholder="Your name" />
        <Field label="Email" name="userEmail" type="email" value={userData.userEmail} onChange={handleChange} placeholder="you@example.com" />
        <Field label="Password" name="userPassword" type="password" value={userData.userPassword} onChange={handleChange} placeholder="Create a password" />
        {error && <p className="error">{error}</p>}
        <button type="submit">Register</button>
      </form>
      <p className="switch">Already registered? <Link to="/login">Log in</Link></p>
    </AuthCard>
  )
}

function Login() {
  const [userData, setUserData] = useState({ userEmail: '', userPassword: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleChange(e) {
    setUserData({ ...userData, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    const data = readUsers()
    const found = data.find((item) => item.userEmail === userData.userEmail && item.userPassword === userData.userPassword)

    if (found) {
      localStorage.setItem('loggedInUserEmail', found.userEmail)
      navigate('/dashboard')
    } else {
      setError('Email or password is incorrect.')
    }
  }

  return (
    <AuthCard title="Welcome back" subtitle="Log in with your registered account.">
      <form onSubmit={handleSubmit}>
        <Field label="Email" name="userEmail" type="email" value={userData.userEmail} onChange={handleChange} placeholder="you@example.com" />
        <Field label="Password" name="userPassword" type="password" value={userData.userPassword} onChange={handleChange} placeholder="Your password" />
        {error && <p className="error">{error}</p>}
        <button type="submit">Log in</button>
      </form>
      <p className="switch">Need an account? <Link to="/register">Register</Link></p>
    </AuthCard>
  )
}

function Dashboard() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const email = localStorage.getItem('loggedInUserEmail')
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    setUser(users.find((item) => item.userEmail === email) || null)
    setLoading(false)
  }, [])

  if (loading) return <p>Loading...</p>
  if (!user) return <Navigate to="/login" replace />

  function logOut() {
    localStorage.removeItem('loggedInUserEmail')
  }

  return (
    <section className="card dashboard">
      <p className="eyebrow">DASHBOARD</p>
      <h1>Hello, {user.userName}</h1>
      <p className="subtitle">You are logged in with {user.userEmail}.</p>
      <Link className="button-link" to="/login" onClick={logOut}>Log out</Link>
    </section>
  )
}

function AuthCard({ title, subtitle, children }) {
  return (
    <section className="card">
      <p className="eyebrow">ACCOUNT</p>
      <h1>{title}</h1>
      <p className="subtitle">{subtitle}</p>
      {children}
    </section>
  )
}

function Field({ label, name, type = 'text', value, onChange, placeholder }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} required />
    </label>
  )
}

export default function App() {
  return (
    <main className="page">
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </main>
  )
}

