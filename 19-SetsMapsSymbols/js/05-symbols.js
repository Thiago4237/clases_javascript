// symbols
// permite crear una propiedad unica 
// nno se crea con new

const sym = Symbol('1')
const sym2 = Symbol('1')

// ningun symbol es igual a otro, aunque tengan la misma descripcion
if (sym === sym2) {
    console.log('son iguales');
} 
else {
    console.log('no son iguales');
}

const nombre = Symbol();
const apellido = Symbol();

const persona = {}

// agregar symbols como llave de objeto 

persona[nombre] = 'Santiago';
persona[apellido] = 'Loaiza';

persona.saldo = 500; // propiedad normal

// para acceder a los symbols se hace con corchetes
console.log(persona[nombre]);
console.log(persona.nombre); // da un undefined porque no existe una propiedad normal con ese nombre

// las propiedades con symbol no son iterables (como si fueran privadas)
for (let propiedad in persona) {
    console.log(propiedad);
}

// definir descripcion de symbol
const nombreCliente = Symbol('nombre del cliente');
const cliente = {}

cliente[nombreCliente] = 'Santiago';

console.log(cliente); // Santiago
console.log(cliente[nombreCliente]); // Santiago