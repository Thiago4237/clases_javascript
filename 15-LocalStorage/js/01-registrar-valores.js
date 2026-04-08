// solo se pueden guardar strings


// registro base de local storage
localStorage.setItem('nombre','santiago')

// guardado de un obj en el localstorage
const producto = {
    producto: 'monitor',
    precio: 300
}

const stringObj = JSON.stringify(producto)
localStorage.setItem('producto', stringObj)

// guardado de un array en el localstorage
const meses = ['ene', 'feb', 'mar']
const mesesString = JSON.stringify(meses)
localStorage.setItem('meses', mesesString)