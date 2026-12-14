export function calcularTotalesPlan(items) {
  return items.reduce(
    (totales, item) => ({
      calorias: totales.calorias + Number(item.caloriasQuemadas || 0),
      minutos: totales.minutos + Number(item.duracionMinutos || 0),
    }),
    { calorias: 0, minutos: 0 },
  )
}
