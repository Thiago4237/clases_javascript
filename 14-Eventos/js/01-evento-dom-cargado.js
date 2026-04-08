console.log(1)

// espera a que todo cargue para ejecutar el codigo dentro del evento
document.addEventListener('DOMContentLoaded', () => {
    console.log(2)
})

console.log(3)

// al correr el orden de consola es 1 3 2 