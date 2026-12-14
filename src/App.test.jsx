import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderApp } from './test/renderConProveedores.jsx'

describe('App', () => {
  it('navega del listado REST al detalle GraphQL', async () => {
    const user = userEvent.setup()
    renderApp('/entrenamientos')

    const titulo = await screen.findByRole('heading', {
      name: 'Sentadilla',
    })
    const tarjeta = titulo.closest('article')
    await user.click(tarjeta.querySelector('[data-testid="ver-detalle"]'))

    expect(
      await screen.findByRole('heading', { name: 'Sentadilla' }),
    ).toBeInTheDocument()
    expect(await screen.findByText(/Repeticiones: 12/)).toBeInTheDocument()
    expect(screen.getByTestId('detalle-calorias')).toHaveTextContent(/160 kcal/)
  })
})
