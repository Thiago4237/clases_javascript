// eventos del mause

const nav = document.querySelector('.navegacion')

// hace click
nav.addEventListener('click', () => {
    console.log('click en nav')
})

// entra en la zona 
nav.addEventListener('mouseenter', () => {
    console.log('entro en nav')
})

// sale de la zona
nav.addEventListener('mouseout', () => {
    console.log('salio de nav')
})

// apretar click
nav.addEventListener('mousedown', () => {
    console.log('dow en nav')
})

// soltar click
nav.addEventListener('mouseup', () => {
    console.log('up en nav')
})

// doble click
nav.addEventListener('dblclick', () => {
    console.log('doble click')
})

