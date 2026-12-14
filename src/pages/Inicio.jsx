import EnlaceBoton from '../components/EnlaceBoton.jsx'
import EstadoAlerta from '../components/EstadoAlerta.jsx'
import EstadoCarga from '../components/EstadoCarga.jsx'
import PageHeader from '../components/PageHeader.jsx'
import TarjetaEntrenamiento from '../components/TarjetaEntrenamiento.jsx'
import useEntrenamientos from '../hooks/useEntrenamientos.js'
import useErrorConsulta from '../hooks/useErrorConsulta.js'
import { heroInicio } from '../util/imagenesEntrenamiento.js'
import { ordenarPorFecha } from '../util/ordenar.js'

function Inicio() {
  const { errorConsulta, limpiarErrorConsulta } = useErrorConsulta()
  const tipoError = errorConsulta === 'graphql' ? '' : errorConsulta
  const { entrenamientos, cargando, error, reintentar } =
    useEntrenamientos(tipoError)
  const destacados = ordenarPorFecha(entrenamientos).slice(0, 3)

  function reintentarCarga() {
    if (errorConsulta) {
      limpiarErrorConsulta()
      return
    }
    reintentar()
  }

  return (
    <>
      <section className="border-b border-(--color-borde) bg-(--color-superficie)">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-12 md:py-16">
          <div className="md:col-span-5">
            <PageHeader
              etiqueta="Pulso Fit"
              titulo="Sigue tus entrenamientos"
              descripcion="Agrega ejercicios al catálogo, elige de tren superior e inferior y crea tu entrenamiento con tu nombre."
              testIdTitulo="inicio-titulo"
            />
            <div className="flex flex-wrap gap-3">
              <EnlaceBoton to="/entrenamientos" data-testid="cta-ver-entrenamientos">
                Ver catálogo
              </EnlaceBoton>
              <EnlaceBoton
                to="/crear-entrenamiento"
                variante="secundario"
                data-testid="cta-armar-plan"
              >
                Crear mi entrenamiento
              </EnlaceBoton>
              <EnlaceBoton
                to="/agregar-ejercicio"
                variante="secundario"
                data-testid="cta-registrar-plan"
              >
                Agregar ejercicio
              </EnlaceBoton>
            </div>
          </div>
          <div className="md:col-span-7">
            <figure className="overflow-hidden rounded-2xl border border-(--color-borde) bg-(--color-superficie) shadow-(--sombra-suave)">
              <img
                src={heroInicio.src}
                alt={heroInicio.alt}
                className="aspect-[4/3] h-auto w-full object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-(--color-acento)">
              Destacados
            </p>
            <h2 className="font-display text-3xl font-bold text-(--color-texto)">
              Ejercicios destacados de esta semana
            </h2>
          </div>
          <EnlaceBoton to="/entrenamientos" variante="secundario">
            Ver catálogo de ejercicios
          </EnlaceBoton>
        </div>

        {cargando ? <EstadoCarga mensaje="Cargando entrenamientos destacados…" /> : null}

        {error ? (
          <EstadoAlerta
            mensaje={error}
            cargando={cargando}
            onReintentar={reintentarCarga}
          />
        ) : null}

        {!cargando && !error && destacados.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {destacados.map((entrenamiento) => (
              <TarjetaEntrenamiento
                key={entrenamiento.id}
                entrenamiento={entrenamiento}
              />
            ))}
          </div>
        ) : null}
      </section>
    </>
  )
}

export default Inicio
