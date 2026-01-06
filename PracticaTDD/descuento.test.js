const calcularDescuento = require('./descuento');

describe('Calculadora de Descuentos', () => {
    
    test('Si el monto es 300 o menos, NO aplica descuento', () => {
        expect(calcularDescuento(100)).toBe(100);
        expect(calcularDescuento(300)).toBe(300); 
    });

    test('Si el monto es mayor a 300, aplica 10% de descuento', () => {
     
        expect(calcularDescuento(400)).toBe(360);
    });

});