// inicializar variable
var producto = "Monitor de 24 Pulgadas";
console.log(producto);

// reasignarla
producto = "Monitor de 19 Pulgadas";
console.log(producto);

// js no conoce de tipado
producto = 20;
console.log(producto);

// inicializacion sin valor para posterior asignacion 
var disponible;
disponible = true;
disponible = false;

// incializacion de multiples variables original
var categoria1 = "Computadoras";
var marca1 = "Marca Famosa";
var calificacion1 = 5;

// incializacion de multiples variables rapido y directo
var categoria = "Computadoras", 
    marca = "Marca Famosa", 
    calificacion = 5
;

// variables con mas de una palabra
var nombreproducto = "Monitor HD"; // no recomendado
var nombreProducto = "Monitor HD"; // camel case (tradicional)
var nombre_producto = "Monitor HD"; // underscore o snake case
var NombreProducto = "Monitor HD"; // pascal case (clases)