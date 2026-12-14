import { gql } from '@apollo/client'

export const OBTENER_DETALLE_ENTRENAMIENTO = gql`
  query ObtenerDetalleEntrenamiento($id: ID!, $simularError: Boolean = false) {
    detalleEntrenamiento(id: $id, simularError: $simularError) {
      id
      caloriasQuemadas
      musculos
      ejercicios {
        id
        nombre
        repeticiones
        musculos
      }
    }
  }
`
