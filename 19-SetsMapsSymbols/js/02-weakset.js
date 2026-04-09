// weakset

const weakset = new WeakSet();

// al weakset solo se le pueden pasar objetos 
// no se pueden pasar tipos primitivos como string, number, boolean, etc

const cliente = {
    nombre: 'San',
    saldo: 500
}
// agregar
weakset.add(cliente);
// tiene 
weakset.has(cliente); // true
// cantidad registros (no tiene .size)
// eliminar
weakset.delete(cliente); // true

// los weaksets no son iterables 