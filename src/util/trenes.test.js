import { describe, expect, it } from 'vitest'
import entrenamientosMock from '../data/entrenamientosMock.js'
import { agruparPorTren, formatearTren } from './trenes.js'

describe('trenes', () => {
  it('separa el catálogo inicial en al menos 7 ejercicios por tren', () => {
    const grupos = agruparPorTren(entrenamientosMock)
    expect(grupos.superior.length).toBeGreaterThanOrEqual(7)
    expect(grupos.inferior.length).toBeGreaterThanOrEqual(7)
  })

  it('formatea el nombre visible del tren', () => {
    expect(formatearTren('superior')).toBe('Tren superior')
    expect(formatearTren('otro')).toBe('Tren no indicado')
  })
})
