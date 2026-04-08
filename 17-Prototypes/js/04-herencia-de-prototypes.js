// la diferencia entre el function y arrow functione es que el 
// arrow busca en lo global y el function en el obj actual


function cliente(nombre, saldo) {
    this.nombre = nombre
    this.saldo = saldo
}


// se pueden registrar prototipes normales o que reciban parametros
cliente.prototype.tipoCliente = function() {
    let tipo;

    if (this.saldo > 10) {
        tipo: 'gold'
    }
    else if (this.saldo > 5) {
        tipo: 'plata'
    }
    else {
        tipo: 'normal'
    }

    return tipo
}

cliente.prototype.nombreClienteSaldo = function() {
    return `el cliente ${this.nombre} tiene ${this.saldo}, es de tipo ${this.tipoCliente()}`
}

cliente.prototype.retiroSaldo = function(retira) {
    this.saldo -= retira
}


// se hereda de persona a cliente pero cliente no hereda de persona

// forma de heredar constructor de otro prototype
function persona(nombre, saldo, telefono) {
    cliente.call(this, nombre, saldo)
    this.telefono = telefono
}

// esto se debe clonar antes de instanciar
persona.prototype = Object.create(cliente.prototype)
persona.prototype.constructor = cliente

// registro  propio de persona 
persona.prototype.telefono = function() {
    return `el telefono es ${this.telefono}`
}

// cracion de instancia
const san = new persona('san', 5000, 321321321)
console.log(san)