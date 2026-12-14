import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import detallesMock from '../data/detallesMock.js'
import ListaEjercicios from './ListaEjercicios.jsx'

describe('ListaEjercicios', () => {
  it('lista ejercicios y repeticiones', () => {
    render(<ListaEjercicios ejercicios={detallesMock[1].ejercicios} />)

    expect(screen.getByTestId('lista-ejercicios')).toBeInTheDocument()
    expect(screen.getByText('Press de banca')).toBeInTheDocument()
    expect(screen.getByText(/Repeticiones: 10/)).toBeInTheDocument()
    expect(screen.getByText(/Músculos: Pecho/)).toBeInTheDocument()
  })

  it('muestra un vacío si no hay ejercicios', () => {
    render(<ListaEjercicios ejercicios={[]} />)
    expect(
      screen.getByText(/No hay ejercicios para este entrenamiento/i),
    ).toBeInTheDocument()
  })
})
