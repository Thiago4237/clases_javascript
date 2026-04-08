const producto = "Monitor 20 pulgadas";

// repeat permite repetir una cadena de texto
const texto = "En promocion ".repeat(3); // el valor es redondeado a un int

console.log(texto);
console.log(`${producto} ${texto} !!!`);


// split permite dividir el string, indicar el caracter o patron divisor
const actividad = "Estoy aprendiendo JavaScript Moderno";
console.log(actividad.split(" "));

const hobbies = "Leer, caminar, escuchar musica, escribir, aprender a programar";
console.log(hobbies.split(", "));

const tweet = "qwertyy #qw";
console.log(tweet.split("#"));