const busqueda = document.querySelector('.busqueda')

busqueda.addEventListener('keydown', () => {
    console.log('apreto tecla')
})

busqueda.addEventListener('keyup', () => {
    console.log('solto tecla')
})

busqueda.addEventListener('blur', () => {
    console.log('salio del campo')
})

busqueda.addEventListener('copy', () => {
    console.log('copio')
})

busqueda.addEventListener('paste', () => {
    console.log('pego')
})

busqueda.addEventListener('cut', () => {
    console.log('corto')
})

// se ejecuta siempre excepto al blur (copiar, pegar, cortar,...)
busqueda.addEventListener('input', (e) => {
    console.log(e.type) // donde escribo
    console.log(e.target) // donde escribo detallado
    console.log(e.target.value) // que escribo
})