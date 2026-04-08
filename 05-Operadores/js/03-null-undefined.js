// undefined
let numero;
console.log(typeof numero); // undefined
console.log(numero); // undefined

// null
let numero2 = null;
console.log(typeof numero2); // object
console.log(numero2); // null

// comparar null y undefined no estricta
console.log(numero == numero2); // true

// comparar null y undefined estricta
console.log(numero === numero2); // true
