// class declaration
class Cliente {

    #nombre; // propiedad privada

    constructor(nombre, saldo) {
        this.#nombre = nombre;
        this.saldo = saldo;
    }

    // metodo para setear informacion privada
    setNombre(nombre) {
        this.#nombre = nombre;
    }

    // metodo para obtener propiedad privada
    getNombre() {
        return this.#nombre;
    }

}

// instancia de la clase
const Juan = new Cliente('Juan', 400);
console.log(Juan.getNombre());

Juan.setNombre('Juan Carlos');
console.log(Juan.getNombre());