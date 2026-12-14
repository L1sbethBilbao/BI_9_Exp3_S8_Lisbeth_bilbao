import { describe, expect, it } from 'vitest'
import { crearClienteApollo } from './client.js'
import { GRAPHQL_ENDPOINT } from './endpoint.js'
import { OBTENER_DETALLE_ENTRENAMIENTO } from './operaciones.js'

describe('cliente GraphQL', () => {
  it('crea clientes aislados contra el endpoint mock', () => {
    const uno = crearClienteApollo()
    const dos = crearClienteApollo()

    expect(GRAPHQL_ENDPOINT).toContain('graphql')
    expect(uno).not.toBe(dos)
    expect(OBTENER_DETALLE_ENTRENAMIENTO).toBeTruthy()
  })
})
