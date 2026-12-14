export function formatearDuracion(minutos) {
  const valor = Number(minutos)
  if (!Number.isFinite(valor) || valor < 0) {
    return 'Duración no disponible'
  }
  return `${valor} min`
}

export function formatearCalorias(calorias) {
  const valor = Number(calorias)
  if (!Number.isFinite(valor) || valor < 0) {
    return 'Calorías no disponibles'
  }
  return `${valor} kcal`
}

export function formatearCategoria(categoria) {
  if (!categoria) {
    return 'Sin categoría'
  }
  return String(categoria)
}

export function formatearFecha(fechaIso) {
  if (!fechaIso) {
    return 'Fecha no disponible'
  }

  const fecha = new Date(`${fechaIso}T12:00:00`)
  if (Number.isNaN(fecha.getTime())) {
    return 'Fecha no disponible'
  }

  return new Intl.DateTimeFormat('es-CL', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(fecha)
}
