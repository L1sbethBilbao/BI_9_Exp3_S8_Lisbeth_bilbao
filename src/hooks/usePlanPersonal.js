import { useApolloClient } from '@apollo/client/react'
import { useEffect, useState } from 'react'
import { OBTENER_DETALLE_ENTRENAMIENTO } from '../graphql/operaciones.js'
import { obtenerEntrenamientoPorId } from '../services/obtenerEntrenamientos.js'
import { calcularTotalesPlan } from '../util/calcularTotalesPlan.js'
import { leerPlanPersonal } from '../util/planPersonal.js'

export default function usePlanPersonal() {
  const client = useApolloClient()
  const [plan] = useState(() => leerPlanPersonal())
  const [ejercicios, setEjercicios] = useState([])
  const [cargando, setCargando] = useState(Boolean(plan))
  const [error, setError] = useState('')
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    if (!plan) {
      return undefined
    }

    const controller = new AbortController()

    Promise.all(
      plan.ids.map(async (id) => {
        const ficha = await obtenerEntrenamientoPorId(id, controller.signal)
        const resultado = await client.query({
          query: OBTENER_DETALLE_ENTRENAMIENTO,
          variables: { id, simularError: false },
          fetchPolicy: 'network-only',
        })

        return {
          ...ficha,
          caloriasQuemadas:
            resultado.data?.detalleEntrenamiento?.caloriasQuemadas ?? 0,
        }
      }),
    )
      .then((datos) => {
        setEjercicios(datos)
      })
      .catch((err) => {
        if (err.name === 'AbortError') {
          return
        }
        setError(err.message || 'No fue posible cargar tu plan de entrenamiento.')
        setEjercicios([])
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setCargando(false)
        }
      })

    return () => controller.abort()
  }, [client, intento, plan])

  return {
    plan,
    ejercicios,
    totales: calcularTotalesPlan(ejercicios),
    cargando,
    error,
    reintentar: () => {
      setCargando(true)
      setError('')
      setIntento((valor) => valor + 1)
    },
  }
}
