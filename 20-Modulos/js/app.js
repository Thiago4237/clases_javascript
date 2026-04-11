// asi permite hacer uso de los modulos 
// se usa con {} por el tipo de export
// en las importaciones se puede agregar un alias usando la sintaxis cosaImportada as alias
import { nombre, ahorro, mostrarInformacion, tieneSaldo, Cliente } from './cliente.js'
// cuando no esta en llaves es un export default, el nombre no importa mucho ya que al ser el default se importa con un alias
import nuevaFuncion from './cliente.js'
import { Empresa } from './empresa.js'

console.log(nombre)
console.log(ahorro)

console.log(mostrarInformacion(nombre, ahorro))

tieneSaldo(ahorro)

const cliente = new Cliente(nombre, ahorro)
console.log(cliente)

console.log(cliente.mostrarInformacion())

const empresa = new Empresa('test', 500, 'educativo')
console.log(empresa)
console.log(empresa.mostrarInformacion())
