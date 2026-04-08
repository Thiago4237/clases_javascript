// for in --> itera sobre objetos 

const auto = {
    modelo: 'camaro',
    anio: 2025,
    motor: 'v8 6.0'
}

// asi saca las llaves del objeto
for( let prop in auto) {
    console.log(prop)
}

// asi saca los valores del objeto
for( let prop in auto) {
    console.log(`${auto[prop]}`)
}

// sintaxis mas simple usando entries
for (let [llave, valor] of Object.entries(auto)) {
    console.log(llave, ' -', valor)
}