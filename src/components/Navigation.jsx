import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import Logo from './Logo.jsx'

const enlaces = [
  { to: '/', label: 'Inicio', end: true, testId: 'nav-inicio' },
  { to: '/entrenamientos', label: 'Catálogo', testId: 'nav-entrenamientos' },
  { to: '/agregar-ejercicio', label: 'Agregar ejercicio', testId: 'nav-registrar' },
  { to: '/crear-entrenamiento', label: 'Crear mi entrenamiento', testId: 'nav-armar' },
  { to: '/ver-entrenamiento', label: 'Ver mi entrenamiento', testId: 'nav-mi-plan' },
]

function claseEnlace({ isActive }) {
  return isActive
    ? 'block rounded-md bg-(--color-primario-suave) px-3 py-2 text-sm font-semibold text-(--color-primario) lg:inline-block lg:whitespace-nowrap'
    : 'block rounded-md px-3 py-2 text-sm font-medium text-(--color-texto-suave) hover:bg-(--color-primario-suave) hover:text-(--color-primario) lg:inline-block lg:whitespace-nowrap'
}

function Navigation() {
  const { pathname } = useLocation()
  const [rutaAbierta, setRutaAbierta] = useState(null)
  const abierto = rutaAbierta === pathname

  function cerrarMenu() {
    setRutaAbierta(null)
  }

  function alternarMenu() {
    setRutaAbierta((actual) => (actual === pathname ? null : pathname))
  }

  useEffect(() => {
    if (!abierto) {
      return undefined
    }

    function cerrarConEscape(evento) {
      if (evento.key === 'Escape') {
        setRutaAbierta(null)
      }
    }

    document.addEventListener('keydown', cerrarConEscape)
    return () => document.removeEventListener('keydown', cerrarConEscape)
  }, [abierto])

  return (
    <header className="sticky top-0 z-20 border-b border-(--color-borde) bg-(--color-superficie)">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="inline-flex items-center no-underline">
          <Logo />
        </Link>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-(--color-borde) text-(--color-primario) lg:hidden"
          aria-expanded={abierto}
          aria-controls="menu-principal"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          data-testid="nav-menu"
          onClick={alternarMenu}
        >
          <span className="flex w-5 flex-col gap-1" aria-hidden="true">
            <span className="block h-0.5 w-full bg-current" />
            <span className="block h-0.5 w-full bg-current" />
            <span className="block h-0.5 w-full bg-current" />
          </span>
        </button>

        <nav
          id="menu-principal"
          aria-label="Menú principal"
          className={`${abierto ? 'block' : 'hidden'} w-full lg:block lg:w-auto`}
        >
          <ul className="m-0 flex list-none flex-col gap-1 p-0 lg:flex-row lg:flex-wrap lg:items-center lg:justify-end">
            {enlaces.map((enlace) => (
              <li key={enlace.to}>
                <NavLink
                  to={enlace.to}
                  end={enlace.end}
                  className={claseEnlace}
                  data-testid={enlace.testId}
                  onClick={cerrarMenu}
                >
                  {enlace.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Navigation
