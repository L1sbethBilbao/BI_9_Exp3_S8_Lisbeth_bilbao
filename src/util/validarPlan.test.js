import { describe, expect, it } from 'vitest'
import { validarPlan } from './validarPlan.js'

const planValido = {
  titulo: 'Press inclinado',
  tren: 'superior',
  musculos: 'Pecho y hombros',
  duracionMinutos: '25',
  categoria: 'fuerza',
  repeticiones: '8',
  caloriasQuemadas: '180',
  fecha: '2026-12-13',
}

describe('validarPlan', () => {
  it('acepta un plan completo', () => {
    const resultado = validarPlan(planValido)
    expect(resultado.valido).toBe(true)
    expect(resultado.datosLimpios.duracionMinutos).toBe(25)
    expect(resultado.datosLimpios.titulo).toBe('Press inclinado')
  })

  it('rechaza nombre vacío o tren inválido', () => {
    expect(validarPlan({ ...planValido, titulo: '  ' }).errores.titulo).toMatch(
      /nombre del ejercicio/i,
    )
    expect(validarPlan({ ...planValido, tren: 'medio' }).errores.tren).toMatch(
      /tren superior/i,
    )
  })

  it('rechaza duración y calorías fuera de rango', () => {
    const resultado = validarPlan({
      ...planValido,
      duracionMinutos: '5',
      caloriasQuemadas: '0',
    })
    expect(resultado.valido).toBe(false)
    expect(resultado.errores.duracionMinutos).toMatch(/10 y 180/)
    expect(resultado.errores.caloriasQuemadas).toMatch(/1 y 2000/)
  })

  it('rechaza categoría desconocida y músculos cortos', () => {
    const resultado = validarPlan({
      ...planValido,
      categoria: 'yoga',
      musculos: 'ab',
      repeticiones: '1.5',
    })
    expect(resultado.errores.categoria).toMatch(/cardio/)
    expect(resultado.errores.musculos).toBeTruthy()
    expect(resultado.errores.repeticiones).toBeTruthy()
  })
})
