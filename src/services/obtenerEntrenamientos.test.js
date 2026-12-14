import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  obtenerEntrenamientoPorId,
  obtenerEntrenamientos,
} from './obtenerEntrenamientos.js'

describe('obtenerEntrenamientos (MSW)', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('devuelve el listado REST', async () => {
    const datos = await obtenerEntrenamientos()
    expect(datos.length).toBeGreaterThan(0)
    expect(datos[0]).toHaveProperty('titulo')
    expect(datos[0]).toHaveProperty('duracionMinutos')
    expect(datos[0]).toHaveProperty('categoria')
  })

  it('propaga el mensaje 404 del mock', async () => {
    await expect(obtenerEntrenamientos('404')).rejects.toThrow(
      /no fue encontrado/i,
    )
  })

  it('propaga el mensaje 500 del mock', async () => {
    await expect(obtenerEntrenamientos('500')).rejects.toThrow(
      /no está disponible/i,
    )
  })

  it('traduce TypeError de red a un mensaje amigable', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockRejectedValue(new TypeError('Failed to fetch')),
    )

    await expect(obtenerEntrenamientos()).rejects.toThrow(
      /No fue posible conectarse al servidor/i,
    )
  })

  it('relanza AbortError sin convertirlo en error de red', async () => {
    const abortError = new DOMException('Aborted', 'AbortError')
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(abortError))

    await expect(obtenerEntrenamientos()).rejects.toMatchObject({
      name: 'AbortError',
    })
  })

  it('usa el respaldo si el cuerpo de error no es JSON', async () => {
    await expect(obtenerEntrenamientos('texto')).rejects.toThrow(
      /No fue posible obtener el listado de entrenamientos/i,
    )
  })
})

describe('obtenerEntrenamientoPorId (MSW)', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('devuelve un entrenamiento existente', async () => {
    const ficha = await obtenerEntrenamientoPorId('1')
    expect(ficha.titulo).toBe('Press de banca')
  })

  it('lanza error si el id no existe', async () => {
    await expect(obtenerEntrenamientoPorId('999')).rejects.toThrow(
      /No se encontró/i,
    )
  })

  it('relanza AbortError en la ficha REST', async () => {
    const abortError = new DOMException('Aborted', 'AbortError')
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(abortError))

    await expect(obtenerEntrenamientoPorId('1')).rejects.toMatchObject({
      name: 'AbortError',
    })
  })
})
