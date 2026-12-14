import { describe, expect, it } from 'vitest'
import { calcularTotalesPlan } from './calcularTotalesPlan.js'

describe('calcularTotalesPlan', () => {
  it('suma calorías y minutos del plan', () => {
    expect(
      calcularTotalesPlan([
        { caloriasQuemadas: 140, duracionMinutos: 20 },
        { caloriasQuemadas: 160, duracionMinutos: 20 },
      ]),
    ).toEqual({ calorias: 300, minutos: 40 })
  })
})
