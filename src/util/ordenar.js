export function ordenarPorTitulo(lista) {
  return [...lista].sort((a, b) =>
    String(a.titulo).localeCompare(String(b.titulo), 'es'),
  )
}

export function ordenarPorDuracion(lista) {
  return [...lista].sort(
    (a, b) => Number(a.duracionMinutos) - Number(b.duracionMinutos),
  )
}

export function ordenarPorCategoria(lista) {
  return [...lista].sort((a, b) =>
    String(a.categoria).localeCompare(String(b.categoria), 'es'),
  )
}

export function ordenarPorFecha(lista) {
  return [...lista].sort((a, b) => String(b.fecha).localeCompare(String(a.fecha)))
}
