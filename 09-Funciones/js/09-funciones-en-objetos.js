const reproductor = {
    reproducir: function () {
        console.log("reproduciendo");
    },
    reproducirId: function (id) {
        console.log(`reproduciendo la del id ${id}`);
    },
    pausa: function () {
        console.log("pausando");
    },
    borrar: function (id) {
        console.log(`borrar cancion ${id}`);
    },
    crearPLayList: function (nombre) {
        console.log(`crear playlist ${nombre}`)
    },
    reproducirPlayList: function (nombre) {
        console.log(`sonando playlist ${nombre}`);
    }
}

reproductor.reproducir();
reproductor.reproducirId(30);
reproductor.pausa();
reproductor.borrar(20);
reproductor.crearPLayList("moddd");
reproductor.reproducirPlayList("moddd");