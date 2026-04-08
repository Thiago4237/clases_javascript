// los obj tienen un prototipe

const cliente = {
    nombre: 'aa',
    val: 20
}

console.log(cliente)
console.log(typeof cliente)

function clienteConst(nombre, val) {
    this.nombre = nombre
    this.val = val
}

const san = new clienteConst('bbb', 50)
console.log(san)
console.log(typeof san)
