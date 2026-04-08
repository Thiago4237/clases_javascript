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

const san = new cliente('san', 50)
console.log(san)
console.log(san.tipoCliente())
console.log(san.nombreClienteSaldo())
console.log(san.retiroSaldo(10))

