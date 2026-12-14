import { Link } from 'react-router'
import { clasesBaseBoton, variantesBoton } from './variantesBoton.js'

function EnlaceBoton({
  children,
  to,
  variante = 'primario',
  className = '',
  ...props
}) {
  const clasesVariante = variantesBoton[variante] ?? variantesBoton.primario

  return (
    <Link
      to={to}
      className={`${clasesBaseBoton} ${clasesVariante} ${className}`}
      {...props}
    >
      {children}
    </Link>
  )
}

export default EnlaceBoton
