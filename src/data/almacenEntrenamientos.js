import detallesMock from './detallesMock.js'
import entrenamientosMock from './entrenamientosMock.js'

function clonarLista() {
  return entrenamientosMock.map((item) => ({ ...item }))
}

function clonarDetalles() {
  return Object.fromEntries(
    Object.entries(detallesMock).map(([id, detalle]) => [
      id,
      {
        ...detalle,
        ejercicios: detalle.ejercicios.map((ejercicio) => ({ ...ejercicio })),
      },
    ]),
  )
}

let entrenamientos = clonarLista()
let detalles = clonarDetalles()
let siguienteId = 16

export function listarEntrenamientos() {
  return entrenamientos.map((item) => ({ ...item }))
}

export function obtenerEntrenamiento(id) {
  const encontrado = entrenamientos.find((item) => String(item.id) === String(id))
  return encontrado ? { ...encontrado } : null
}

export function obtenerDetalle(id) {
  const detalle = detalles[String(id)]
  if (!detalle) {
    return null
  }

  return {
    ...detalle,
    ejercicios: detalle.ejercicios.map((ejercicio) => ({ ...ejercicio })),
  }
}

export function registrarEntrenamiento(plan) {
  const id = String(siguienteId)
  siguienteId += 1

  const entrenamiento = {
    id,
    titulo: plan.titulo,
    duracionMinutos: plan.duracionMinutos,
    categoria: plan.categoria,
    tren: plan.tren,
    musculos: plan.musculos,
    fecha: plan.fecha,
  }

  entrenamientos = [...entrenamientos, entrenamiento]
  detalles[id] = {
    id,
    caloriasQuemadas: plan.caloriasQuemadas,
    musculos: plan.musculos,
    ejercicios: [
      {
        id: `e-${id}-1`,
        nombre: plan.titulo,
        repeticiones: plan.repeticiones,
        musculos: plan.musculos,
      },
    ],
  }

  return { ...entrenamiento }
}

export function resetearAlmacen() {
  entrenamientos = clonarLista()
  detalles = clonarDetalles()
  siguienteId = 16
}
