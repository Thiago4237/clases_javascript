const numero1 = "20";
const numero2 = "20.2";
const numero3 = "Uno";
const numero4 = 20;

console.log(typeof numero1); // indica el tipo de dato

console.log(Number.parseInt(numero1)); // convierte a entero
console.log(Number.parseFloat(numero2)); // convierte a decimal
console.log(Number.parseInt(numero3)); // no deja convertir

// revisar si un numero es entero o decimal
console.log(Number.isInteger(numero4)); // true
console.log(Number.isInteger(numero2)); // false