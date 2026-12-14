function detalle(id, calorias, nombre, repeticiones, musculos) {
  return {
    id: String(id),
    caloriasQuemadas: calorias,
    musculos,
    ejercicios: [{ id: `e-${id}-1`, nombre, repeticiones, musculos }],
  }
}

const detallesMock = {
  1: detalle(1, 140, 'Press de banca', 10, 'Pecho, hombro anterior y tríceps'),
  2: detalle(2, 110, 'Flexiones de brazos', 12, 'Pecho, hombros y tríceps'),
  3: detalle(3, 120, 'Remo con mancuerna', 12, 'Espalda y bíceps'),
  4: detalle(4, 130, 'Dominadas', 8, 'Dorsales y bíceps'),
  5: detalle(5, 125, 'Press militar', 10, 'Hombros y tríceps'),
  6: detalle(6, 80, 'Elevaciones laterales', 12, 'Hombros'),
  7: detalle(7, 75, 'Curl de bíceps', 12, 'Brazos'),
  8: detalle(8, 60, 'Plancha abdominal', 3, 'Zona media / core'),
  9: detalle(9, 160, 'Sentadilla', 12, 'Cuádriceps, glúteos y core'),
  10: detalle(10, 150, 'Peso muerto rumano', 10, 'Isquiotibiales, glúteos y espalda baja'),
  11: detalle(11, 140, 'Zancadas', 12, 'Cuádriceps, glúteos y estabilidad'),
  12: detalle(12, 100, 'Puente de glúteo', 12, 'Glúteos e isquiotibiales'),
  13: detalle(13, 90, 'Extensión de cuádriceps', 12, 'Parte frontal del muslo'),
  14: detalle(14, 90, 'Curl femoral', 12, 'Parte posterior del muslo'),
  15: detalle(15, 70, 'Elevación de talones', 15, 'Pantorrillas'),
}

export default detallesMock
