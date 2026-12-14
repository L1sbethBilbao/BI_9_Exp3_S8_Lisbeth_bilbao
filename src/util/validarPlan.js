import { TRENES } from './trenes.js'

const TEXTO = /^[A-Za-zÁÉÍÓÚÜáéíóúüÑñ0-9 /,.-]{3,80}$/
const CATEGORIAS = ['cardio', 'fuerza', 'movilidad']

function enteroEnRango(valor, minimo, maximo) {
  const numero = Number(valor)
  return Number.isInteger(numero) && numero >= minimo && numero <= maximo
}

export function validarPlan(datos) {
  const errores = {}
  const titulo = String(datos.titulo ?? '').trim()
  const musculos = String(datos.musculos ?? '').trim()

  if (!TEXTO.test(titulo) || titulo.length > 60) {
    errores.titulo =
      'El nombre del ejercicio debe tener entre 3 y 60 caracteres.'
  }

  if (!TRENES.includes(datos.tren)) {
    errores.tren = 'Elige tren superior o tren inferior.'
  }

  if (!TEXTO.test(musculos)) {
    errores.musculos =
      'Indica los músculos que trabaja, entre 3 y 80 caracteres.'
  }

  if (!enteroEnRango(datos.duracionMinutos, 10, 180)) {
    errores.duracionMinutos = 'La duración debe ser un número entero entre 10 y 180.'
  }

  if (!CATEGORIAS.includes(datos.categoria)) {
    errores.categoria = 'Elige cardio, fuerza o movilidad.'
  }

  if (!enteroEnRango(datos.repeticiones, 1, 200)) {
    errores.repeticiones = 'Las repeticiones deben ser un entero entre 1 y 200.'
  }

  if (!enteroEnRango(datos.caloriasQuemadas, 1, 2000)) {
    errores.caloriasQuemadas = 'Las calorías deben ser un entero entre 1 y 2000.'
  }

  return {
    valido: Object.keys(errores).length === 0,
    errores,
    datosLimpios: {
      titulo,
      tren: datos.tren,
      musculos,
      duracionMinutos: Number(datos.duracionMinutos),
      categoria: datos.categoria,
      repeticiones: Number(datos.repeticiones),
      caloriasQuemadas: Number(datos.caloriasQuemadas),
      fecha: datos.fecha,
    },
  }
}

export const categoriasPlan = CATEGORIAS
