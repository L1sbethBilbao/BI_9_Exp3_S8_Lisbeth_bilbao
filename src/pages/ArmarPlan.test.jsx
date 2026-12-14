import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import { renderApp } from '../test/renderConProveedores.jsx'
import { borrarPlanPersonal } from '../util/planPersonal.js'

describe('ArmarPlan y MiPlan', () => {
  afterEach(() => {
    borrarPlanPersonal()
  })

  it('pide nombre y al menos un ejercicio', async () => {
    const user = userEvent.setup()
    renderApp('/crear-entrenamiento')

    await screen.findByRole('heading', { name: 'Crear mi entrenamiento' })
    await user.click(screen.getByTestId('confirmar-plan'))

    expect(await screen.findByText(/El nombre debe tener/i)).toBeInTheDocument()
    expect(
      screen.getByText(/Elige al menos un ejercicio/i),
    ).toBeInTheDocument()
  })

  it('arma un plan personalizado con detalle, calorías y tiempo', async () => {
    const user = userEvent.setup()
    renderApp('/crear-entrenamiento')

    await screen.findByLabelText(/Press de banca/i)
    await user.type(screen.getByTestId('campo-nombre-plan'), 'Camila')
    await user.click(screen.getByTestId('elegir-1'))
    await user.click(screen.getByTestId('elegir-9'))
    await user.click(screen.getByTestId('confirmar-plan'))

    expect(
      await screen.findByRole('heading', { name: 'Plan de Camila' }),
    ).toBeInTheDocument()
    expect(await screen.findByTestId('total-calorias')).toHaveTextContent(
      /300 kcal/,
    )
    expect(screen.getByTestId('total-tiempo')).toHaveTextContent(/40 min/)
    expect((await screen.findAllByText(/Músculos:/i)).length).toBeGreaterThan(1)
    expect(screen.getAllByText('Press de banca').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Sentadilla').length).toBeGreaterThan(0)
  })

  it('muestra un vacío si todavía no hay plan personal', async () => {
    renderApp('/ver-entrenamiento')

    expect(
      await screen.findByRole('heading', {
        name: 'Aún no tienes un entrenamiento',
      }),
    ).toBeInTheDocument()
    expect(screen.getByTestId('ir-armar-desde-vacio')).toBeInTheDocument()
  })
})
