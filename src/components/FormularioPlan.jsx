import { useEffect } from 'react'
import Boton from './Boton.jsx'
import CampoFormulario from './CampoFormulario.jsx'
import { categoriasPlan } from '../util/validarPlan.js'
import { TRENES, formatearTren } from '../util/trenes.js'

const idsPorError = {
  titulo: 'titulo-plan',
  tren: 'tren-plan',
  musculos: 'musculos-plan',
  duracionMinutos: 'duracion-plan',
  categoria: 'categoria-plan',
  repeticiones: 'repeticiones-plan',
  caloriasQuemadas: 'calorias-plan',
}

function FormularioPlan({ datos, errores, enviando, onCampo, onEnviar }) {
  const claseCampo =
    'rounded-md border border-(--color-borde) bg-(--color-superficie) px-3 py-2'

  useEffect(() => {
    const primero = Object.keys(errores)[0]
    if (!primero) {
      return
    }
    document.getElementById(idsPorError[primero])?.focus()
  }, [errores])

  return (
    <form
      className="grid max-w-xl gap-4"
      onSubmit={(evento) => {
        evento.preventDefault()
        onEnviar()
      }}
      noValidate
    >
      <CampoFormulario
        id="titulo-plan"
        etiqueta="Nombre del ejercicio"
        error={errores.titulo}
      >
        <input
          id="titulo-plan"
          data-testid="campo-titulo-plan"
          className={claseCampo}
          value={datos.titulo}
          onChange={(evento) => onCampo('titulo', evento.target.value)}
        />
      </CampoFormulario>

      <CampoFormulario id="tren-plan" etiqueta="Tren" error={errores.tren}>
        <select
          id="tren-plan"
          data-testid="campo-tren-plan"
          className={claseCampo}
          value={datos.tren}
          onChange={(evento) => onCampo('tren', evento.target.value)}
        >
          {TRENES.map((tren) => (
            <option key={tren} value={tren}>
              {formatearTren(tren)}
            </option>
          ))}
        </select>
      </CampoFormulario>

      <CampoFormulario
        id="musculos-plan"
        etiqueta="Músculos que trabaja"
        error={errores.musculos}
      >
        <input
          id="musculos-plan"
          data-testid="campo-musculos-plan"
          className={claseCampo}
          value={datos.musculos}
          onChange={(evento) => onCampo('musculos', evento.target.value)}
        />
      </CampoFormulario>

      <CampoFormulario
        id="duracion-plan"
        etiqueta="Duración en minutos"
        error={errores.duracionMinutos}
      >
        <input
          id="duracion-plan"
          data-testid="campo-duracion-plan"
          className={claseCampo}
          inputMode="numeric"
          value={datos.duracionMinutos}
          onChange={(evento) => onCampo('duracionMinutos', evento.target.value)}
        />
      </CampoFormulario>

      <CampoFormulario
        id="categoria-plan"
        etiqueta="Categoría"
        error={errores.categoria}
      >
        <select
          id="categoria-plan"
          data-testid="campo-categoria-plan"
          className={claseCampo}
          value={datos.categoria}
          onChange={(evento) => onCampo('categoria', evento.target.value)}
        >
          {categoriasPlan.map((categoria) => (
            <option key={categoria} value={categoria}>
              {categoria}
            </option>
          ))}
        </select>
      </CampoFormulario>

      <CampoFormulario
        id="repeticiones-plan"
        etiqueta="Repeticiones"
        error={errores.repeticiones}
      >
        <input
          id="repeticiones-plan"
          data-testid="campo-repeticiones-plan"
          className={claseCampo}
          inputMode="numeric"
          value={datos.repeticiones}
          onChange={(evento) => onCampo('repeticiones', evento.target.value)}
        />
      </CampoFormulario>

      <CampoFormulario
        id="calorias-plan"
        etiqueta="Calorías estimadas"
        error={errores.caloriasQuemadas}
      >
        <input
          id="calorias-plan"
          data-testid="campo-calorias-plan"
          className={claseCampo}
          inputMode="numeric"
          value={datos.caloriasQuemadas}
          onChange={(evento) => onCampo('caloriasQuemadas', evento.target.value)}
        />
      </CampoFormulario>

      <Boton tipo="submit" data-testid="guardar-plan" deshabilitado={enviando}>
        {enviando ? 'Guardando ejercicio…' : 'Agregar ejercicio'}
      </Boton>
    </form>
  )
}

export default FormularioPlan
