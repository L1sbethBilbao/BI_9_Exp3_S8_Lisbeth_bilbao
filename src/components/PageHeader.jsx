function PageHeader({ etiqueta, titulo, descripcion, testIdTitulo }) {
  return (
    <div className="mb-8 max-w-3xl">
      {etiqueta ? (
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-(--color-acento)">
          {etiqueta}
        </p>
      ) : null}
      <h1
        data-testid={testIdTitulo}
        className="font-display text-3xl font-bold tracking-tight text-(--color-texto) md:text-5xl"
      >
        {titulo}
      </h1>
      {descripcion ? (
        <p className="mt-3 text-lg text-(--color-texto-suave)">{descripcion}</p>
      ) : null}
    </div>
  )
}

export default PageHeader
