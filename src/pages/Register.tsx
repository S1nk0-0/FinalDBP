import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthController.tsx'
import './AuthForm.css'

function errorMessage(err: unknown): string {
  if (!axios.isAxiosError(err) || !err.response) {
    return 'Error de red (servidor no disponible o timeout)'
  }
  switch (err.response.status) {
    case 400:
      return '400 Bad Request (datos invalidos)'
    case 401:
      return '401 Unauthorized (jwt expirado o invalido)'
    case 403:
      return '403 Forbidden (no tienes permiso)'
    case 404:
      return '404 Not Found (no existe)'
    case 409:
      return '409 Conflict (dato duplicado)'
    case 422:
      return '422 Unprocessable Entity (datos invalidos)'
    case 500:
      return '500 Internal Server Error (error del servidor)'
    case 502:
      return '502 Bad Gateway (servidor no disponible)'
    case 503:
      return '503 Service Unavailable (servidor no disponible)'
    default:
      return `${err.response.status} ${err.response.statusText}`
  }
}

function Register() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      await register(username, email, password, fullName)
      navigate('/login')
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  return (
    <section id="login">
      <form className="login-form" onSubmit={handleSubmit}>
        <h1>crear cuenta</h1>

        {error && <p className="form-error">{error}</p>}

        <div className="field">
          <label htmlFor="fullName">nombre completo</label>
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
          <label htmlFor="username">usuario</label>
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
          <label htmlFor="email">email</label>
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
          <label htmlFor="password">contrasena</label>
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
          registrarme
        </button>

        <p className="register-link">
          si ya tienes cuenta: <Link to="/login">inicia sesion</Link>
        </p>
      </form>
    </section>
  )
}

export default Register
