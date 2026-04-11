// IIFE
// sirve para dejar la logica de un archivo privada y no mezclar con otras clases 
// a no ser que se argegue la informacion de forma global con window
// asi se define (Function(){})();

// otra forma es indicar que el archivo es un module en la instancia del html y usar export
export const nombre = 'san';
export const ahorro = 200;

export function mostrarInformacion(nombreC, ahorroC) {
    return `Cliente ${nombreC}, ahorro: ${ahorroC}`
}

export function tieneSaldo(ahorroC) {
    console.log((saldoC > 0 ? '' : 'NO') + 'tiene saldo')
}

export class Cliente {
    constructor(nombreC, ahorroC) {
        this.nombre = nombreC
        this.ahorro = ahorroC
    }

    mostrarInformacion() {
        return `Cliente ${this.nombre}, ahorro: ${this.ahorro}`
    }

}

// cada archivo puede tener multiples exports, pero tambien existe el export default
export default function nuevaFuncion() {
    console.log('export default')
}