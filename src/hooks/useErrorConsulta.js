import { useSearchParams } from 'react-router'

export default function useErrorConsulta() {
  const [searchParams, setSearchParams] = useSearchParams()
  const errorConsulta = searchParams.get('error') ?? ''

  function limpiarErrorConsulta() {
    if (errorConsulta) {
      setSearchParams({}, { replace: true })
    }
  }

  return { errorConsulta, limpiarErrorConsulta }
}
