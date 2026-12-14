import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderApp } from '../test/renderConProveedores.jsx'

describe('NoEncontrada', () => {
  it('muestra la página 404 y enlaces de retorno', () => {
    renderApp('/ruta-que-no-existe')

    expect(
      screen.getByRole('heading', { name: 'Página no encontrada' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ir al inicio' })).toHaveAttribute(
      'href',
      '/',
    )
  })
})
