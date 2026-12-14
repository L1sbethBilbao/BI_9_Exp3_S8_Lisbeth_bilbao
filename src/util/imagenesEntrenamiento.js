import { assetUrl } from './assetUrl.js'

const imagenesPorId = {
  1: {
    src: assetUrl('img/fuerza-tren-superior.jpg'),
    alt: 'Persona realizando press de hombros con mancuernas',
  },
  2: {
    src: assetUrl('img/flexiones-brazos.png'),
    alt: 'Personas realizando flexiones de brazos en el suelo',
    encuadre: 'object-cover object-[center_62%]',
  },
  3: {
    src: assetUrl('img/remo-mancuerna.jpg'),
    alt: 'Persona inclinada con mancuernas en posición de remo',
    encuadre: 'object-cover object-[center_56%]',
  },
  4: {
    src: assetUrl('img/dominadas.jpg'),
    alt: 'Persona haciendo una dominada colgada de la barra',
    encuadre: 'object-cover object-top',
  },
  5: {
    src: assetUrl('img/fuerza-tren-superior.jpg'),
    alt: 'Persona realizando press de hombros con mancuernas',
  },
  6: {
    src: assetUrl('img/elevaciones-laterales.png'),
    alt: 'Persona de pie con mancuernas en elevación lateral',
    encuadre: 'object-cover object-[center_18%]',
  },
  7: {
    src: assetUrl('img/curl-biceps.jpg'),
    alt: 'Persona realizando curl de bíceps con mancuerna',
    encuadre: 'object-cover object-[center_72%]',
  },
  8: {
    src: assetUrl('img/core-estabilidad.jpg'),
    alt: 'Persona sosteniendo una plancha en un parque',
  },
  9: {
    src: assetUrl('img/piernas-gluteos.jpg'),
    alt: 'Persona haciendo una sentadilla en casa',
  },
  10: {
    src: assetUrl('img/peso-muerto-rumano.jpg'),
    alt: 'Persona inclinada sosteniendo una barra en peso muerto',
    encuadre: 'object-cover object-[center_64%]',
  },
  11: {
    src: assetUrl('img/zancadas.jpg'),
    alt: 'Persona haciendo una zancada con la rodilla de atrás cerca del suelo',
    encuadre: 'object-cover object-[70%_68%]',
  },
  12: {
    src: assetUrl('img/movilidad-cadera.jpg'),
    alt: 'Persona estirando sobre una colchoneta al aire libre',
  },
  13: {
    src: assetUrl('img/extension-cuadriceps.png'),
    alt: 'Persona sentada en máquina de extensión de cuádriceps',
    encuadre: 'object-cover object-[center_68%]',
  },
  14: {
    src: assetUrl('img/curl-femoral.png'),
    alt: 'Persona boca abajo en máquina de curl femoral',
  },
  15: {
    src: assetUrl('img/elevacion-talones.png'),
    alt: 'Persona de pie elevando los talones con una barra',
    encuadre: 'object-cover object-[center_80%]',
  },
}

export function obtenerImagenEntrenamiento(id) {
  return imagenesPorId[String(id)] ?? null
}

export const heroInicio = {
  src: assetUrl('img/hero-inicio.png'),
  alt: 'Gimnasio con personas entrenando con mancuernas y sentadilla',
}
