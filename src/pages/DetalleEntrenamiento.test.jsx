import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderApp } from '../test/renderConProveedores.jsx'

describe('DetalleEntrenamiento', () => {
  it('carga ficha REST y detalle GraphQL', async () => {
    renderApp('/entrenamientos/1')

    expect(
      await screen.findByRole('heading', { name: 'Press de banca' }),
    ).toBeInTheDocument()
    expect(await screen.findByTestId('detalle-calorias')).toHaveTextContent(
      /140 kcal/,
    )
    expect(screen.getAllByText('Press de banca').length).toBeGreaterThan(0)
    expect(screen.getByText(/Repeticiones: 10/)).toBeInTheDocument()
    expect(screen.getByTestId('detalle-musculos')).toHaveTextContent(/Pecho/)
    expect(
      screen.queryByRole('button', { name: /Simular error/i }),
    ).not.toBeInTheDocument()
  })

  it('muestra error cuando el entrenamiento no existe', async () => {
    renderApp('/entrenamientos/999')

    expect(await screen.findByRole('alert')).toHaveTextContent(
      /No se encontró el entrenamiento/i,
    )
  })

  it('muestra error GraphQL pedido por URL y permite reintentar', async () => {
    const user = userEvent.setup()
    renderApp('/entrenamientos/1?error=graphql')

    expect(await screen.findByRole('alert')).toHaveTextContent(
      /No fue posible obtener el detalle/i,
    )
    expect(
      screen.queryByRole('button', { name: /Simular error/i }),
    ).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Reintentar' }))
    expect(await screen.findByText(/Repeticiones: 10/)).toBeInTheDocument()
  })
})
