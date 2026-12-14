import { formatearDuracion } from '../util/formato.js'
import { formatearTren } from '../util/trenes.js'

function SelectorEjercicio({ entrenamiento, elegido, onCambiar }) {
  const idCampo = `elegir-${entrenamiento.id}`

  return (
    <label
      htmlFor={idCampo}
      className="flex cursor-pointer gap-3 rounded-2xl border border-(--color-borde) bg-(--color-superficie) p-4"
    >
      <input
        id={idCampo}
        data-testid={`elegir-${entrenamiento.id}`}
        type="checkbox"
        checked={elegido}
        onChange={() => onCambiar(entrenamiento.id)}
        className="mt-1"
      />
      <span>
        <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-(--color-acento)">
          {formatearTren(entrenamiento.tren)}
        </span>
        <span className="block font-semibold text-(--color-texto)">
          {entrenamiento.titulo}
        </span>
        <span className="block text-sm text-(--color-texto-suave)">
          Músculos: {entrenamiento.musculos}
        </span>
        <span className="block text-sm text-(--color-texto-suave)">
          Duración: {formatearDuracion(entrenamiento.duracionMinutos)}
        </span>
      </span>
    </label>
  )
}

export default SelectorEjercicio
