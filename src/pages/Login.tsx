import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthController.tsx'
import './AuthForm.css'

function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      await login(username, password)
      navigate('/dashboard')
    } catch {
      setError(true)
    }
  }

  return (
    <section id="login">
      <form className="login-form" onSubmit={handleSubmit}>
        <h1>iniciar sesion</h1>

        {error && (
          <p className="form-error">usuario o contrasena incorrectos</p>
        )}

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
          <label htmlFor="password">contrasena</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>

        <button type="submit" className="submit">
          Iniciar sesion
        </button>

        <p className="register-link">
          para registrarte: <Link to="/register">registrate</Link>
        </p>
      </form>
    </section>
  )
}

export default Login
