const diaHoy = new Date()

moment.locale('es')
console.log(moment().format('MMMM D YYYY hh:mm:ss a'))

console.log(moment().format('llll', diaHoy))

console.log(moment().add(3, 'days').calendar())