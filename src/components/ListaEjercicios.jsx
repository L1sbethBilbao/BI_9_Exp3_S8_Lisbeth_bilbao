function ListaEjercicios({ ejercicios }) {
  if (!ejercicios?.length) {
    return (
      <p className="text-sm text-(--color-texto-suave)">
        No hay ejercicios para este entrenamiento.
      </p>
    )
  }

  return (
    <ul
      data-testid="lista-ejercicios"
      className="m-0 grid list-none gap-3 p-0"
    >
      {ejercicios.map((ejercicio) => (
        <li
          key={ejercicio.id}
          className="rounded-xl border border-(--color-borde) bg-(--color-fondo) px-4 py-3"
        >
          <p className="m-0 font-semibold text-(--color-texto)">
            {ejercicio.nombre}
          </p>
          <p className="m-0 text-sm text-(--color-texto-suave)">
            Repeticiones: {ejercicio.repeticiones}
          </p>
          {ejercicio.musculos ? (
            <p className="m-0 text-sm text-(--color-texto-suave)">
              Músculos: {ejercicio.musculos}
            </p>
          ) : null}
        </li>
      ))}
    </ul>
  )
}

export default ListaEjercicios
