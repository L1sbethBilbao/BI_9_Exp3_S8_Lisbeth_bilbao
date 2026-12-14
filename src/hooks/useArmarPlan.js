import { useMemo, useState } from 'react'
import useEntrenamientos from './useEntrenamientos.js'
import { agruparPorTren } from '../util/trenes.js'
import { guardarPlanPersonal } from '../util/planPersonal.js'
import { validarPlanPersonal } from '../util/validarPlanPersonal.js'

export default function useArmarPlan() {
  const { entrenamientos, cargando, error, reintentar } = useEntrenamientos()
  const [nombre, setNombre] = useState('')
  const [ids, setIds] = useState([])
  const [errores, setErrores] = useState({})

  const grupos = useMemo(() => agruparPorTren(entrenamientos), [entrenamientos])

  function alternarEjercicio(id) {
    const valor = String(id)
    setIds((actual) =>
      actual.includes(valor)
        ? actual.filter((item) => item !== valor)
        : [...actual, valor],
    )
  }

  function confirmar() {
    const resultado = validarPlanPersonal({ nombre, ids })
    if (!resultado.valido) {
      setErrores(resultado.errores)
      return null
    }

    setErrores({})
    guardarPlanPersonal(resultado.datosLimpios)
    return resultado.datosLimpios
  }

  return {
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
  }
}
