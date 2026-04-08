const dinero = 500;
const deuda = 800;
const tarjeta = true;


// ejecuta la primer condicion que cumple o el valor por defecto si no cumple ninguna 
if (dinero >= deuda) {
    console.log("se puede pagar");
}
else if (tarjeta) {
    console.log("paga con tarjeta");
}
else {
    console.log("no se puede pagar");
}