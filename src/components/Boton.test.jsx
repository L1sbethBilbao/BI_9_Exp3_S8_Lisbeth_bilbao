import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import Boton from './Boton.jsx'

describe('Boton', () => {
  it('renderiza el texto y responde al clic', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(<Boton onClick={onClick}>Actualizar</Boton>)

    await user.click(screen.getByRole('button', { name: 'Actualizar' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('queda deshabilitado cuando corresponde', () => {
    render(<Boton deshabilitado>Espera</Boton>)
    expect(screen.getByRole('button', { name: 'Espera' })).toBeDisabled()
  })

  it('usa la variante secundaria cuando se pide', () => {
    render(<Boton variante="secundario">Volver</Boton>)
    expect(screen.getByRole('button', { name: 'Volver' })).toBeInTheDocument()
  })
})
