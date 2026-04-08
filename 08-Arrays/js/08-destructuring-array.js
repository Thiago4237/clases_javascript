const producto = {
    nombre: 'monitor',
    precio: 300,
    disponible: true,
};

const { nombre } = producto; 
console.log(nombre);


// destructuring con arrays
const numeros = [10,20,30,40,50];
console.log(numeros);

// en los array se usan los corchetes []
// en los array se puede usar el nombre que se quiera para las variables
// las variables se asignan en el orden del array
// si se deja la coma se salta el valor
const [primero, , tercero] = numeros;

console.log(primero);
console.log(tercero);

// puede guardarse los damas valores en otro array 
const [uno, dos, ...demas] = numeros;

console.log(uno);
console.log(dos);
console.log(demas);
