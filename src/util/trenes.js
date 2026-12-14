export const TRENES = ['superior', 'inferior']

export const etiquetasTren = {
  superior: 'Tren superior',
  inferior: 'Tren inferior',
}

export function formatearTren(tren) {
  return etiquetasTren[tren] ?? 'Tren no indicado'
}

export function agruparPorTren(lista) {
  return {
    superior: lista.filter((item) => item.tren === 'superior'),
    inferior: lista.filter((item) => item.tren === 'inferior'),
  }
}
