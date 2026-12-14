const categorias = [
  { valor: 'todas', etiqueta: 'Todas' },
  { valor: 'cardio', etiqueta: 'Cardio' },
  { valor: 'fuerza', etiqueta: 'Fuerza' },
  { valor: 'movilidad', etiqueta: 'Movilidad' },
]

function FiltrosEntrenamiento({
  busqueda,
  categoria,
  onBusqueda,
  onCategoria,
}) {
  return (
    <div className="mb-6 grid gap-4 md:grid-cols-2">
      <label className="grid gap-1 text-sm font-medium text-(--color-texto)">
        Buscar ejercicio
        <input
          data-testid="busqueda-entrenamiento"
          type="search"
          value={busqueda}
          onChange={(evento) => onBusqueda(evento.target.value)}
          className="rounded-md border border-(--color-borde) bg-(--color-superficie) px-3 py-2"
          placeholder="Título o categoría"
        />
      </label>

      <label className="grid gap-1 text-sm font-medium text-(--color-texto)">
        Categoría
        <select
          data-testid="filtro-categoria"
          value={categoria}
          onChange={(evento) => onCategoria(evento.target.value)}
          className="rounded-md border border-(--color-borde) bg-(--color-superficie) px-3 py-2"
        >
          {categorias.map((item) => (
            <option key={item.valor} value={item.valor}>
              {item.etiqueta}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}

export default FiltrosEntrenamiento
