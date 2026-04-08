const meses1 = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio'];
const meses2 = ['Agosto', 'Septiembre']
const meses3 = ['Octubre', 'Noviembre', 'Diciembre']

// usando concat
let mesesA = meses1.concat(meses2, meses3, 'otro')
console.log(mesesA)

// usando el spreed operator
// se puede agregar la cadena pero no ponga los 3 puntos ya que se agrega como array por letra
mesesB = [...meses1, ...meses2, ...meses3, 'otro mes', ...'otro'] 
console.log(mesesB)

// el orden en el que se pasan los valores es importante 
