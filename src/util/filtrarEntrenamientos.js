export function filtrarEntrenamientos(lista, { busqueda = '', categoria = 'todas' } = {}) {
  const termino = busqueda.trim().toLowerCase()

  return lista.filter((item) => {
    const coincideCategoria =
      categoria === 'todas' || item.categoria === categoria
    const texto = [
      item.titulo,
      item.categoria,
      item.tren,
      item.musculos,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
    const coincideBusqueda = termino.length === 0 || texto.includes(termino)

    return coincideCategoria && coincideBusqueda
  })
}
