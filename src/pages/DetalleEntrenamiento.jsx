import { useParams } from 'react-router'
import EnlaceBoton from '../components/EnlaceBoton.jsx'
import EstadoAlerta from '../components/EstadoAlerta.jsx'
import EstadoCarga from '../components/EstadoCarga.jsx'
import ListaEjercicios from '../components/ListaEjercicios.jsx'
import PageHeader from '../components/PageHeader.jsx'
import useDetalleEntrenamiento from '../hooks/useDetalleEntrenamiento.js'
import useErrorConsulta from '../hooks/useErrorConsulta.js'
import {
  formatearCalorias,
  formatearCategoria,
  formatearDuracion,
  formatearFecha,
} from '../util/formato.js'
import { obtenerImagenEntrenamiento } from '../util/imagenesEntrenamiento.js'

function DetalleEntrenamiento() {
  const { id } = useParams()
  const { errorConsulta, limpiarErrorConsulta } = useErrorConsulta()
  const simularError = errorConsulta === 'graphql'
  const {
    entrenamiento,
    detalle,
    cargando,
    errorFicha,
    errorGraphql,
    reintentar,
  } = useDetalleEntrenamiento(id, simularError)
  const imagen = entrenamiento
    ? obtenerImagenEntrenamiento(entrenamiento.id)
    : null

  function reintentarDetalle() {
    limpiarErrorConsulta()
    reintentar()
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12">
      <PageHeader
        etiqueta={
          entrenamiento
            ? formatearCategoria(entrenamiento.categoria)
            : 'Detalle'
        }
        titulo={
          entrenamiento ? entrenamiento.titulo : 'Detalle del entrenamiento'
        }
        descripcion="Ficha REST del entrenamiento y desglose GraphQL de ejercicios, repeticiones y calorías."
        testIdTitulo={entrenamiento ? 'detalle-nombre' : undefined}
      />

      <div className="mb-6 flex flex-wrap gap-2">
        <EnlaceBoton
          to="/entrenamientos"
          variante="secundario"
          data-testid="volver-entrenamientos"
        >
          Volver al listado
        </EnlaceBoton>
      </div>

      {cargando ? (
        <EstadoCarga mensaje="Cargando detalle del entrenamiento…" />
      ) : null}

      {errorFicha ? (
        <EstadoAlerta mensaje={errorFicha} mostrarReintento={false} />
      ) : null}

      {errorGraphql ? (
        <EstadoAlerta
          mensaje={errorGraphql}
          cargando={cargando}
          onReintentar={reintentarDetalle}
        />
      ) : null}

      {!cargando && entrenamiento ? (
        <article className="mb-8 overflow-hidden rounded-2xl border border-(--color-borde) bg-(--color-superficie) shadow-(--sombra-suave)">
          {imagen ? (
            <img
              src={imagen.src}
              alt={imagen.alt}
              className={`h-56 w-full sm:h-64 ${imagen.encuadre ?? 'object-cover'}`}
            />
          ) : null}
          <div className="p-5">
            <p className="mb-2 text-sm text-(--color-texto-suave)">
              Duración: {formatearDuracion(entrenamiento.duracionMinutos)}
            </p>
            <p className="mb-2 text-sm text-(--color-texto-suave)">
              Fecha: {formatearFecha(entrenamiento.fecha)}
            </p>
            <p className="mb-2 text-sm text-(--color-texto-suave)">
              Categoría: {formatearCategoria(entrenamiento.categoria)}
            </p>
            <p
              data-testid="detalle-musculos"
              className="m-0 text-sm text-(--color-texto-suave)"
            >
              Músculos: {entrenamiento.musculos}
            </p>
          </div>
        </article>
      ) : null}

      {!cargando && !errorGraphql && detalle ? (
        <section>
          <h2 className="font-display mb-3 text-2xl font-bold text-(--color-texto)">
            Ejercicios
          </h2>
          <p
            data-testid="detalle-calorias"
            className="mb-4 text-sm font-semibold text-(--color-acento)"
          >
            Calorías: {formatearCalorias(detalle.caloriasQuemadas)}
          </p>
          <ListaEjercicios ejercicios={detalle.ejercicios} />
        </section>
      ) : null}

      {!cargando && !errorGraphql && entrenamiento && !detalle ? (
        <p className="rounded-2xl border border-dashed border-(--color-borde) bg-(--color-superficie) p-6 text-(--color-texto-suave)">
          No hay detalle GraphQL para este entrenamiento.
        </p>
      ) : null}
    </section>
  )
}

export default DetalleEntrenamiento
