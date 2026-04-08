const bool1 = true;
const bool2 = false;
const bool3 = "true";

console.log(typeof bool1);
console.log(bool1);

console.log(typeof bool2);
console.log(bool2);

console.log(typeof bool3);
console.log(bool3);

// los bool y los strings no se pueden hacer funcionar por similitud simple
// como los numeros y los strings
console.log(bool1 == bool3); // false

const bool4 = new Boolean(true); // crea un objeto no el valor primitivo
console.log(typeof bool4); // object
console.log(bool4); // [Boolean: true]