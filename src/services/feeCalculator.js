/**
 * Calcula el monto del alquiler basado en las reglas:
 * - 0 a 60 minutos: 10 Bs
 * - Después de 60 minutos: 5 Bs por cada bloque de 15 minutos o fracción.
 *
 * @param {Date|string} horaInicio
 * @param {Date|string} horaFin
 * @returns {number}
 */
export const calcularMonto = (horaInicio, horaFin) => {
  const inicio = new Date(horaInicio);
  const fin = new Date(horaFin);

  // Validación básica (por si algo viene mal)
  if (isNaN(inicio) || isNaN(fin)) {
    console.error('Fechas inválidas:', horaInicio, horaFin);
    return 0;
  }

  const minutos = Math.ceil((fin - inicio) / (1000 * 60));

  if (minutos <= 60) return 10;

  const extra = minutos - 60;
  const bloques = Math.ceil(extra / 15);

  return 10 + bloques * 5;
};
