// localstorage puede sobrevivir al apagado del pc
// sesion storage no sobrevice al cierre de pagina o navegador

// para obtener los valores es por medio de get item con la clave
const nombre = localStorage.getItem('nombre')
const obj = localStorage.getItem('producto')
const arreglo = localStorage.getItem('meses')

console.log(nombre)

// con el json.parse se puede obtener el tipo original si cumple con el formato
console.log(JSON.parse(obj))
console.log(JSON.parse(arreglo))
