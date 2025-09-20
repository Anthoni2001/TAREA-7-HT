const { calcularDescuento } = require('./descuento');

describe('Pruebas para Clases de Equivalencia y Valores Frontera', () => {

    // Pruebas para valores frontera y dentro de las clases válidas
    test('Debe retornar 0% de descuento para 1 producto (frontera inferior)', () => {
        expect(calcularDescuento(1)).toBe(0);
    });

    test('Debe retornar 0% de descuento para 10 productos (frontera superior)', () => {
        expect(calcularDescuento(10)).toBe(0);
    });

    test('Debe retornar 5% de descuento para 11 productos (frontera inferior)', () => {
        expect(calcularDescuento(11)).toBe(5);
    });

    test('Debe retornar 5% de descuento para 50 productos (frontera superior)', () => {
        expect(calcularDescuento(50)).toBe(5);
    });

    test('Debe retornar 10% de descuento para 51 productos (frontera inferior)', () => {
        expect(calcularDescuento(51)).toBe(10);
    });

    test('Debe retornar 10% de descuento para 100 productos (frontera superior)', () => {
        expect(calcularDescuento(100)).toBe(10);
    });

    test('Debe retornar 15% de descuento para 101 productos (frontera inferior)', () => {
        expect(calcularDescuento(101)).toBe(15);
    });

    test('Debe retornar 15% de descuento para 200 productos (valor dentro de la clase)', () => {
        expect(calcularDescuento(200)).toBe(15);
    });

    // Pruebas para clases inválidas
    test('Debe lanzar un error para cantidad negativa', () => {
        expect(() => calcularDescuento(-5)).toThrow('La cantidad debe ser un número positivo.');
    });

    test('Debe lanzar un error para un valor no numérico', () => {
        expect(() => calcularDescuento('cien')).toThrow('La cantidad debe ser un número positivo.');
    });

    test('Debe lanzar un error para cero', () => {
        expect(() => calcularDescuento(0)).toThrow('La cantidad debe ser un número positivo.');
    });
});