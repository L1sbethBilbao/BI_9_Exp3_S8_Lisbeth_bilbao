import { useQuery } from '@apollo/client/react'
import { useEffect, useState } from 'react'
import { OBTENER_DETALLE_ENTRENAMIENTO } from '../graphql/operaciones.js'
import { obtenerEntrenamientoPorId } from '../services/obtenerEntrenamientos.js'

export default function useDetalleEntrenamiento(id, simularErrorGraphql) {
  const [entrenamiento, setEntrenamiento] = useState(null)
  const [cargandoFicha, setCargandoFicha] = useState(true)
  const [errorFicha, setErrorFicha] = useState('')
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    obtenerEntrenamientoPorId(id, controller.signal)
      .then((datos) => {
        setEntrenamiento(datos)
        setErrorFicha('')
      })
      .catch((err) => {
        if (err.name === 'AbortError') {
          return
        }
        setErrorFicha(err.message)
        setEntrenamiento(null)
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setCargandoFicha(false)
        }
      })

    return () => controller.abort()
  }, [id, intento])

  const { data, loading, error, refetch } = useQuery(
    OBTENER_DETALLE_ENTRENAMIENTO,
    {
      variables: { id, simularError: Boolean(simularErrorGraphql) },
    },
  )

  function reintentar() {
    setCargandoFicha(true)
    setErrorFicha('')
    setIntento((valor) => valor + 1)
    refetch()
  }

  return {
    entrenamiento,
    detalle: data?.detalleEntrenamiento ?? null,
    cargando: cargandoFicha || loading,
    errorFicha,
    errorGraphql: error?.message ?? '',
    reintentar,
  }
}
