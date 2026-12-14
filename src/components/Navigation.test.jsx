import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderConRouter } from '../test/renderConProveedores.jsx'
import Navigation from './Navigation.jsx'

describe('Navigation', () => {
  it('expone el menú principal y los enlaces', () => {
    renderConRouter(<Navigation />)

    expect(
      screen.getByRole('navigation', { name: 'Menú principal' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Pulso Fit' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Inicio' })).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Catálogo' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Agregar ejercicio' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Crear mi entrenamiento' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Ver mi entrenamiento' }),
    ).toBeInTheDocument()
  })

  it('abre y cierra el menú hamburguesa', async () => {
    const user = userEvent.setup()
    renderConRouter(<Navigation />)

    const boton = screen.getByRole('button', { name: 'Abrir menú' })
    expect(boton).toHaveAttribute('aria-expanded', 'false')

    await user.click(boton)
    expect(screen.getByRole('button', { name: 'Cerrar menú' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )

    await user.click(screen.getByRole('button', { name: 'Cerrar menú' }))
    expect(screen.getByRole('button', { name: 'Abrir menú' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  })

  it('cierra el menú con Escape y al elegir un enlace', async () => {
    const user = userEvent.setup()
    renderConRouter(<Navigation />)

    await user.click(screen.getByRole('button', { name: 'Abrir menú' }))
    await user.keyboard('{Escape}')
    expect(screen.getByRole('button', { name: 'Abrir menú' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )

    await user.click(screen.getByRole('button', { name: 'Abrir menú' }))
    await user.click(screen.getByRole('link', { name: 'Catálogo' }))
    expect(screen.getByRole('button', { name: 'Abrir menú' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  })
})
