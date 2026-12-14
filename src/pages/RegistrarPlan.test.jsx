import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { renderApp } from '../test/renderConProveedores.jsx'
import { server } from '../test/setup.js'
import { apiUrl } from '../util/apiUrl.js'

async function completarFormulario(user) {
  await user.type(screen.getByTestId('campo-titulo-plan'), 'Press inclinado')
  await user.selectOptions(screen.getByTestId('campo-tren-plan'), 'superior')
  await user.type(screen.getByTestId('campo-musculos-plan'), 'Pecho y hombros')
  await user.type(screen.getByTestId('campo-duracion-plan'), '25')
  await user.selectOptions(screen.getByTestId('campo-categoria-plan'), 'fuerza')
  await user.type(screen.getByTestId('campo-repeticiones-plan'), '8')
  await user.type(screen.getByTestId('campo-calorias-plan'), '180')
}

describe('RegistrarPlan', () => {
  it('muestra errores de validación y enfoca el primer campo inválido', async () => {
    const user = userEvent.setup()
    renderApp('/agregar-ejercicio')

    await user.click(screen.getByTestId('guardar-plan'))

    expect(
      await screen.findByText(/El nombre del ejercicio debe tener/i),
    ).toBeInTheDocument()
    expect(screen.getByTestId('campo-titulo-plan')).toHaveFocus()
  })

  it('registra un ejercicio y lo deja en el detalle del catálogo', async () => {
    const user = userEvent.setup()
    renderApp('/agregar-ejercicio')

    await completarFormulario(user)
    await user.click(screen.getByTestId('guardar-plan'))

    expect(
      await screen.findByRole('heading', { name: 'Press inclinado' }),
    ).toBeInTheDocument()
    expect(screen.getByTestId('detalle-musculos')).toHaveTextContent(
      /Pecho y hombros/,
    )
    expect(screen.getByTestId('detalle-calorias')).toHaveTextContent(/180 kcal/)
  })

  it('muestra el mensaje del mock si el registro falla', async () => {
    const user = userEvent.setup()
    server.use(
      http.post(apiUrl('api/entrenamientos'), () =>
        HttpResponse.json(
          { mensaje: 'El plan enviado no es válido. Revisa los datos.' },
          { status: 400 },
        ),
      ),
    )

    renderApp('/agregar-ejercicio')
    await completarFormulario(user)
    await user.click(screen.getByTestId('guardar-plan'))

    expect(await screen.findByRole('alert')).toHaveTextContent(/no es válido/i)
    expect(
      screen.queryByRole('button', { name: 'Reintentar' }),
    ).not.toBeInTheDocument()
  })
})
