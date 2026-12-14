import { useNavigate } from 'react-router'
import Boton from '../components/Boton.jsx'
import EstadoAlerta from '../components/EstadoAlerta.jsx'
import EstadoCarga from '../components/EstadoCarga.jsx'
import PageHeader from '../components/PageHeader.jsx'
import SelectorEjercicio from '../components/SelectorEjercicio.jsx'
import useArmarPlan from '../hooks/useArmarPlan.js'
import { formatearTren } from '../util/trenes.js'

function GrupoSeleccion({ tren, ejercicios, ids, onCambiar }) {
  return (
    <section className="mb-8">
      <h2 className="font-display mb-3 text-2xl font-bold text-(--color-texto)">
        {formatearTren(tren)}
      </h2>
      <div className="grid gap-3">
        {ejercicios.map((ejercicio) => (
          <SelectorEjercicio
            key={ejercicio.id}
            entrenamiento={ejercicio}
            elegido={ids.includes(String(ejercicio.id))}
            onCambiar={onCambiar}
          />
        ))}
      </div>
    </section>
  )
}

function ArmarPlan() {
  const navigate = useNavigate()
  const {
    nombre,
    ids,
    errores,
    grupos,
    cargando,
    error,
    reintentar,
    setNombre,
    alternarEjercicio,
    confirmar,
  } = useArmarPlan()

  function enviar() {
    const plan = confirmar()
    if (plan) {
      navigate('/ver-entrenamiento')
    }
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12">
      <PageHeader
        etiqueta="Plan personal"
        titulo="Crear mi entrenamiento"
        descripcion="Escribe tu nombre y elige ejercicios de tren superior y tren inferior. El plan mostrará el detalle, las calorías totales y el tiempo total."
        testIdTitulo="armar-titulo"
      />

      {cargando ? <EstadoCarga mensaje="Cargando ejercicios disponibles…" /> : null}

      {error ? (
        <EstadoAlerta mensaje={error} cargando={cargando} onReintentar={reintentar} />
      ) : null}

      {!cargando && !error ? (
        <form
          className="grid gap-6"
          onSubmit={(evento) => {
            evento.preventDefault()
            enviar()
          }}
          noValidate
        >
          <label className="grid max-w-xl gap-1 text-sm font-medium text-(--color-texto)">
            Tu nombre
            <input
              id="nombre-plan"
              data-testid="campo-nombre-plan"
              className="rounded-md border border-(--color-borde) bg-(--color-superficie) px-3 py-2"
              value={nombre}
              onChange={(evento) => setNombre(evento.target.value)}
            />
            {errores.nombre ? (
              <span className="text-sm font-normal text-(--color-alerta)" role="alert">
                {errores.nombre}
              </span>
            ) : null}
          </label>

          {errores.ids ? (
            <p className="m-0 text-sm text-(--color-alerta)" role="alert">
              {errores.ids}
            </p>
          ) : null}

          <GrupoSeleccion
            tren="superior"
            ejercicios={grupos.superior}
            ids={ids}
            onCambiar={alternarEjercicio}
          />
          <GrupoSeleccion
            tren="inferior"
            ejercicios={grupos.inferior}
            ids={ids}
            onCambiar={alternarEjercicio}
          />

          <Boton tipo="submit" data-testid="confirmar-plan">
            Guardar plan de entrenamiento
          </Boton>
        </form>
      ) : null}
    </section>
  )
}

export default ArmarPlan
