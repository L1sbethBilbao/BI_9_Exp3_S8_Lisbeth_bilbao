import EstadoAlerta from './EstadoAlerta.jsx'
import EstadoCarga from './EstadoCarga.jsx'
import ListaEjercicios from './ListaEjercicios.jsx'
import useDetalleEntrenamiento from '../hooks/useDetalleEntrenamiento.js'
import {
  formatearCalorias,
  formatearDuracion,
} from '../util/formato.js'
import { formatearTren } from '../util/trenes.js'

function FichaEjercicioPlan({ id }) {
  const {
    entrenamiento,
    detalle,
    cargando,
    errorFicha,
    errorGraphql,
    reintentar,
  } = useDetalleEntrenamiento(id, false)

  if (cargando) {
    return <EstadoCarga mensaje="Cargando detalle del ejercicio…" />
  }

  if (errorFicha || errorGraphql) {
    return (
      <EstadoAlerta
        mensaje={errorFicha || errorGraphql}
        onReintentar={reintentar}
      />
    )
  }

  if (!entrenamiento || !detalle) {
    return (
      <p className="text-sm text-(--color-texto-suave)">
        No hay detalle para este ejercicio.
      </p>
    )
  }

  return (
    <article
      data-testid="ficha-ejercicio-plan"
      className="rounded-2xl border border-(--color-borde) bg-(--color-superficie) p-5"
    >
      <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-(--color-acento)">
        {formatearTren(entrenamiento.tren)}
      </p>
      <h3 className="mb-2 text-xl font-semibold text-(--color-texto)">
        {entrenamiento.titulo}
      </h3>
      <p className="mb-1 text-sm text-(--color-texto-suave)">
        Músculos: {entrenamiento.musculos || detalle.musculos}
      </p>
      <p className="mb-1 text-sm text-(--color-texto-suave)">
        Duración: {formatearDuracion(entrenamiento.duracionMinutos)}
      </p>
      <p className="mb-3 text-sm font-semibold text-(--color-acento)">
        Calorías: {formatearCalorias(detalle.caloriasQuemadas)}
      </p>
      <ListaEjercicios ejercicios={detalle.ejercicios} />
    </article>
  )
}

export default FichaEjercicioPlan
