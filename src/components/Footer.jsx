import Logo from './Logo.jsx'

function Footer() {
  return (
    <footer className="border-t border-(--color-borde) bg-(--color-superficie)">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-2 px-4 py-6 text-center">
        <Logo className="h-10 w-auto" />
        <p className="m-0 max-w-md text-sm text-(--color-texto-suave)">
          Catálogo por tren, registro de ejercicios y plan personal de entrenamiento.
        </p>
        <p className="m-0 text-xs text-(--color-texto-suave)">
          Exp3_S8_Lisbeth_bilbao · Desarrollo Frontend II · Semana 8
        </p>
      </div>
    </footer>
  )
}

export default Footer
