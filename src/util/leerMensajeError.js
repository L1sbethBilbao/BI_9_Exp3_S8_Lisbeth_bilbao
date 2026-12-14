export async function leerMensajeError(respuesta, respaldo) {
  try {
    const cuerpo = await respuesta.json()
    if (cuerpo?.mensaje) {
      return cuerpo.mensaje
    }
    if (cuerpo?.message) {
      return cuerpo.message
    }
  } catch {
    // Si el cuerpo no es JSON, se usa el respaldo.
  }

  return respaldo ?? `Error ${respuesta.status} al consultar el servidor.`
}
