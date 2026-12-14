import { act, renderHook } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { server } from '../test/setup.js'
import { apiUrl } from '../util/apiUrl.js'
import useRegistrarPlan from './useRegistrarPlan.js'

function completarPlan(result) {
  result.current.actualizarCampo('titulo', 'Press inclinado')
  result.current.actualizarCampo('tren', 'superior')
  result.current.actualizarCampo('musculos', 'Pecho y hombros')
  result.current.actualizarCampo('duracionMinutos', '25')
  result.current.actualizarCampo('categoria', 'fuerza')
  result.current.actualizarCampo('repeticiones', '8')
  result.current.actualizarCampo('caloriasQuemadas', '180')
}

describe('useRegistrarPlan', () => {
  it('deja errores de validación si el plan está incompleto', async () => {
    const { result } = renderHook(() => useRegistrarPlan())

    await act(async () => {
      await result.current.registrar()
    })

    expect(result.current.errores.titulo).toMatch(/nombre del ejercicio/i)
    expect(result.current.errorEnvio).toBe('')
  })

  it('registra un plan válido', async () => {
    const { result } = renderHook(() => useRegistrarPlan())

    act(() => {
      completarPlan(result)
    })

    let creado
    await act(async () => {
      creado = await result.current.registrar()
    })

    expect(creado.titulo).toBe('Press inclinado')
    expect(result.current.datos.titulo).toBe('')
  })

  it('muestra el mensaje del mock si el registro falla', async () => {
    server.use(
      http.post(apiUrl('api/entrenamientos'), () =>
        HttpResponse.json(
          { mensaje: 'El plan enviado no es válido. Revisa los datos.' },
          { status: 400 },
        ),
      ),
    )

    const { result } = renderHook(() => useRegistrarPlan())

    act(() => {
      completarPlan(result)
    })

    await act(async () => {
      await result.current.registrar()
    })

    expect(result.current.errorEnvio).toMatch(/no es válido/i)
  })
})
