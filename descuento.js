/**
 * Calcula el porcentaje de descuento basado en la cantidad de productos.
 * @param {number} cantidad - La cantidad de productos comprados.
 * @returns {number} El porcentaje de descuento.
 */
function calcularDescuento(cantidad) {
    if (typeof cantidad !== 'number' || cantidad <= 0) {
        // La validación ahora incluye el cero y los números negativos
        throw new Error('La cantidad debe ser un número positivo.');
    }

    if (cantidad >= 1 && cantidad <= 10) {
        // Clase válida 1
        return 0;
    } else if (cantidad >= 11 && cantidad <= 50) {
        // Clase válida 2
        return 5;
    } else if (cantidad >= 51 && cantidad <= 100) {
        // Clase válida 3
        return 10;
    } else if (cantidad > 100) {
        // Clase válida 4
        return 15;
    }
}

module.exports = { calcularDescuento };