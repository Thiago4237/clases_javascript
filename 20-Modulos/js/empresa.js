import { Cliente } from './cliente.js'

// la importacion se puede usar con herencia
export class Empresa extends Cliente {
    
    constructor(nombre, ahorro, categoria) {
        super(nombre, ahorro)
        this.categoria = categoria
    }

    mostrarInformacion() {
        return `Cliente ${this.nombre} de tipo ${this.categoria}, ahorro: ${this.ahorro}`
    }

}