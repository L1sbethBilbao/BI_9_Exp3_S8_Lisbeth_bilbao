import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { apiUrl } from '../util/apiUrl.js'
import { renderApp } from '../test/renderConProveedores.jsx'
import { server } from '../test/setup.js'

describe('Entrenamientos', () => {
  it('carga el catálogo REST separado por tren y muestra músculos', async () => {
    renderApp('/entrenamientos')

    expect(
      screen.getByRole('heading', { name: 'Catálogo de ejercicios' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Actualizar catálogo' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent(/Cargando/i)
    expect(
      await screen.findByRole('heading', { name: 'Press de banca' }),
    ).toBeInTheDocument()
    expect(screen.getByTestId('lista-tren-superior')).toBeInTheDocument()
    expect(screen.getByTestId('lista-tren-inferior')).toBeInTheDocument()
    expect(
      within(screen.getByTestId('lista-tren-superior')).getAllByTestId(
        'tarjeta-entrenamiento',
      ).length,
    ).toBeGreaterThanOrEqual(7)
    expect(
      within(screen.getByTestId('lista-tren-inferior')).getAllByTestId(
        'tarjeta-entrenamiento',
      ).length,
    ).toBeGreaterThanOrEqual(7)
    expect(screen.getAllByText(/Músculos:/i).length).toBeGreaterThan(0)
    expect(
      screen.queryByRole('button', { name: /Simular error/i }),
    ).not.toBeInTheDocument()
  })

  it('busca y filtra por categoría', async () => {
    const user = userEvent.setup()
    renderApp('/entrenamientos')

    await screen.findByRole('heading', { name: 'Press de banca' })

    await user.type(screen.getByTestId('busqueda-entrenamiento'), 'Sentadilla')
    expect(
      screen.getByRole('heading', { name: 'Sentadilla' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: 'Press de banca' }),
    ).not.toBeInTheDocument()

    await user.clear(screen.getByTestId('busqueda-entrenamiento'))
    await user.selectOptions(screen.getByTestId('filtro-categoria'), 'movilidad')

    expect(
      screen.getByRole('heading', { name: 'Plancha abdominal' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: 'Press de banca' }),
    ).not.toBeInTheDocument()
  })

  it('muestra vacío cuando no hay coincidencias', async () => {
    const user = userEvent.setup()
    renderApp('/entrenamientos')

    await screen.findByRole('heading', { name: 'Press de banca' })
    await user.type(screen.getByTestId('busqueda-entrenamiento'), 'zzzz-sin-match')

    expect(await screen.findByTestId('sin-coincidencias')).toBeInTheDocument()
  })

  it('muestra error 500, conserva el catálogo y permite reintentar', async () => {
    const user = userEvent.setup()
    renderApp('/entrenamientos')

    await screen.findByRole('heading', { name: 'Press de banca' })

    server.use(
      http.get(apiUrl('api/entrenamientos'), () =>
        HttpResponse.json(
          { mensaje: 'El servidor no está disponible para listar entrenamientos.' },
          { status: 500 },
        ),
      ),
    )

    await user.click(screen.getByTestId('actualizar-entrenamientos'))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      /no está disponible/i,
    )
    expect(
      screen.getByText(/puedes revisar los últimos entrenamientos cargados/i),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Press de banca' }),
    ).toBeInTheDocument()

    server.resetHandlers()
    await user.click(screen.getByRole('button', { name: 'Reintentar' }))
    expect(
      await screen.findByRole('heading', { name: 'Press de banca' }),
    ).toBeInTheDocument()
  })

  it('muestra error 404 cuando la URL pide ese fallo', async () => {
    renderApp('/entrenamientos?error=404')

    expect(await screen.findByRole('alert')).toHaveTextContent(
      /no fue encontrado/i,
    )
    expect(
      screen.queryByRole('button', { name: /Simular error/i }),
    ).not.toBeInTheDocument()
  })

  it('recupera el listado al reintentar un error pedido por URL', async () => {
    const user = userEvent.setup()
    renderApp('/entrenamientos?error=500')

    expect(await screen.findByRole('alert')).toHaveTextContent(
      /no está disponible/i,
    )

    await user.click(screen.getByRole('button', { name: 'Reintentar' }))
    expect(
      await screen.findByRole('heading', { name: 'Press de banca' }),
    ).toBeInTheDocument()
  })
})
