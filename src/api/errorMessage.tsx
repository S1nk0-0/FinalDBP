import axios from 'axios'

export function getErrorMessage(error: unknown): string {
  if (!axios.isAxiosError(error)) {
    return 'error inesperado'
  }

  if (!error.response) {
    return 'Error de red (servidor no disponible o timeout)'
  }

  switch (error.response.status) {
    case 400:
      return '400 Bad Request (datos invalidos)'
    case 401:
      return '401 Unauthorized (jwt expirado o invalido)'
    case 404:
      return '404 Not Found (no existe)'
    case 409:
      return '409 Conflict (dato duplicado)'
    case 500:
      return '500 Internal Server Error (error del servidor)'
    default:
      return `${error.response.status} ${error.response.statusText}`
  }
}
