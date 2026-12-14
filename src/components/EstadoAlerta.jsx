import Boton from './Boton.jsx'

function EstadoAlerta({
  mensaje,
  onReintentar,
  cargando = false,
  mostrarReintento = true,
}) {
  return (
    <div
      data-testid="estado-alerta"
      className="mb-4 rounded-2xl border border-(--color-alerta-borde) bg-(--color-alerta-fondo) p-4 text-(--color-alerta)"
      role="alert"
    >
      <p className="mb-3 m-0">{mensaje}</p>
      {mostrarReintento && onReintentar ? (
        <Boton tipo="button" onClick={onReintentar} deshabilitado={cargando}>
          Reintentar
        </Boton>
      ) : null}
    </div>
  )
}

export default EstadoAlerta
