import { useNavigate } from 'react-router'
import EstadoAlerta from '../components/EstadoAlerta.jsx'
import FormularioPlan from '../components/FormularioPlan.jsx'
import PageHeader from '../components/PageHeader.jsx'
import useRegistrarPlan from '../hooks/useRegistrarPlan.js'

function RegistrarPlan() {
  const navigate = useNavigate()
  const {
    datos,
    errores,
    errorEnvio,
    enviando,
    actualizarCampo,
    registrar,
  } = useRegistrarPlan()

  async function enviarPlan() {
    const creado = await registrar()
    if (creado?.id) {
      navigate(`/entrenamientos/${creado.id}`)
    }
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12">
      <PageHeader
        etiqueta="Catálogo"
        titulo="Agregar ejercicio"
        descripcion="Suma un ejercicio nuevo al Catálogo de ejercicios, con nombre, tren, músculos, duración, repeticiones y calorías. Después se puede elegir al crear tu entrenamiento."
        testIdTitulo="registrar-titulo"
      />

      {errorEnvio ? (
        <EstadoAlerta mensaje={errorEnvio} mostrarReintento={false} />
      ) : null}

      <FormularioPlan
        datos={datos}
        errores={errores}
        enviando={enviando}
        onCampo={actualizarCampo}
        onEnviar={enviarPlan}
      />
    </section>
  )
}

export default RegistrarPlan
