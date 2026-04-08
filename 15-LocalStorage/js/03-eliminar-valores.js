// para eliminar se hace uso de la clave del valor 
localStorage.removeItem('nombre')

// localstorage no puede ser actualizado por ende se 
// obtiene la info, se elimina, se modifica el valor y se crea 
// de nuevo 


const mesesArr = JSON.parse(localStorage.getItem('meses'))
console.log(mesesArr)
mesesArr.push('abr')
console.log(mesesArr)
localStorage.setItem('meses', JSON.stringify(mesesArr))


// elimina todo lo de localstorage
localStorage.clear()