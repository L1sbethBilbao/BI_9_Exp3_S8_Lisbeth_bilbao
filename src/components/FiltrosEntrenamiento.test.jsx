import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import FiltrosEntrenamiento from './FiltrosEntrenamiento.jsx'

describe('FiltrosEntrenamiento', () => {
  it('informa cambios de búsqueda y categoría', async () => {
    const user = userEvent.setup()
    const onBusqueda = vi.fn()
    const onCategoria = vi.fn()

    render(
      <FiltrosEntrenamiento
        busqueda=""
        categoria="todas"
        onBusqueda={onBusqueda}
        onCategoria={onCategoria}
      />,
    )

    expect(screen.getByText('Buscar ejercicio')).toBeInTheDocument()
    await user.type(screen.getByTestId('busqueda-entrenamiento'), 'H')
    await user.selectOptions(screen.getByTestId('filtro-categoria'), 'fuerza')

    expect(onBusqueda).toHaveBeenCalled()
    expect(onCategoria).toHaveBeenCalledWith('fuerza')
  })
})
