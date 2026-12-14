import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import EstadoCarga from './EstadoCarga.jsx'

describe('EstadoCarga', () => {
  it('anuncia el estado de carga', () => {
    render(<EstadoCarga mensaje="Cargando entrenamientos…" />)
    expect(screen.getByRole('status')).toHaveTextContent(
      /Cargando entrenamientos/i,
    )
  })
})
