// funciones que retornan valores

function sumar(a, b) {
    return a+b;
}

const resultado = sumar(2, 4);

console.log(resultado);


// ejemplo mas complejo 
let total = 0;

function agregarCarrito(precio) {
    return total +=  precio;
}
function calcularImpuesto(total) {
    return total * 1.15;
}

total = agregarCarrito(300);
total = agregarCarrito(100);
total = agregarCarrito(600);

const pagar = calcularImpuesto(total);

console.log(total);
console.log(pagar);