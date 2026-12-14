import { describe, expect, it } from 'vitest'
import { leerMensajeError } from './leerMensajeError.js'

describe('leerMensajeError', () => {
  it('lee mensaje o message del cuerpo JSON', async () => {
    await expect(
      leerMensajeError({ json: async () => ({ mensaje: 'Fallo mock' }) }),
    ).resolves.toBe('Fallo mock')

    await expect(
      leerMensajeError({ json: async () => ({ message: 'Fallo server' }) }),
    ).resolves.toBe('Fallo server')
  })

  it('usa el respaldo cuando el cuerpo no es JSON', async () => {
    await expect(
      leerMensajeError(
        {
          status: 500,
          json: async () => {
            throw new SyntaxError('Unexpected token')
          },
        },
        'No fue posible obtener el listado de entrenamientos.',
      ),
    ).resolves.toBe('No fue posible obtener el listado de entrenamientos.')
  })

  it('usa un mensaje genérico si no hay respaldo ni cuerpo útil', async () => {
    await expect(
      leerMensajeError({
        status: 502,
        json: async () => ({}),
      }),
    ).resolves.toBe('Error 502 al consultar el servidor.')
  })
})
