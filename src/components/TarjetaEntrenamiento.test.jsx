import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import entrenamientosMock from '../data/entrenamientosMock.js'
import { renderConRouter } from '../test/renderConProveedores.jsx'
import TarjetaEntrenamiento from './TarjetaEntrenamiento.jsx'

describe('TarjetaEntrenamiento', () => {
  it('muestra título, tren, músculos, duración y enlace al detalle', () => {
    renderConRouter(
      <TarjetaEntrenamiento entrenamiento={entrenamientosMock[0]} />,
    )

    expect(
      screen.getByRole('heading', { name: 'Press de banca' }),
    ).toBeInTheDocument()
    expect(screen.getByText(/Tren superior/)).toBeInTheDocument()
    expect(screen.getByTestId('entrenamiento-musculos')).toHaveTextContent(
      /Pecho/,
    )
    expect(screen.getByText(/20 min/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ver detalle' })).toHaveAttribute(
      'href',
      '/entrenamientos/1',
    )
    expect(
      screen.getByRole('img', {
        name: /press de hombros/i,
      }),
    ).toBeInTheDocument()
  })

  it('muestra la foto de Sentadilla', () => {
    renderConRouter(
      <TarjetaEntrenamiento entrenamiento={entrenamientosMock[8]} />,
    )

    expect(
      screen.getByRole('heading', { name: 'Sentadilla' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: /sentadilla/i }),
    ).toBeInTheDocument()
  })
})
