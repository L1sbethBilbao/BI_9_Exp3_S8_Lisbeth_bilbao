function CampoFormulario({ id, etiqueta, error, children }) {
  return (
    <label className="grid gap-1 text-sm font-medium text-(--color-texto)" htmlFor={id}>
      {etiqueta}
      {children}
      {error ? (
        <span className="text-sm font-normal text-(--color-alerta)" role="alert">
          {error}
        </span>
      ) : null}
    </label>
  )
}

export default CampoFormulario
