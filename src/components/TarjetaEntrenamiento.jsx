import EnlaceBoton from './EnlaceBoton.jsx'
import {
  formatearCategoria,
  formatearDuracion,
  formatearFecha,
} from '../util/formato.js'
import { obtenerImagenEntrenamiento } from '../util/imagenesEntrenamiento.js'
import { formatearTren } from '../util/trenes.js'

function TarjetaEntrenamiento({ entrenamiento }) {
  const imagen = obtenerImagenEntrenamiento(entrenamiento.id)

  return (
    <article
      data-testid="tarjeta-entrenamiento"
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-(--color-borde) bg-(--color-superficie) shadow-(--sombra-suave)"
    >
      {imagen ? (
        <img
          src={imagen.src}
          alt={imagen.alt}
          className={`h-40 w-full ${imagen.encuadre ?? 'object-cover'}`}
        />
      ) : null}
      <div className="flex grow flex-col p-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-(--color-acento)">
          {formatearTren(entrenamiento.tren)} · {formatearCategoria(entrenamiento.categoria)}
        </p>
        <h2
          data-testid="entrenamiento-nombre"
          className="mb-2 text-xl font-semibold text-(--color-texto)"
        >
          {entrenamiento.titulo}
        </h2>
        <p
          data-testid="entrenamiento-musculos"
          className="mb-2 text-sm text-(--color-texto-suave)"
        >
          Músculos: {entrenamiento.musculos}
        </p>
        <p className="mb-1 text-sm text-(--color-texto-suave)">
          Duración: {formatearDuracion(entrenamiento.duracionMinutos)}
        </p>
        <p className="mb-4 text-sm text-(--color-texto-suave)">
          Fecha: {formatearFecha(entrenamiento.fecha)}
        </p>
        <div className="mt-auto">
          <EnlaceBoton
            to={`/entrenamientos/${entrenamiento.id}`}
            data-testid="ver-detalle"
          >
            Ver detalle
          </EnlaceBoton>
        </div>
      </div>
    </article>
  )
}

export default TarjetaEntrenamiento
