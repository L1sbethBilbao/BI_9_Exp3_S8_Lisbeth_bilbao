import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import FormularioPlan from './FormularioPlan.jsx'

const datos = {
  titulo: '',
  tren: 'superior',
  musculos: '',
  duracionMinutos: '',
  categoria: 'fuerza',
  repeticiones: '',
  caloriasQuemadas: '',
}

describe('FormularioPlan', () => {
  it('deshabilita el envío mientras guarda', () => {
    render(
      <FormularioPlan
        datos={datos}
        errores={{}}
        enviando
        onCampo={vi.fn()}
        onEnviar={vi.fn()}
      />,
    )

    expect(screen.getByTestId('guardar-plan')).toBeDisabled()
    expect(screen.getByTestId('guardar-plan')).toHaveTextContent(/Guardando/)
  })

  it('notifica cambios de campo y envío', async () => {
    const user = userEvent.setup()
    const onCampo = vi.fn()
    const onEnviar = vi.fn()

    render(
      <FormularioPlan
        datos={{ ...datos, titulo: 'Press base' }}
        errores={{}}
        enviando={false}
        onCampo={onCampo}
        onEnviar={onEnviar}
      />,
    )

    await user.type(screen.getByTestId('campo-titulo-plan'), ' extra')
    expect(onCampo).toHaveBeenCalled()

    await user.click(screen.getByTestId('guardar-plan'))
    expect(onEnviar).toHaveBeenCalled()
  })
})
