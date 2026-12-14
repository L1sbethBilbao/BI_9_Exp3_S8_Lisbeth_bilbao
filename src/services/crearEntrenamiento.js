import { apiUrl } from '../util/apiUrl.js'
import { leerMensajeError } from '../util/leerMensajeError.js'

export async function crearEntrenamiento(plan, signal) {
  try {
    const respuesta = await fetch(apiUrl('api/entrenamientos'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(plan),
      signal,
    })

    if (!respuesta.ok) {
      throw new Error(
        await leerMensajeError(
          respuesta,
          'No fue posible registrar el plan de entrenamiento.',
        ),
      )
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
