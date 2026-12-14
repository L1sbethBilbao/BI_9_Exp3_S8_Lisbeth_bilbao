import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Footer from './Footer.jsx'

describe('Footer', () => {
  it('muestra la identidad textual de Pulso Fit', () => {
    render(<Footer />)
    expect(screen.getByRole('img', { name: 'Pulso Fit' })).toBeInTheDocument()
    expect(
      screen.getByText(/Catálogo por tren, registro de ejercicios y plan personal/i),
    ).toBeInTheDocument()
  })
})
