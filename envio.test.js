const { determinarTipoEnvio } = require('./envio');

describe('Pruebas para la Tabla de Decisión de Envíos', () => {

    // Regla 1: VIP, Monto >= $50, En Ciudad -> Envío Gratis
    test('Regla 1: Cliente VIP con pedido grande en ciudad tiene envío gratis', () => {
        expect(determinarTipoEnvio(true, 50, true)).toBe('Envío Gratis');
    });

    // Regla 2: VIP, Monto >= $50, Fuera de Ciudad -> Envío Estándar
    test('Regla 2: Cliente VIP con pedido grande fuera de ciudad tiene envío estándar', () => {
        expect(determinarTipoEnvio(true, 50, false)).toBe('Envío Estándar');
    });

    // Regla 3: VIP, Monto < $50, En Ciudad -> Envío Estándar
    test('Regla 3: Cliente VIP con pedido pequeño en ciudad tiene envío estándar', () => {
        expect(determinarTipoEnvio(true, 49.99, true)).toBe('Envío Estándar');
    });

    // Regla 4: VIP, Monto < $50, Fuera de Ciudad -> Envío Estándar
    test('Regla 4: Cliente VIP con pedido pequeño fuera de ciudad tiene envío estándar', () => {
        expect(determinarTipoEnvio(true, 49.99, false)).toBe('Envío Estándar');
    });

    // Regla 5: NO VIP, Monto >= $50, En Ciudad -> Envío Gratis
    test('Regla 5: Cliente no VIP con pedido grande en ciudad tiene envío gratis', () => {
        expect(determinarTipoEnvio(false, 50, true)).toBe('Envío Gratis');
    });

    // Regla 6: NO VIP, Monto >= $50, Fuera de Ciudad -> Envío Estándar
    test('Regla 6: Cliente no VIP con pedido grande fuera de ciudad tiene envío estándar', () => {
        expect(determinarTipoEnvio(false, 50, false)).toBe('Envío Estándar');
    });

    // Regla 7: NO VIP, Monto < $50, En Ciudad -> Envío Estándar
    test('Regla 7: Cliente no VIP con pedido pequeño en ciudad tiene envío estándar', () => {
        expect(determinarTipoEnvio(false, 49.99, true)).toBe('Envío Estándar');
    });

    // Regla 8: NO VIP, Monto < $50, Fuera de Ciudad -> Envío Estándar
    test('Regla 8: Cliente no VIP con pedido pequeño fuera de ciudad tiene envío estándar', () => {
        expect(determinarTipoEnvio(false, 49.99, false)).toBe('Envío Estándar');
    });
});