// las fechas se usan con Date
const diaHoy = new Date()
const diaNumeros = new Date('1-18-2026')
const diaNombre = new Date('junary 5 2000')

// las fechas son objetos 
let valor
valor = diaHoy

// opciones mas usadas
valor = diaHoy.getFullYear()
valor = diaHoy.getMonth() // enero es el cero 
valor = diaHoy.getMinutes()
valor = diaHoy.getHours()
valor = diaHoy.getTime() // milisegundos desde 1970
valor = diaHoy.toLocaleDateString() // formato de fecha al pais 
valor = diaHoy.toLocaleTimeString() // formato hora al pais 

// si se mira el objeto de NEW DATE se puede verificar todas 
// las funciones disponibles

// se pueden usar los set se usan para modificar 

valor = Date.now() // no se necesita instancia 

console.log(valor)