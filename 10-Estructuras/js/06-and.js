const usuario = true;
const puedePAgar = false;

if (usuario && puedePAgar) {
    console.log("paga");
}
else if (usuario && !puedePAgar) {
    console.log("usuario pero no puede pagar");
}
else if (!usuario && puedePAgar) {
    console.log("no usuario pero puede pagar");
}
else {
    console.log("no paga");
}