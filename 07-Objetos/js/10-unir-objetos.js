// unir dos objetos 
const producto = {
    nombre: 'monitor',
    precio: 300,
    disponible: true,
};

const medidas = {
    peso: '1kg',
    medida: '1m',
};

console.log(producto);
console.log(medidas);

// de esta forma se hace la union de dos objetos 
const resultado = Object.assign(producto, medidas); // une los dos objetos en uno solo
console.log(resultado);

// spreed operator o rest operator --> forma mas utilizada
const resultado2 = {...producto, ...medidas}; // toma copia de cada objeto y lo asigna en el otro

console.log(resultado2);