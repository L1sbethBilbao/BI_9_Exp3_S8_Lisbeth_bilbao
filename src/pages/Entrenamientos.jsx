import { useMemo, useState } from 'react'
import Boton from '../components/Boton.jsx'
import EnlaceBoton from '../components/EnlaceBoton.jsx'
import EstadoAlerta from '../components/EstadoAlerta.jsx'
import EstadoCarga from '../components/EstadoCarga.jsx'
import FiltrosEntrenamiento from '../components/FiltrosEntrenamiento.jsx'
import ListaTren from '../components/ListaTren.jsx'
import PageHeader from '../components/PageHeader.jsx'
import useEntrenamientos from '../hooks/useEntrenamientos.js'
import useErrorConsulta from '../hooks/useErrorConsulta.js'
import { filtrarEntrenamientos } from '../util/filtrarEntrenamientos.js'
import { ordenarPorTitulo } from '../util/ordenar.js'
import { agruparPorTren } from '../util/trenes.js'

function Entrenamientos() {
  const { errorConsulta, limpiarErrorConsulta } = useErrorConsulta()
  const tipoError = errorConsulta === 'graphql' ? '' : errorConsulta
  const { entrenamientos, cargando, error, reintentar } =
    useEntrenamientos(tipoError)
  const [busqueda, setBusqueda] = useState('')
  const [categoria, setCategoria] = useState('todas')

  const visibles = useMemo(
    () =>
      ordenarPorTitulo(
        filtrarEntrenamientos(entrenamientos, { busqueda, categoria }),
      ),
    [busqueda, categoria, entrenamientos],
  )
  const grupos = useMemo(() => agruparPorTren(visibles), [visibles])

  function reintentarCarga() {
    if (errorConsulta) {
      limpiarErrorConsulta()
      return
    }
    reintentar()
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12">
      <PageHeader
        etiqueta="Catálogo"
        titulo="Catálogo de ejercicios"
        descripcion="Elige entre tren superior y tren inferior. Cada ejercicio muestra los músculos que trabaja."
        testIdTitulo="listado-titulo"
      />

      <div className="mb-6 flex flex-wrap gap-2">
        <Boton
          tipo="button"
          data-testid="actualizar-entrenamientos"
          onClick={reintentarCarga}
          deshabilitado={cargando}
        >
          Actualizar catálogo
        </Boton>
        <EnlaceBoton
          to="/agregar-ejercicio"
          variante="secundario"
          data-testid="ir-registrar-plan"
        >
          Agregar ejercicio
        </EnlaceBoton>
        <EnlaceBoton to="/crear-entrenamiento" data-testid="ir-armar-plan">
          Crear mi entrenamiento
        </EnlaceBoton>
      </div>

      {entrenamientos.length > 0 ? (
        <FiltrosEntrenamiento
          busqueda={busqueda}
          categoria={categoria}
          onBusqueda={setBusqueda}
          onCategoria={setCategoria}
        />
      ) : null}

      {cargando ? <EstadoCarga mensaje="Cargando entrenamientos…" /> : null}

      {error ? (
        <EstadoAlerta
          mensaje={error}
          cargando={cargando}
          onReintentar={reintentarCarga}
        />
      ) : null}

      {!cargando && error && entrenamientos.length > 0 ? (
        <p className="mb-4 text-sm text-(--color-texto-suave)">
          Mientras tanto, puedes revisar los últimos entrenamientos cargados.
        </p>
      ) : null}

      {!cargando && !error && entrenamientos.length === 0 ? (
        <p className="rounded-2xl border border-(--color-borde) bg-(--color-superficie) p-5 text-(--color-texto-suave)">
          No hay entrenamientos por ahora.
        </p>
      ) : null}

      {!cargando && entrenamientos.length > 0 && visibles.length === 0 ? (
        <p
          data-testid="sin-coincidencias"
          className="mb-6 rounded-2xl border border-(--color-borde) bg-(--color-superficie) p-5 text-(--color-texto-suave)"
        >
          No hay entrenamientos que coincidan con tu búsqueda o filtro.
        </p>
      ) : null}

      {!cargando && visibles.length > 0 ? (
        <>
          <ListaTren tren="superior" entrenamientos={grupos.superior} />
          <ListaTren tren="inferior" entrenamientos={grupos.inferior} />
        </>
      ) : null}
    </section>
  )
}

export default Entrenamientos
