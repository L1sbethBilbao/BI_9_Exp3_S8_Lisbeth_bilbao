import { renderHook, act } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import useErrorConsulta from './useErrorConsulta.js'

function wrapperConRuta(ruta) {
  return function Wrapper({ children }) {
    return <MemoryRouter initialEntries={[ruta]}>{children}</MemoryRouter>
  }
}

describe('useErrorConsulta', () => {
  it('lee el error de la URL y lo limpia', () => {
    const { result } = renderHook(() => useErrorConsulta(), {
      wrapper: wrapperConRuta('/entrenamientos?error=500'),
    })

    expect(result.current.errorConsulta).toBe('500')

    act(() => {
      result.current.limpiarErrorConsulta()
    })

    expect(result.current.errorConsulta).toBe('')
  })
})
