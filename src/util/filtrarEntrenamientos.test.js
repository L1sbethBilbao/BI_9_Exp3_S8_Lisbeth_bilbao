import { describe, expect, it } from 'vitest'
import entrenamientosMock from '../data/entrenamientosMock.js'
import { filtrarEntrenamientos } from './filtrarEntrenamientos.js'

describe('filtrarEntrenamientos', () => {
  it('filtra por búsqueda de título, músculo o categoría', () => {
    const porTitulo = filtrarEntrenamientos(entrenamientosMock, {
      busqueda: 'Sentadilla',
    })
    const porMusculo = filtrarEntrenamientos(entrenamientosMock, {
      busqueda: 'pantorrillas',
    })

    expect(porTitulo).toHaveLength(1)
    expect(porMusculo[0].titulo).toBe('Elevación de talones')
  })

  it('combina categoría seleccionada con la búsqueda', () => {
    const resultado = filtrarEntrenamientos(entrenamientosMock, {
      busqueda: 'plancha',
      categoria: 'movilidad',
    })

    expect(resultado).toHaveLength(1)
    expect(resultado[0].titulo).toBe('Plancha abdominal')
  })
})
