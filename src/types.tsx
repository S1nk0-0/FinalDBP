export type CourseStatus = 'EN_CURSO' | 'APROBADO' | 'DESAPROBADO'

export interface Course {
  id: number
  name: string
  code: string
  credits: number
  grade: number
  status: CourseStatus
}
