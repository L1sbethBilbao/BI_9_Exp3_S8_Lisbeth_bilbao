import { graphql } from 'msw/graphql'
import { delay, http, HttpResponse } from 'msw'
import {
  listarEntrenamientos,
  obtenerDetalle,
  obtenerEntrenamiento,
  registrarEntrenamiento,
} from '../data/almacenEntrenamientos.js'
import { GRAPHQL_ENDPOINT } from '../graphql/endpoint.js'
import { apiUrl } from '../util/apiUrl.js'
import { validarPlan } from '../util/validarPlan.js'

const apiGraphql = graphql.link(GRAPHQL_ENDPOINT)

async function simularLatencia(ms) {
  if (import.meta.env.MODE === 'test') {
    return
  }
  await delay(ms)
}

export const handlers = [
  http.get(apiUrl('api/entrenamientos'), async ({ request }) => {
    await simularLatencia(800)

    const url = new URL(request.url)
    const error = url.searchParams.get('error')

    if (error === '404') {
      return HttpResponse.json(
        { mensaje: 'El listado de entrenamientos no fue encontrado.' },
        { status: 404 },
      )
    }

    if (error === '500') {
      return HttpResponse.json(
        { mensaje: 'El servidor no está disponible para listar entrenamientos.' },
        { status: 500 },
      )
    }

    if (error === 'texto') {
      return new HttpResponse('fallo plano', {
        status: 500,
        headers: { 'Content-Type': 'text/plain' },
      })
    }

    return HttpResponse.json(listarEntrenamientos())
  }),

  http.post(apiUrl('api/entrenamientos'), async ({ request }) => {
    await simularLatencia(400)

    const cuerpo = await request.json()
    const resultado = validarPlan(cuerpo)

    if (!resultado.valido) {
      return HttpResponse.json(
        { mensaje: 'El plan enviado no es válido. Revisa los datos.' },
        { status: 400 },
      )
    }

    const creado = registrarEntrenamiento(resultado.datosLimpios)
    return HttpResponse.json(creado, { status: 201 })
  }),

  http.get(apiUrl('api/entrenamientos/:id'), async ({ params }) => {
    await simularLatencia(500)

    const entrenamiento = obtenerEntrenamiento(params.id)

    if (!entrenamiento) {
      return HttpResponse.json(
        { mensaje: `No se encontró el entrenamiento con id ${params.id}.` },
        { status: 404 },
      )
    }

    return HttpResponse.json(entrenamiento)
  }),

  apiGraphql.query(
    'ObtenerDetalleEntrenamiento',
    async ({ variables }) => {
      await simularLatencia(500)

      if (variables?.simularError) {
        return HttpResponse.json({
          errors: [
            {
              message:
                'No fue posible obtener el detalle del entrenamiento.',
              extensions: { code: 'ERROR_SIMULADO' },
            },
          ],
        })
      }

      const detalle = obtenerDetalle(variables?.id)

      if (!detalle) {
        return HttpResponse.json({
          data: { detalleEntrenamiento: null },
        })
      }

      return HttpResponse.json({
        data: { detalleEntrenamiento: detalle },
      })
    },
  ),
]
