import { clasesBaseBoton, variantesBoton } from './variantesBoton.js'

function Boton({
  children,
  tipo = 'button',
  variante = 'primario',
  className = '',
  deshabilitado = false,
  ...props
}) {
  const clasesVariante = variantesBoton[variante] ?? variantesBoton.primario

  return (
    <button
      type={tipo}
      disabled={deshabilitado}
      className={`${clasesBaseBoton} disabled:cursor-not-allowed disabled:border-(--color-deshabilitado) disabled:bg-(--color-deshabilitado) disabled:text-(--color-deshabilitado-texto) ${clasesVariante} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Boton
