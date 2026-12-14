import { describe, expect, it } from 'vitest'
import { apiUrl } from './apiUrl.js'

describe('apiUrl', () => {
  it('une el base path de Vite con la ruta solicitada', () => {
    expect(apiUrl('api/entrenamientos')).toBe('/api/entrenamientos')
    expect(apiUrl('/api/entrenamientos/1')).toBe('/api/entrenamientos/1')
  })
})
