// el parentesis siempre debe ir si no hay parametros o son mas de un parametro

const reproductor = {
    cancion: '',
    reproducir: () => console.log("reproduciendo"),
    reproducirId: (id) => console.log(`reproduciendo la del id ${id}`),
    pausa: () => console.log("pausando"),
    borrar: (id) => console.log(`borrar cancion ${id}`),
    crearPLayList: (nombre) => console.log(`crear playlist ${nombre}`),
    reproducirPlayList: (nombre) => console.log(`sonando playlist ${nombre}`),

    set nuevaCancion(cancion) {
        this.cancion = cancion;
        console.log(`añadiendo cancion ${cancion}`)
    },
    get obtenerCancion() {
        console.log(`${this.cancion}`)
    }
}

// get y set no requiere parentesis
reproductor.nuevaCancion = 'cancion nueva';
reproductor.obtenerCancion;

reproductor.reproducir();
reproductor.reproducirId(30);
reproductor.pausa();
reproductor.borrar(20);
reproductor.crearPLayList("moddd");
reproductor.reproducirPlayList("moddd");