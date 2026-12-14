const CLAVE = 'pulso-fit-plan-personal'

export function guardarPlanPersonal(plan) {
  sessionStorage.setItem(CLAVE, JSON.stringify(plan))
}

export function leerPlanPersonal() {
  try {
    const crudo = sessionStorage.getItem(CLAVE)
    if (!crudo) {
      return null
    }
    const plan = JSON.parse(crudo)
    if (!plan?.nombre || !Array.isArray(plan.ids) || plan.ids.length === 0) {
      return null
    }
    return { nombre: plan.nombre, ids: plan.ids.map(String) }
  } catch {
    return null
  }
}

export function borrarPlanPersonal() {
  sessionStorage.removeItem(CLAVE)
}
