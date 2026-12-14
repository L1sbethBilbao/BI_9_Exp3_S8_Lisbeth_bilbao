import TarjetaEntrenamiento from './TarjetaEntrenamiento.jsx'
import { formatearTren } from '../util/trenes.js'

function ListaTren({ tren, entrenamientos }) {
  const testId = tren === 'superior' ? 'lista-tren-superior' : 'lista-tren-inferior'

  return (
    <section className="mb-10" data-testid={testId}>
      <h2 className="font-display mb-4 text-2xl font-bold text-(--color-texto)">
        {formatearTren(tren)}
      </h2>
      {entrenamientos.length === 0 ? (
        <p className="rounded-2xl border border-(--color-borde) bg-(--color-superficie) p-5 text-(--color-texto-suave)">
          No hay ejercicios de {formatearTren(tren).toLowerCase()} con este filtro.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {entrenamientos.map((entrenamiento) => (
            <TarjetaEntrenamiento
              key={entrenamiento.id}
              entrenamiento={entrenamiento}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default ListaTren
