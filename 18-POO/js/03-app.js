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

// herencia 
class Empresa extends Cliente {

    constructor(nombre, saldo, telefono, categoria) {
        super(nombre, saldo); // se llama al constructor de la clase padre
        this.telefono = telefono;
        this.categoria = categoria;
    }

    mostrarInformacion() {
        return `Empresa: ${this.nombre}, tu saldo es de: $${this.saldo}, tu telefono es: ${this.telefono}, tu categoria es: ${this.categoria}`;
    }

    // como se hereda una con el mismo nombre la sobreescribe
    static bienvenida() {
        return 'Bienvenido al cajero de empresa';
    }

}

// instancia de la clase
const Juan = new Cliente('Juan', 400);
const empresa = new Empresa('Udemy', 1000000, '555-555-5555', 'Educacion');

console.log(Juan.mostrarInformacion());
console.log(empresa.mostrarInformacion());