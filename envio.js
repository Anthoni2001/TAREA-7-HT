/**
 * Determina el tipo de envío (gratis o estándar) basado en las reglas de negocio.
 * @param {boolean} esVip - Verdadero si el cliente es VIP.
 * @param {number} monto - El monto total del pedido.
 * @param {boolean} esEnCiudad - Verdadero si la dirección de envío está en la ciudad.
 * @returns {string} El tipo de envío ("Envío Gratis" o "Envío Estándar").
 */
function determinarTipoEnvio(esVip, monto, esEnCiudad) {
    if (monto >= 50 && esEnCiudad) {
        return 'Envío Gratis';
    } else {
        return 'Envío Estándar';
    }
}

module.exports = { determinarTipoEnvio };