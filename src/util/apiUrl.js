/** Construye URLs de API respetando el base path de Vite. */
export function apiUrl(ruta) {
  const base = import.meta.env.BASE_URL || '/'
  const limpia = String(ruta).replace(/^\//, '')
  return `${base}${limpia}`
}
