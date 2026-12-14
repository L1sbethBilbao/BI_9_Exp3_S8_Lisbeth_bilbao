import { describe, expect, it } from 'vitest'
import { validarPlanPersonal } from './validarPlanPersonal.js'

describe('validarPlanPersonal', () => {
  it('acepta nombre y ejercicios elegidos', () => {
    const resultado = validarPlanPersonal({
      nombre: 'Camila',
      ids: ['1', '9'],
    })
    expect(resultado.valido).toBe(true)
    expect(resultado.datosLimpios.nombre).toBe('Camila')
  })

  it('rechaza nombre inválido y selección vacía', () => {
    const resultado = validarPlanPersonal({ nombre: 'A1', ids: [] })
    expect(resultado.valido).toBe(false)
    expect(resultado.errores.nombre).toBeTruthy()
    expect(resultado.errores.ids).toBeTruthy()
  })
})
