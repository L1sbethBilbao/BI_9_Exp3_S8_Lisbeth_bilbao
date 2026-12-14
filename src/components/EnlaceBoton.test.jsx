import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderConRouter } from '../test/renderConProveedores.jsx'
import EnlaceBoton from './EnlaceBoton.jsx'

describe('EnlaceBoton', () => {
  it('navega a la ruta indicada', () => {
    renderConRouter(
      <EnlaceBoton to="/entrenamientos">Ver entrenamientos</EnlaceBoton>,
    )

    expect(
      screen.getByRole('link', { name: 'Ver entrenamientos' }),
    ).toHaveAttribute('href', '/entrenamientos')
  })
})
