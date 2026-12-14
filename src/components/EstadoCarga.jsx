function EstadoCarga({ mensaje = 'Cargando…' }) {
  return (
    <div
      role="status"
      data-testid="estado-carga"
      className="mb-6 rounded-2xl border border-(--color-borde) bg-(--color-superficie) p-5 shadow-(--sombra-suave)"
    >
      <div className="mb-3 flex items-center gap-3">
        <span
          className="inline-block h-4 w-4 animate-pulse rounded-full bg-(--color-primario)"
          aria-hidden="true"
        />
        <p className="m-0 text-sm font-semibold text-(--color-primario)">
          {mensaje}
        </p>
      </div>
      <div className="grid gap-2">
        <div className="h-3 w-[75%] animate-pulse rounded bg-(--color-primario-suave)" />
        <div className="h-3 w-[50%] animate-pulse rounded bg-(--color-primario-suave)" />
        <div className="h-24 animate-pulse rounded-xl bg-(--color-primario-suave)" />
      </div>
    </div>
  )
}

export default EstadoCarga
