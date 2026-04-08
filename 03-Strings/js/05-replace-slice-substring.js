const producto = "Monitor 20 pulgadas";

// remplazar texto de cadena en zona visual no desde bd 
console.log(producto.replace("pulgadas", '\"'));
console.log(producto.replace("Monitor", 'monitor curvo'));

// extraer seccion de una cadena de texto (posicion inicial, posicion final) --> en index 
console.log(producto.slice(0, 10)); // corta segun posiciones indicadas
console.log(producto.slice(8)); // corta del 8 en adelante 
console.log(producto.slice(2, 1)); // no hace nada ya que es mayor la pos inicial a la final

// extraer seccion pero con alternativa substring
console.log(producto.substring(0, 10));
console.log(producto.substring(2, 1)); // es mas intuitivo que slice y toma como si lo organizara

// forma de sacar el valor inicial del string
const usuario = "Santiago";
console.log(usuario.substring(0, 1)); // primer letra 
console.log(usuario.charAt(0)); // tambien saca la primer letra 