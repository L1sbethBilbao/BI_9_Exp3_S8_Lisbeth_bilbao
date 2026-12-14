import { apiUrl } from '../util/apiUrl.js'
import { leerMensajeError } from '../util/leerMensajeError.js'

async function pedirJson(endpoint, signal, respaldo) {
  try {
    const respuesta = await fetch(endpoint, { signal })

    if (!respuesta.ok) {
      throw new Error(await leerMensajeError(respuesta, respaldo))
    }

    return await respuesta.json()
  } catch (error) {
    if (error.name === 'AbortError') {
      throw error
    }

    if (error instanceof TypeError) {
      throw new Error(
        'No fue posible conectarse al servidor. Intenta más tarde.',
        { cause: error },
      )
    }

    throw error
  }
}

export async function obtenerEntrenamientos(tipoError = '', signal) {
  const endpoint = tipoError
    ? apiUrl(`api/entrenamientos?error=${tipoError}`)
    : apiUrl('api/entrenamientos')

  return pedirJson(
    endpoint,
    signal,
    'No fue posible obtener el listado de entrenamientos.',
  )
}

export async function obtenerEntrenamientoPorId(id, signal) {
  return pedirJson(
    apiUrl(`api/entrenamientos/${id}`),
    signal,
    `No se encontró el entrenamiento con id ${id}.`,
  )
}
