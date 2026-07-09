import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api } from '../api/axios'
import type { Course, CourseStatus } from '../types.tsx'

const STATUS_LABEL: Record<CourseStatus, string> = {
  EN_CURSO: 'En curso',
  APROBADO: 'Aprobado',
  DESAPROBADO: 'Desaprobado',
}

function CourseDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [code, setCode] = useState('')
  const [credits, setCredits] = useState('')
  const [grade, setGrade] = useState('')
  const [status, setStatus] = useState<CourseStatus | ''>('')
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(false)

  useEffect(() => {
    let cancelled = false

    api
      .get<Course>(`/courses/${id}`)
      .then((response) => {
        if (cancelled) return
        const course = response.data
        setName(course.name)
        setCode(course.code)
        setCredits(course.credits == null ? '' : String(course.credits))
        setGrade(course.grade == null ? '' : String(course.grade))
        setStatus(course.status ?? '')
      })
      .catch(() => {
        if (!cancelled) setLoadError(true)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [id])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    try {
      await api.put(`/courses/${id}`, {
        name,
        code,
        credits: credits === '' ? undefined : Number(credits),
        grade: grade === '' ? undefined : Number(grade),
        status: status === '' ? undefined : status,
      })
      navigate('/dashboard')
    } catch {
      setSubmitError(true)
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <section className="mx-auto w-full max-w-md px-6 py-10">
        <p className="text-center text-[var(--text)]">Cargando curso...</p>
      </section>
    )
  }

  if (loadError) {
    return (
      <section className="mx-auto w-full max-w-md px-6 py-10">
        <p className="text-center text-red-600 dark:text-red-400">
          No se pudo cargar el curso.
        </p>
      </section>
    )
  }

  return (
    <section className="mx-auto w-full max-w-md px-6 py-10">
      <h1 className="text-3xl font-semibold text-[var(--text-h)]">Editar curso</h1>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
        {submitError && (
          <p className="text-sm text-red-600 dark:text-red-400">
            No se pudo actualizar el curso. Intenta de nuevo.
          </p>
        )}

        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-sm text-[var(--text-h)]">
            Nombre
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
            Código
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
            Créditos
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
            Nota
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
            Estado
          </label>
          <select
            id="status"
            value={status}
            onChange={(event) => setStatus(event.target.value as CourseStatus | '')}
            className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-[var(--text-h)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          >
            <option value="">Sin especificar</option>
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
          className="mt-2 rounded-md border-2 border-transparent bg-[var(--accent-bg)] px-4 py-2.5 font-medium text-[var(--accent)] transition-colors hover:border-[var(--accent-border)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Guardando...' : 'Guardar cambios'}
        </button>
      </form>
    </section>
  )
}

export default CourseDetails
