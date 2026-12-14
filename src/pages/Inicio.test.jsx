import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { apiUrl } from '../util/apiUrl.js'
import { renderApp } from '../test/renderConProveedores.jsx'
import { server } from '../test/setup.js'

describe('Inicio', () => {
  it('carga destacados REST vía MSW', async () => {
    renderApp('/')

    expect(
      screen.getByRole('heading', { name: /Sigue tus entrenamientos/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: /gimnasio/i }),
    ).toBeInTheDocument()

    expect(
      await screen.findByRole('heading', { name: 'Plancha abdominal' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: /Simular error/i }),
    ).not.toBeInTheDocument()
    expect(screen.getByTestId('cta-registrar-plan')).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Ver catálogo' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('link', { name: 'Ver entrenamientos' }),
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        name: 'Ejercicios destacados de esta semana',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Ver catálogo de ejercicios' }),
    ).toBeInTheDocument()
  })

  it('muestra alerta y reintento si falla la carga de destacados', async () => {
    const user = userEvent.setup()
    server.use(
      http.get(apiUrl('api/entrenamientos'), () =>
        HttpResponse.json(
          { mensaje: 'El servidor no está disponible para listar entrenamientos.' },
          { status: 500 },
        ),
      ),
    )

    renderApp('/')

    expect(
      await screen.findByRole('alert'),
    ).toHaveTextContent(/no está disponible/i)
    expect(
      screen.queryByRole('heading', { name: 'Plancha abdominal' }),
    ).not.toBeInTheDocument()

    server.resetHandlers()
    await user.click(screen.getByRole('button', { name: 'Reintentar' }))

    expect(
      await screen.findByRole('heading', { name: 'Plancha abdominal' }),
    ).toBeInTheDocument()
  })

  it('muestra alerta si la URL pide un error y recupera al reintentar', async () => {
    const user = userEvent.setup()
    renderApp('/?error=500')

    expect(await screen.findByRole('alert')).toHaveTextContent(
      /no está disponible/i,
    )
    expect(
      screen.queryByRole('heading', { name: 'Plancha abdominal' }),
    ).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Reintentar' }))
    expect(
      await screen.findByRole('heading', { name: 'Plancha abdominal' }),
    ).toBeInTheDocument()
  })
})
