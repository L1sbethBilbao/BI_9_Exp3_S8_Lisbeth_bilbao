import { useEffect, useRef, useState } from 'react'
import { crearEntrenamiento } from '../services/crearEntrenamiento.js'
import { validarPlan } from '../util/validarPlan.js'

const inicial = {
  titulo: '',
  tren: 'superior',
  musculos: '',
  duracionMinutos: '',
  categoria: 'fuerza',
  repeticiones: '',
  caloriasQuemadas: '',
}

export default function useRegistrarPlan() {
  const [datos, setDatos] = useState(inicial)
  const [errores, setErrores] = useState({})
  const [errorEnvio, setErrorEnvio] = useState('')
  const [enviando, setEnviando] = useState(false)
  const controllerRef = useRef(null)

  useEffect(() => {
    return () => controllerRef.current?.abort()
  }, [])

  function actualizarCampo(campo, valor) {
    setDatos((actual) => ({ ...actual, [campo]: valor }))
  }

  async function registrar() {
    const fecha = new Date().toISOString().slice(0, 10)
    const resultado = validarPlan({ ...datos, fecha })

    if (!resultado.valido) {
      setErrores(resultado.errores)
      setErrorEnvio('')
      return null
    }

    controllerRef.current?.abort()
    const controller = new AbortController()
    controllerRef.current = controller

    setErrores({})
    setErrorEnvio('')
    setEnviando(true)

    try {
      const creado = await crearEntrenamiento(
        resultado.datosLimpios,
        controller.signal,
      )
      setDatos(inicial)
      return creado
    } catch (error) {
      if (error.name === 'AbortError') {
        return null
      }
      setErrorEnvio(error.message)
      return null
    } finally {
      if (!controller.signal.aborted) {
        setEnviando(false)
      }
    }
  }

  return {
    datos,
    errores,
    errorEnvio,
    enviando,
    actualizarCampo,
    registrar,
  }
}
