import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { api } from '../api/axios'
import { useAuth } from '../context/AuthController.tsx'
import type { Course, CourseStatus } from '../types.tsx'

interface PageCourseResponse {
  content: Course[]
  number: number
  totalPages: number
  first: boolean
  last: boolean
}

const STATUS_LABEL: Record<CourseStatus, string> = {
  EN_CURSO: 'en curso',
  APROBADO: 'aprobado',
  DESAPROBADO: 'desaprobado',
}

const STATUS_BADGE_CLASSES: Record<CourseStatus, string> = {
  EN_CURSO: 'bg-yellow-500 text-white',
  APROBADO: 'bg-green-600 text-white',
  DESAPROBADO: 'bg-red-600 text-white',
}

const PAGE_SIZE = 10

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

function Dashboard() {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const [page, setPage] = useState(0)
  const [courses, setCourses] = useState<Course[]>([])
  const [totalPages, setTotalPages] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    api
      .get<PageCourseResponse>('/courses', { params: { page, size: PAGE_SIZE } })
      .then((response) => {
        if (cancelled) return
        setCourses(response.data.content)
        setTotalPages(response.data.totalPages)
        setError('')
      })
      .catch((err) => {
        if (!cancelled) setError(errorMessage(err))
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [page])

  function goToPage(next: number) {
    setLoading(true)
    setPage(next)
  }

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-10">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold text-[var(--text-h)]">CURSOS</h1>
        <div className="flex items-center gap-3">
          <Link
            to="/courses/new"
            className="rounded-md border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--text-h)]"
          >
            Agregar un curso
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-md border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--text-h)]"
          >
            cerrar sesion
          </button>
        </div>
      </div>

      {loading && (
        <p className="mt-8 text-center text-[var(--text)]">cargando cursos</p>
      )}

      {!loading && error && (
        <p className="mt-8 text-center text-red-600 dark:text-red-400">
          {error}
        </p>
      )}

      {!loading && !error && courses.length === 0 && (
        <p className="mt-8 text-center text-[var(--text)]">
         No tienes cursos registrados
        </p>
      )}

      {!loading && !error && courses.length > 0 && (
        <>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <Link
                key={course.id}
                to={`/courses/${course.id}`}
                className="flex flex-col gap-3 rounded-lg border border-[var(--border)] p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-lg font-medium text-[var(--text-h)]">
                    {course.name}
                  </h2>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_BADGE_CLASSES[course.status]}`}
                  >
                    {STATUS_LABEL[course.status]}
                  </span>
                </div>
                <dl className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-[var(--text)]">
                  <div className="flex gap-1">
                    <dt className="font-medium">codigo</dt>
                    <dd>{course.code}</dd>
                  </div>
                  <div className="flex gap-1">
                    <dt className="font-medium">creditos</dt>
                    <dd>{course.credits}</dd>
                  </div>
                  <div className="flex gap-1">
                    <dt className="font-medium">nota</dt>
                    <dd>{course.grade}</dd>
                  </div>
                </dl>
              </Link>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => goToPage(page - 1)}
              disabled={page === 0}
              className="rounded-md border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--text-h)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              previous
            </button>
            <span className="text-sm text-[var(--text)]">
              Pagina {totalPages === 0 ? 0 : page + 1} de {totalPages}
            </span>
            <button
              type="button"
              onClick={() => goToPage(page + 1)}
              disabled={page + 1 >= totalPages}
              className="rounded-md border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--text-h)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              next
            </button>
          </div>
        </>
      )}
    </section>
  )
}

export default Dashboard
