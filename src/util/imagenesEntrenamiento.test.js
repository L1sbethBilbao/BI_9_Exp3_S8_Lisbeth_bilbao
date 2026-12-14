import { describe, expect, it } from 'vitest'
import {
  heroInicio,
  obtenerImagenEntrenamiento,
} from './imagenesEntrenamiento.js'

describe('imagenesEntrenamiento', () => {
  it('devuelve la foto aprobada de los ejercicios con imagen', () => {
    expect(obtenerImagenEntrenamiento('1').src).toContain(
      'fuerza-tren-superior.jpg',
    )
    expect(obtenerImagenEntrenamiento(8).alt).toMatch(/plancha/i)
    expect(obtenerImagenEntrenamiento('9').src).toContain('piernas-gluteos.jpg')
    expect(obtenerImagenEntrenamiento('12').src).toContain(
      'movilidad-cadera.jpg',
    )
    expect(obtenerImagenEntrenamiento('4').src).toContain('dominadas.jpg')
    expect(obtenerImagenEntrenamiento(4).alt).toMatch(/dominada/i)
    expect(obtenerImagenEntrenamiento('6').src).toContain(
      'elevaciones-laterales.png',
    )
    expect(obtenerImagenEntrenamiento(6).alt).toMatch(/elevación lateral/i)
    expect(obtenerImagenEntrenamiento('7').src).toContain('curl-biceps.jpg')
    expect(obtenerImagenEntrenamiento(7).alt).toMatch(/curl de bíceps/i)
    expect(obtenerImagenEntrenamiento('15').src).toContain('elevacion-talones.png')
    expect(obtenerImagenEntrenamiento(15).alt).toMatch(/talones/i)
    expect(obtenerImagenEntrenamiento('2').src).toContain('flexiones-brazos.png')
    expect(obtenerImagenEntrenamiento(2).alt).toMatch(/flexiones/i)
    expect(obtenerImagenEntrenamiento('3').src).toContain('remo-mancuerna.jpg')
    expect(obtenerImagenEntrenamiento(3).alt).toMatch(/remo/i)
    expect(obtenerImagenEntrenamiento('14').src).toContain('curl-femoral.png')
    expect(obtenerImagenEntrenamiento(14).alt).toMatch(/curl femoral/i)
    expect(obtenerImagenEntrenamiento('13').src).toContain(
      'extension-cuadriceps.png',
    )
    expect(obtenerImagenEntrenamiento(13).alt).toMatch(/extensión de cuádriceps/i)
    expect(obtenerImagenEntrenamiento('10').src).toContain(
      'peso-muerto-rumano.jpg',
    )
    expect(obtenerImagenEntrenamiento(10).alt).toMatch(/peso muerto/i)
    expect(obtenerImagenEntrenamiento('11').src).toContain('zancadas.jpg')
    expect(obtenerImagenEntrenamiento(11).alt).toMatch(/zancada/i)
  })

  it('expone el hero de inicio', () => {
    expect(heroInicio.src).toContain('hero-inicio.png')
    expect(heroInicio.alt).toMatch(/gimnasio/i)
  })
})
