import { describe, expect, it } from 'vitest'
import entrenamientosMock from '../data/entrenamientosMock.js'
import {
  ordenarPorCategoria,
  ordenarPorDuracion,
  ordenarPorFecha,
  ordenarPorTitulo,
} from './ordenar.js'

describe('ordenar', () => {
  it('ordena por título, duración, categoría y fecha sin mutar el original', () => {
    const original = [...entrenamientosMock]
    const porTitulo = ordenarPorTitulo(entrenamientosMock)
    const porDuracion = ordenarPorDuracion(entrenamientosMock)
    const porCategoria = ordenarPorCategoria(entrenamientosMock)
    const porFecha = ordenarPorFecha(entrenamientosMock)

    expect(porTitulo[0].titulo).toBe('Curl de bíceps')
    expect(porDuracion[0].duracionMinutos).toBe(10)
    expect(porCategoria[0].categoria).toBe('fuerza')
    expect(porFecha[0].fecha).toBe('2026-12-13')
    expect(entrenamientosMock).toEqual(original)
  })
})
