import { Route, Routes, useParams } from 'react-router'
import Footer from './components/Footer.jsx'
import Navigation from './components/Navigation.jsx'
import ArmarPlan from './pages/ArmarPlan.jsx'
import DetalleEntrenamiento from './pages/DetalleEntrenamiento.jsx'
import Entrenamientos from './pages/Entrenamientos.jsx'
import Inicio from './pages/Inicio.jsx'
import MiPlan from './pages/MiPlan.jsx'
import NoEncontrada from './pages/NoEncontrada.jsx'
import RegistrarPlan from './pages/RegistrarPlan.jsx'

function DetalleRuta() {
  const { id } = useParams()
  return <DetalleEntrenamiento key={id} />
}

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />

      <main className="grow">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/entrenamientos" element={<Entrenamientos />} />
          <Route path="/agregar-ejercicio" element={<RegistrarPlan />} />
          <Route path="/registrar" element={<RegistrarPlan />} />
          <Route path="/crear-entrenamiento" element={<ArmarPlan />} />
          <Route path="/armar" element={<ArmarPlan />} />
          <Route path="/ver-entrenamiento" element={<MiPlan />} />
          <Route path="/mi-plan" element={<MiPlan />} />
          <Route path="/entrenamientos/:id" element={<DetalleRuta />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App
