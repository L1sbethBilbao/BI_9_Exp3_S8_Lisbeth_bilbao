describe('Pulso Fit — pruebas E2E', () => {
  const tarjetas = '[data-testid="tarjeta-entrenamiento"]'
  const nombres = '[data-testid="entrenamiento-nombre"]'
  const verDetalle = '[data-testid="ver-detalle"]'
  const detalleNombre = '[data-testid="detalle-nombre"]'

  it('muestra el listado REST separado por tren superior e inferior', () => {
    cy.visit('/entrenamientos')

    cy.get('[data-testid="listado-titulo"]')
      .should('be.visible')
      .and('have.text', 'Catálogo de ejercicios')
    cy.get('[data-testid="nav-entrenamientos"]').should('have.text', 'Catálogo')
    cy.contains('button', 'Actualizar catálogo').should('be.visible')
    cy.contains('Buscar ejercicio').should('be.visible')
    cy.get('[data-testid="lista-tren-superior"]')
      .find(tarjetas)
      .should('have.length.at.least', 7)
    cy.get('[data-testid="lista-tren-inferior"]')
      .find(tarjetas)
      .should('have.length.at.least', 7)
    cy.contains(nombres, /^Press de banca$/).should('be.visible')
    cy.contains('Músculos: Pecho, hombro anterior y tríceps').should('be.visible')
  })

  it('abre el detalle de un entrenamiento desde el listado', () => {
    cy.visit('/entrenamientos')

    cy.contains(nombres, /^Press de banca$/)
      .closest(tarjetas)
      .within(() => {
        cy.get(verDetalle).click()
      })

    cy.location('pathname').should('match', /\/entrenamientos\/1\/?$/)
    cy.get(detalleNombre).should('be.visible').and('have.text', 'Press de banca')
  })

  it('muestra ejercicios, repeticiones, músculos y calorías del detalle GraphQL', () => {
    cy.visit('/entrenamientos/1')

    cy.get(detalleNombre).should('be.visible')
    cy.get('[data-testid="detalle-calorias"]').should('contain', '140 kcal')
    cy.get('[data-testid="detalle-musculos"]').should('contain', 'Pecho')
    cy.get('[data-testid="lista-ejercicios"]').should('be.visible')
    cy.contains('Repeticiones: 10').should('be.visible')
  })

  it('muestra un error 500 y permite recuperar el listado', () => {
    cy.visit('/entrenamientos?error=500')

    cy.get('[data-testid="estado-alerta"]')
      .should('be.visible')
      .and('contain', 'no está disponible')
    cy.contains('button', /Simular error/i).should('not.exist')

    cy.contains('button', 'Reintentar').click()
    cy.contains(nombres, /^Press de banca$/, { timeout: 10000 }).should(
      'be.visible',
    )
  })

  it('busca y filtra entrenamientos por categoría', () => {
    cy.visit('/entrenamientos')

    cy.contains(nombres, /^Press de banca$/).should('be.visible')
    cy.get('[data-testid="busqueda-entrenamiento"]').type('Sentadilla')
    cy.get(tarjetas).should('have.length', 1)
    cy.contains(nombres, /^Sentadilla$/).should('be.visible')

    cy.get('[data-testid="busqueda-entrenamiento"]').clear()
    cy.get('[data-testid="filtro-categoria"]').select('movilidad')
    cy.contains(nombres, /^Plancha abdominal$/).should('be.visible')
    cy.contains(nombres, /^Press de banca$/).should('not.exist')
  })

  it('registra un ejercicio y lo agrega al catálogo', () => {
    cy.visit('/agregar-ejercicio')

    cy.get('[data-testid="campo-titulo-plan"]').type('Press inclinado')
    cy.get('[data-testid="campo-tren-plan"]').select('superior')
    cy.get('[data-testid="campo-musculos-plan"]').type('Pecho y hombros')
    cy.get('[data-testid="campo-duracion-plan"]').type('25')
    cy.get('[data-testid="campo-categoria-plan"]').select('fuerza')
    cy.get('[data-testid="campo-repeticiones-plan"]').type('8')
    cy.get('[data-testid="campo-calorias-plan"]').type('180')
    cy.get('[data-testid="guardar-plan"]').click()

    cy.location('pathname').should('match', /\/entrenamientos\/16\/?$/)
    cy.get(detalleNombre)
      .should('be.visible')
      .and('have.text', 'Press inclinado')
    cy.get('[data-testid="detalle-musculos"]').should('contain', 'Pecho y hombros')
    cy.get('[data-testid="detalle-calorias"]').should('contain', '180 kcal')
  })

  it('arma un plan personalizado con nombre, detalle, calorías y tiempo', () => {
    cy.visit('/crear-entrenamiento')

    cy.get('[data-testid="campo-nombre-plan"]').type('Camila')
    cy.get('[data-testid="elegir-1"]').check()
    cy.get('[data-testid="elegir-9"]').check()
    cy.get('[data-testid="confirmar-plan"]').click()

    cy.location('pathname').should('match', /\/ver-entrenamiento\/?$/)
    cy.get('[data-testid="mi-plan-titulo"]').should('have.text', 'Plan de Camila')
    cy.get('[data-testid="total-calorias"]').should('contain', '300 kcal')
    cy.get('[data-testid="total-tiempo"]').should('contain', '40 min')
    cy.contains('Press de banca').should('be.visible')
    cy.contains('Sentadilla').should('be.visible')
    cy.contains('Músculos:').should('be.visible')
  })
})
