import { renderHook, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import useEntrenamientos from './useEntrenamientos.js'

describe('useEntrenamientos', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('carga el listado REST y permite reintentar', async () => {
    const { result } = renderHook(() => useEntrenamientos())

    await waitFor(() => {
      expect(result.current.cargando).toBe(false)
    })

    expect(result.current.entrenamientos.length).toBeGreaterThan(0)
    expect(result.current.error).toBe('')

    result.current.reintentar()

    await waitFor(() => {
      expect(result.current.cargando).toBe(false)
    })

    expect(result.current.entrenamientos.length).toBeGreaterThan(0)
    expect(result.current.error).toBe('')
  })

  it('muestra el mensaje del mock cuando la carga pide un error 500', async () => {
    const { result } = renderHook(() => useEntrenamientos('500'))

    await waitFor(() => {
      expect(result.current.error).toMatch(/no está disponible/i)
    })
  })

  it('no muestra error de usuario cuando la carga del listado se aborta', async () => {
    const abortError = new DOMException('Aborted', 'AbortError')
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(abortError))

    const { result } = renderHook(() => useEntrenamientos())

    await waitFor(() => {
      expect(fetch).toHaveBeenCalled()
    })

    expect(result.current.error).toBe('')
    expect(result.current.entrenamientos).toEqual([])
  })
})
