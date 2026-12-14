import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Logo from './Logo.jsx'

describe('Logo', () => {
  it('muestra el logo horizontal de Pulso Fit', () => {
    render(<Logo />)
    expect(screen.getByRole('img', { name: 'Pulso Fit' })).toHaveAttribute(
      'src',
      '/logo-pulso-fit.svg',
    )
  })
})
