// los prototipes permiten asignar funciones especificas para cada 
// "modelo"


function clienteConst(nombre, saldo) {
    this.nombre = nombre
    this.saldo = saldo
}

function empresaConst(nombre, saldo, categoria) {
    this.nombre = nombre
    this.saldo = saldo
    this.categoria = categoria
}

const san = new clienteConst('san', 50)
const empresa = new empresaConst('emp', 10, 'learn')

function formatCliente(cliente) {
    const {nombre, saldo} = cliente
    return `El cliente ${nombre} tiene saldo de ${saldo}`
}

function formatEmpresa(empresa) {
    const {nombre, saldo, categoria} = empresa
    return `La empresa ${nombre} es de ${categoria} y tiene saldo de ${saldo}`
}

console.log(formatCliente(san))
console.log(formatEmpresa(empresa))