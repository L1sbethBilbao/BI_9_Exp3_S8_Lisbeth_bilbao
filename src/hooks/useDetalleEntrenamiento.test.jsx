import { ApolloProvider } from '@apollo/client/react'
import { renderHook, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { crearClienteApollo } from '../graphql/client.js'
import useDetalleEntrenamiento from './useDetalleEntrenamiento.js'

function wrapper({ children }) {
  return (
    <ApolloProvider client={crearClienteApollo()}>{children}</ApolloProvider>
  )
}

describe('useDetalleEntrenamiento', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('combina ficha REST y detalle GraphQL', async () => {
    const { result } = renderHook(() => useDetalleEntrenamiento('1', false), {
      wrapper,
    })

    await waitFor(() => {
      expect(result.current.cargando).toBe(false)
    })

    expect(result.current.entrenamiento.titulo).toBe('Press de banca')
    expect(result.current.detalle.caloriasQuemadas).toBe(140)
    expect(result.current.detalle.ejercicios.length).toBeGreaterThan(0)
  })

  it('no muestra error de ficha cuando la carga del detalle se aborta', async () => {
    const abortError = new DOMException('Aborted', 'AbortError')
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(abortError))

    const { result } = renderHook(() => useDetalleEntrenamiento('1', false), {
      wrapper,
    })

    await waitFor(() => {
      expect(fetch).toHaveBeenCalled()
    })

    expect(result.current.errorFicha).toBe('')
    expect(result.current.entrenamiento).toBeNull()
  })
})
