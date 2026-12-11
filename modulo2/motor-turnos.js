// =========================================================================
// PROYECTO INTEGRADOR - MÓDULO 2: MOTOR DE DATOS Y DECISIONES DE TURNOS
// Emprendimiento: SpeakUp Kids & Teens - Clases de inglés
// =========================================================================

const NOMBRE_NEGOCIO = "SpeakUp Kids & Teens";
let nombreCliente = "Martina Perez";
let servicioSeleccionado = "Apoyo Escolar de Inglés";
let precioBaseServicio = 12000;
let cuposDisponiblesDia = 5;
let esClienteVIP = false;
let codigoCuponIngresado = "Plan Amigo";
let agendaAbierta = true;

console.log(`====================================================`);
console.log(`BIENVENIDO A ${NOMBRE_NEGOCIO}`);
console.log(`Procesando solicitud de reserva para: ${nombreCliente}`);
console.log(`====================================================\n`);

let reservaAutorizada = false;

if (cuposDisponiblesDia > 0 && agendaAbierta === true) {
    reservaAutorizada = true;
    cuposDisponiblesDia--; // Reducimos un cupo por la reserva tomada
    console.log(`Clase reservada con éxito. Cupos restantes para el día: ${cuposDisponiblesDia}`);
} else {
    console.log(`No es posible reservar. Cupos agotados o agenda cerrada.`);
}

if (reservaAutorizada === true) {
    let porcentajeDescuento = 0;

    // Evaluación con Operador Lógico OR (||)
    if (esClienteVIP === true || codigoCuponIngresado === "Plan Amigo") {
        porcentajeDescuento = 0.15;
        console.log(`Se aplicó un 15% de descuento por ser cliente fiel o contar con cupón Plan Amigo.`);
    } else {
        console.log(`No se registran descuentos aplicables.`);
    }

    const montoDescuento = precioBaseServicio * porcentajeDescuento;
    const precioConDescuento = precioBaseServicio - montoDescuento;

    console.log(`\n----------------------------------------------------`);
    console.log(`RESUMEN DE FACTURACIÓN DE TURNO:`);
    console.log(`- Cliente: ${nombreCliente}`);
    console.log(`- Servicio: ${servicioSeleccionado}`);
    console.log(`- Precio Base: $${precioBaseServicio}`);
    console.log(`- Descuento Aplicado: $${montoDescuento}`);
    console.log(`- TOTAL FINAL A PAGAR: $${precioConDescuento}`);
    console.log(`----------------------------------------------------`);
} else {
    console.log(`Proceso finalizado sin emisión de cobro.`);
}