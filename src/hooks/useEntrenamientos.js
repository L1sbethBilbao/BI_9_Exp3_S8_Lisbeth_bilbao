import { useCallback, useEffect, useState } from 'react'
import { obtenerEntrenamientos } from '../services/obtenerEntrenamientos.js'

export default function useEntrenamientos(tipoError = '') {
  const [entrenamientos, setEntrenamientos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  const aplicarResultado = useCallback((promesa, signal) => {
    return promesa
      .then((datos) => {
        setEntrenamientos(datos)
        setError('')
        return datos
      })
      .catch((err) => {
        if (err.name === 'AbortError') {
          return
        }
        setError(err.message)
      })
      .finally(() => {
        if (!signal?.aborted) {
          setCargando(false)
        }
      })
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    aplicarResultado(
      obtenerEntrenamientos(tipoError, controller.signal),
      controller.signal,
    )
    return () => controller.abort()
  }, [aplicarResultado, tipoError])

  const reintentar = useCallback(() => {
    setCargando(true)
    setError('')
    return aplicarResultado(obtenerEntrenamientos(''))
  }, [aplicarResultado])

  return { entrenamientos, cargando, error, reintentar }
}
