import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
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
  EN_CURSO: 'En curso',
  APROBADO: 'Aprobado',
  DESAPROBADO: 'Desaprobado',
}

const STATUS_BADGE_CLASSES: Record<CourseStatus, string> = {
  EN_CURSO: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300',
  APROBADO: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300',
  DESAPROBADO: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300',
}

const PAGE_SIZE = 10

function Dashboard() {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const [page, setPage] = useState(0)
  const [courses, setCourses] = useState<Course[]>([])
  const [totalPages, setTotalPages] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelled = false

    api
      .get<PageCourseResponse>('/courses', { params: { page, size: PAGE_SIZE } })
      .then((response) => {
        if (cancelled) return
        setCourses(response.data.content)
        setTotalPages(response.data.totalPages)
        setError(false)
      })
      .catch(() => {
        if (!cancelled) setError(true)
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
        <h1 className="text-3xl font-semibold text-[var(--text-h)]">Mis cursos</h1>
        <div className="flex items-center gap-3">
          <Link
            to="/courses/new"
            className="rounded-md border-2 border-transparent bg-[var(--accent-bg)] px-4 py-2 text-sm font-medium text-[var(--accent)] transition-colors hover:border-[var(--accent-border)]"
          >
            Agregar curso
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-md border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--text-h)] transition-colors hover:border-[var(--accent-border)]"
          >
            Cerrar sesión
          </button>
        </div>
      </div>

      {loading && (
        <p className="mt-8 text-center text-[var(--text)]">Cargando cursos...</p>
      )}

      {!loading && error && (
        <p className="mt-8 text-center text-red-600 dark:text-red-400">
          No se pudieron cargar los cursos. Intenta de nuevo más tarde.
        </p>
      )}

      {!loading && !error && courses.length === 0 && (
        <p className="mt-8 text-center text-[var(--text)]">
          Aún no tienes cursos registrados.
        </p>
      )}

      {!loading && !error && courses.length > 0 && (
        <>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <Link
                key={course.id}
                to={`/courses/${course.id}`}
                className="flex flex-col gap-3 rounded-lg border border-[var(--border)] p-4 transition-colors hover:border-[var(--accent-border)]"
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
                    <dt className="font-medium">Codigo:</dt>
                    <dd>{course.code}</dd>
                  </div>
                  <div className="flex gap-1">
                    <dt className="font-medium">Creditos:</dt>
                    <dd>{course.credits}</dd>
                  </div>
                  <div className="flex gap-1">
                    <dt className="font-medium">Nota:</dt>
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
              Previous
            </button>
            <span className="text-sm text-[var(--text)]">
              Página {totalPages === 0 ? 0 : page + 1} de {totalPages}
            </span>
            <button
              type="button"
              onClick={() => goToPage(page + 1)}
              disabled={page + 1 >= totalPages}
              className="rounded-md border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--text-h)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </>
      )}
    </section>
  )
}

export default Dashboard
