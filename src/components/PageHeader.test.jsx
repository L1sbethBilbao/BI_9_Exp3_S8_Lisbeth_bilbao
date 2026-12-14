import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import PageHeader from './PageHeader.jsx'

describe('PageHeader', () => {
  it('muestra etiqueta, título y descripción', () => {
    render(
      <PageHeader
        etiqueta="Catálogo"
        titulo="Catálogo de ejercicios"
        descripcion="Filtra por categoría"
        testIdTitulo="listado-titulo"
      />,
    )

    expect(screen.getByText('Catálogo')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Catálogo de ejercicios' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Filtra por categoría')).toBeInTheDocument()
  })
})
