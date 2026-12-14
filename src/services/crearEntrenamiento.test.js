import { http, HttpResponse } from 'msw'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { server } from '../test/setup.js'
import { apiUrl } from '../util/apiUrl.js'
import { crearEntrenamiento } from './crearEntrenamiento.js'

const plan = {
  titulo: 'Press inclinado',
  tren: 'superior',
  musculos: 'Pecho y hombros',
  duracionMinutos: 25,
  categoria: 'fuerza',
  repeticiones: 8,
  caloriasQuemadas: 180,
  fecha: '2026-12-13',
}

describe('crearEntrenamiento (MSW)', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('registra un plan válido y devuelve el creado', async () => {
    const creado = await crearEntrenamiento(plan)
    expect(creado.titulo).toBe('Press inclinado')
    expect(creado.id).toBe('16')
  })

  it('propaga el mensaje 400 del mock', async () => {
    await expect(
      crearEntrenamiento({ ...plan, titulo: 'x' }),
    ).rejects.toThrow(/no es válido/i)
  })

  it('usa el respaldo si el cuerpo de error no es JSON', async () => {
    server.use(
      http.post(apiUrl('api/entrenamientos'), () =>
        new HttpResponse('fallo plano', {
          status: 500,
          headers: { 'Content-Type': 'text/plain' },
        }),
      ),
    )

    await expect(crearEntrenamiento(plan)).rejects.toThrow(
      /No fue posible registrar el plan de entrenamiento/i,
    )
  })

  it('traduce TypeError de red a un mensaje amigable', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockRejectedValue(new TypeError('Failed to fetch')),
    )

    await expect(crearEntrenamiento(plan)).rejects.toThrow(
      /No fue posible conectarse al servidor/i,
    )
  })

  it('relanza AbortError sin convertirlo en error de red', async () => {
    const abortError = new DOMException('Aborted', 'AbortError')
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(abortError))

    await expect(crearEntrenamiento(plan)).rejects.toMatchObject({
      name: 'AbortError',
    })
  })
})
