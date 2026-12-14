const NOMBRE = /^[A-Za-zÁÉÍÓÚÜáéíóúüÑñ ]{2,40}$/

export function validarPlanPersonal({ nombre, ids }) {
  const errores = {}
  const nombreLimpio = String(nombre ?? '').trim()

  if (!NOMBRE.test(nombreLimpio)) {
    errores.nombre =
      'El nombre debe tener entre 2 y 40 letras, sin números ni símbolos.'
  }

  if (!Array.isArray(ids) || ids.length === 0) {
    errores.ids = 'Elige al menos un ejercicio de tren superior o inferior.'
  }

  return {
    valido: Object.keys(errores).length === 0,
    errores,
    datosLimpios: {
      nombre: nombreLimpio,
      ids: Array.isArray(ids) ? ids.map(String) : [],
    },
  }
}
