let DB;

document.addEventListener('DOMContentLoaded', () => {
    crmDB();

    setTimeout(() => {
        crearCliente()
    }, 3000)

})

function crmDB(){
    // crear la bd v 1
    let crm = window.indexedDB.open('crm', 1)

    // error
    crm.onerror = function() {
        console.log("error al crear la bd")
    }
    
    // correcto 
    crm.onsuccess = function () {
        console.log('bd creada')
        DB = crm.result
    }

    // configuracion db // solo se ejecuta una vez al crear
    crm.onupgradeneeded = function(e) {
        
        const db = e.target.result
        
        const objectStore = db.createObjectStore('crm', {
            keyPath: 'crm',
            autoIncrement: true
        })

        // definir columnas 
        objectStore.createIndex('nombre', 'nombre', { unique: false })
        objectStore.createIndex('email', 'email', { unique: true })
        objectStore.createIndex('telefono', 'telefono', { unique: false })
    }
}

// se trabaja usando transacciones 
function crearCliente() {
    
    let transaction = DB.transaction(['crm'], 'readwrite')
    
    transaction.oncomplete = function() {
        console.log('transaccion ok')
    }

    transaction.onerror = function () {
        console.log('error de transaccion ')
    }

    const objectStore = transaction.objectStore('crm')

    const nuevo = {
        telefono: 2123120,
        nombre: 'san',
        email: 'a@a.com'
    }

    const peticion = objectStore.add(nuevo)
    // const peticion = objectStore.put(nuevo)
    // const peticion = objectStore.delete(nuevo)

    console.log(peticion)

}