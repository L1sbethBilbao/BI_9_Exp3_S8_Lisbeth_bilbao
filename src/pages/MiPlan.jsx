import EnlaceBoton from '../components/EnlaceBoton.jsx'
import EstadoAlerta from '../components/EstadoAlerta.jsx'
import EstadoCarga from '../components/EstadoCarga.jsx'
import FichaEjercicioPlan from '../components/FichaEjercicioPlan.jsx'
import PageHeader from '../components/PageHeader.jsx'
import usePlanPersonal from '../hooks/usePlanPersonal.js'
import { formatearCalorias, formatearDuracion } from '../util/formato.js'

function MiPlan() {
  const { plan, ejercicios, totales, cargando, error, reintentar } =
    usePlanPersonal()

  if (!plan) {
    return (
      <section className="mx-auto w-full max-w-6xl px-4 py-12">
        <PageHeader
          etiqueta="Plan personal"
          titulo="Aún no tienes un entrenamiento"
          descripcion="Entra a Crear mi entrenamiento, escribe tu nombre y elige ejercicios de tren superior y tren inferior."
          testIdTitulo="mi-plan-titulo"
        />
        <EnlaceBoton to="/crear-entrenamiento" data-testid="ir-armar-desde-vacio">
          Crear mi entrenamiento
        </EnlaceBoton>
      </section>
    )
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12">
      <PageHeader
        etiqueta="Ver mi entrenamiento"
        titulo={`Plan de ${plan.nombre}`}
        descripcion="Este es el entrenamiento que vas a realizar, con el detalle de cada ejercicio."
        testIdTitulo="mi-plan-titulo"
      />

      <div className="mb-6 flex flex-wrap gap-2">
        <EnlaceBoton
          to="/crear-entrenamiento"
          variante="secundario"
          data-testid="editar-plan"
        >
          Cambiar ejercicios
        </EnlaceBoton>
      </div>

      {cargando ? <EstadoCarga mensaje="Cargando tu plan de entrenamiento…" /> : null}

      {error ? (
        <EstadoAlerta mensaje={error} cargando={cargando} onReintentar={reintentar} />
      ) : null}

      {!cargando && !error ? (
        <>
          <div
            data-testid="totales-plan"
            className="mb-8 rounded-2xl border border-(--color-borde) bg-(--color-superficie) p-5"
          >
            <p className="mb-2 font-semibold text-(--color-texto)">
              Al terminar el entrenamiento completo
            </p>
            <p data-testid="total-calorias" className="mb-1 text-sm text-(--color-texto-suave)">
              Calorías totales: {formatearCalorias(totales.calorias)}
            </p>
            <p data-testid="total-tiempo" className="m-0 text-sm text-(--color-texto-suave)">
              Tiempo total: {formatearDuracion(totales.minutos)}
            </p>
          </div>

          <div className="grid gap-4">
            {ejercicios.map((ejercicio) => (
              <FichaEjercicioPlan key={ejercicio.id} id={ejercicio.id} />
            ))}
          </div>
        </>
      ) : null}
    </section>
  )
}

export default MiPlan
