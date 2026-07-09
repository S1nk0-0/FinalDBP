import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthController.tsx'
import './AuthForm.css'

function Register() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [error, setError] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      await register(username, email, password, fullName)
      navigate('/login')
    } catch {
      setError(true)
    }
  }

  return (
    <section id="login">
      <form className="login-form" onSubmit={handleSubmit}>
        <h1>Crear cuenta</h1>

        {error && (
          <p className="form-error">No se pudo crear la cuenta. Intenta de nuevo.</p>
        )}

        <div className="field">
          <label htmlFor="fullName">Nombre completo</label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="username">Usuario</label>
          <input
            id="username"
            type="text"
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>

        <button type="submit" className="submit">
          Registrarme
        </button>

        <p className="register-link">
          si ya tienes cuenta: <Link to="/login">Inicia sesión</Link>
        </p>
      </form>
    </section>
  )
}

export default Register
