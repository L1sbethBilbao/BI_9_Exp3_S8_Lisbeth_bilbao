import { describe, expect, it } from 'vitest'
import { assetUrl } from './assetUrl.js'

describe('assetUrl', () => {
  it('prefija archivos públicos con el base de Vite', () => {
    expect(assetUrl('img/hero-inicio.png')).toBe('/img/hero-inicio.png')
    expect(assetUrl('/logo-pulso-fit.svg')).toBe('/logo-pulso-fit.svg')
  })
})
