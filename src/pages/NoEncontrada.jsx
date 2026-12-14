import EnlaceBoton from '../components/EnlaceBoton.jsx'
import PageHeader from '../components/PageHeader.jsx'

function NoEncontrada() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12">
      <PageHeader
        etiqueta="Error 404"
        titulo="Página no encontrada"
        descripcion="La dirección que intentas abrir no existe en Pulso Fit. Puedes volver al inicio o revisar los entrenamientos."
      />
      <div className="flex flex-wrap gap-2">
        <EnlaceBoton to="/">Ir al inicio</EnlaceBoton>
        <EnlaceBoton to="/entrenamientos" variante="secundario">
          Ver entrenamientos
        </EnlaceBoton>
      </div>
    </section>
  )
}

export default NoEncontrada
