import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { api } from '../api/axios'
import type { CourseStatus } from '../types.tsx'

const STATUS_LABEL: Record<CourseStatus, string> = {
  EN_CURSO: 'en curso',
  APROBADO: 'aprobado',
  DESAPROBADO: 'desaprobado',
}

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

function NewCourse() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [code, setCode] = useState('')
  const [credits, setCredits] = useState('')
  const [grade, setGrade] = useState('')
  const [status, setStatus] = useState<CourseStatus | ''>('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    try {
      await api.post('/courses', {
        name,
        code,
        credits: credits === '' ? undefined : Number(credits),
        grade: grade === '' ? undefined : Number(grade),
        status: status === '' ? undefined : status,
      })
      navigate('/dashboard')
    } catch (err) {
      setError(errorMessage(err))
      setSubmitting(false)
    }
  }

  return (
    <section className="mx-auto w-full max-w-md px-6 py-10">
      <h1 className="text-3xl font-semibold text-[var(--text-h)]"> NUEVO CURSO</h1>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
        {error && (
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        )}

        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-sm text-[var(--text-h)]">
            nombre
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-[var(--text-h)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="code" className="text-sm text-[var(--text-h)]">
            codigo
          </label>
          <input
            id="code"
            type="text"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            required
            className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-[var(--text-h)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="credits" className="text-sm text-[var(--text-h)]">
            creditos
          </label>
          <input
            id="credits"
            type="number"
            min={0}
            step={1}
            value={credits}
            onChange={(event) => setCredits(event.target.value)}
            className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-[var(--text-h)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="grade" className="text-sm text-[var(--text-h)]">
            nota
          </label>
          <input
            id="grade"
            type="number"
            min={0}
            max={20}
            step={0.1}
            value={grade}
            onChange={(event) => setGrade(event.target.value)}
            className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-[var(--text-h)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="status" className="text-sm text-[var(--text-h)]">
            estado
          </label>
          <select
            id="status"
            value={status}
            onChange={(event) => setStatus(event.target.value as CourseStatus | '')}
            className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-[var(--text-h)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          >
            <option value="">sin especificar</option>
            {(Object.keys(STATUS_LABEL) as CourseStatus[]).map((value) => (
              <option key={value} value={value}>
                {STATUS_LABEL[value]}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="mt-2 rounded-md bg-[var(--accent)] px-4 py-2.5 font-medium text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'guardando' : 'CREAR'}
        </button>
      </form>
    </section>
  )
}

export default NewCourse



