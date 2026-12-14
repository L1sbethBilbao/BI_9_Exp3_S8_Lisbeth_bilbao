import { describe, expect, it } from 'vitest'
import {
  formatearCalorias,
  formatearCategoria,
  formatearDuracion,
  formatearFecha,
} from './formato.js'

describe('formato', () => {
  it('formatea duración, calorías y categoría', () => {
    expect(formatearDuracion(30)).toBe('30 min')
    expect(formatearCalorias(320)).toBe('320 kcal')
    expect(formatearCategoria('cardio')).toBe('cardio')
  })

  it('usa respaldos cuando los valores no son válidos', () => {
    expect(formatearDuracion('x')).toBe('Duración no disponible')
    expect(formatearCalorias(-1)).toBe('Calorías no disponibles')
    expect(formatearCategoria('')).toBe('Sin categoría')
  })

  it('formatea una fecha ISO y respalda valores inválidos', () => {
    expect(formatearFecha('2026-12-08')).toMatch(/2026/)
    expect(formatearFecha('')).toBe('Fecha no disponible')
    expect(formatearFecha('no-es-fecha')).toBe('Fecha no disponible')
  })
})
