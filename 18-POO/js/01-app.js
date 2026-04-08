// class declaration
class Cliente {

    constructor(nombre, saldo) {
        this.nombre = nombre;
        this.saldo = saldo;
    }

    mostrarInformacion() {
        return `Cliente: ${this.nombre}, tu saldo es de: $${this.saldo}`;
    }

    // propiedad estatica --> puede llamarse sin instanciar pero no con instancia
    static bienvenida() {
        return 'Bienvenido al cajero';
    }

}

// class expression --> menos comun
const Cliente2 = class {}

// instancia de la clase
const Juan = new Cliente('Juan', 400); // se le pasan los argumentos del constructor
Juan.mostrarInformacion();