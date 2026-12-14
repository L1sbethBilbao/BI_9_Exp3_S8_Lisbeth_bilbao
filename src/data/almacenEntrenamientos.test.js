import { describe, expect, it } from 'vitest'
import {
  listarEntrenamientos,
  obtenerDetalle,
  registrarEntrenamiento,
  resetearAlmacen,
} from './almacenEntrenamientos.js'

describe('almacenEntrenamientos', () => {
  it('registra un ejercicio y lo deja disponible en lista y detalle', () => {
    const creado = registrarEntrenamiento({
      titulo: 'Press inclinado',
      tren: 'superior',
      musculos: 'Pecho y hombros',
      duracionMinutos: 20,
      categoria: 'fuerza',
      repeticiones: 10,
      caloriasQuemadas: 90,
      fecha: '2026-12-13',
    })

    expect(creado.id).toBe('16')
    expect(creado.tren).toBe('superior')
    expect(listarEntrenamientos().some((item) => item.id === '16')).toBe(true)
    expect(obtenerDetalle('16').ejercicios[0].nombre).toBe('Press inclinado')
  })

  it('vuelve al catálogo inicial al resetear', () => {
    registrarEntrenamiento({
      titulo: 'Fondos en banco',
      tren: 'superior',
      musculos: 'Tríceps',
      duracionMinutos: 15,
      categoria: 'fuerza',
      repeticiones: 10,
      caloriasQuemadas: 40,
      fecha: '2026-12-13',
    })

    resetearAlmacen()
    expect(listarEntrenamientos()).toHaveLength(15)
    expect(obtenerDetalle('16')).toBeNull()
  })
})
