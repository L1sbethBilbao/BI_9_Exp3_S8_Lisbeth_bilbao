import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import EstadoAlerta from './EstadoAlerta.jsx'

describe('EstadoAlerta', () => {
  it('muestra el mensaje y permite reintentar', async () => {
    const user = userEvent.setup()
    const onReintentar = vi.fn()

    render(
      <EstadoAlerta
        mensaje="El servidor no está disponible"
        onReintentar={onReintentar}
      />,
    )

    expect(screen.getByRole('alert')).toHaveTextContent(
      /no está disponible/i,
    )
    await user.click(screen.getByRole('button', { name: 'Reintentar' }))
    expect(onReintentar).toHaveBeenCalledTimes(1)
  })

  it('oculta el reintento cuando no corresponde', () => {
    render(
      <EstadoAlerta mensaje="No encontrado" mostrarReintento={false} />,
    )
    expect(
      screen.queryByRole('button', { name: 'Reintentar' }),
    ).not.toBeInTheDocument()
  })
})
