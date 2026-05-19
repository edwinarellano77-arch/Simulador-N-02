

let clientes = [];
let creditos = [];

let tasaConfigurada = 15;
let montoMaximo = 0;
let clienteSeleccionado = null;
let cuotaCalculada = 0;
let montoCalculado = 0;
let plazoCalculado = 0;
let creditoAprobado = false;
let clienteCredito = null;

//Para recuperar o mostrar información usar los métodos de la clase utilitarios, puede agregar métodos adicionales en utilitarios

function ocultarSecciones() {
    let componente = document.getElementById("parametros");
    let listaClass = componente.classList;
    listaClass.remove("activa");

    let componente2 = document.getElementById("clientes");
    let listaClass2 = componente2.classList;
    listaClass2.remove("activa");

    let componente3 = document.getElementById("credito");
    let listaClass3 = componente3.classList;
    listaClass3.remove("activa");

    let componente4 = document.getElementById("listaCreditos");
    let listaClass4 = componente4.classList;
    listaClass4.remove("activa");






}



function mostrarSeccion(id) {
    ocultarSecciones();

    let componente = document.getElementById(id);
    let listaClass = componente.classList;
    listaClass.add("activa"); //activa

}

function guardarTasa() {
    let tasa = recuperarFloat("tasaInteres");


    if (tasa >= 10 && tasa <= 20) {
        tasaConfigurada = tasa;
        mostrarTexto("mensajeTasa", "Tasa configurada correctamente: " + tasa + "%");
    } else {
        mostrarTexto("mensajeTasa", "La tasa debe estar entre 10% y 20%");
    }
}

function guardarMontoMaximo() {
    let montoMaximoAgregado = recuperarFloat("montoMaximo");
    montoMaximo = montoMaximoAgregado;
    mostrarTexto("mensajeMonto", "Monto maximo configurado correctamente: " + montoMaximoAgregado);
}

function guardarCliente() {
    // 1. Leer datos del formulario (esto ya está bien)
    let cedula = recuperaraTexto("cedula");
    let nombre = recuperaraTexto("nombre");
    let apellido = recuperaraTexto("apellidos");
    let ingresos = recuperarFloat("ingresos");
    let egresos = recuperarFloat("egresos");
    let telefono = recuperaraTexto("telefono");
    // 2. Buscar si ya existe
    let clienteExistente = buscarCliente(cedula);

    if (clienteExistente === null) {
        // CASO 1: NO existe → crear objeto Y hacer push
        let cliente = {
            cedula: cedula,
            nombre: nombre,
            apellido: apellido,
            ingresos: ingresos,
            egresos: egresos,
            telefono: telefono
            // ... completa el objeto ...
        };
        clientes.push(cliente);

    } else {
        clienteExistente.nombre = nombre;
        clienteExistente.apellido = apellido;
        clienteExistente.ingresos = ingresos;
        clienteExistente.egresos = egresos;
        clienteExistente.telefono = telefono;


    }

    // 3. Repintar la tabla (una sola vez)
    pintarClientes();
    limpiar();
}
//function guardarCliente(){
// let cedula= recuperaraTexto("cedula");
// let nombre= recuperaraTexto("nombre");
// let apellido= recuperaraTexto("apellidos");
// let ingresos= recuperarFloat("ingresos");
//  let egresos= recuperarFloat("egresos");

// let cliente = {
// cedula: cedula,
// nombre: nombre,
// apellido: apellido,
// ingresos: ingresos,
// egresos: egresos,
//};

// clientes.push(cliente);
// pintarClientes();
//}

function pintarClientes() {
    let filas = "";
    for (let i = 0; i < clientes.length; i++) {
        filas = filas + "<tr>" +
            "<td>" + clientes[i].cedula + "</td>" +
            "<td>" + clientes[i].nombre + "</td>" +
            "<td>" + clientes[i].apellido + "</td>" +
            "<td>" + clientes[i].ingresos + "</td>" +
            "<td>" + clientes[i].egresos + "</td>" +

            "<td><button onclick=\"seleccionarCliente('" + clientes[i].cedula + "')\">Actualizar</button><button>Eliminar</button></td>" +
            "<td>" + clientes[i].telefono + "</td>" +
            "</tr>";
    }

    let elemento = document.getElementById("tablaClientes");
    elemento.innerHTML = filas;
}

function buscarCliente(cedula) {
    for (let i = 0; i < clientes.length; i++) {
        if (cedula === clientes[i].cedula) {
            return clientes[i];

        }
    }
    return null;
}


function seleccionarCliente(cedula) {
    let cliente = buscarCliente(cedula);
    clienteSeleccionado = cliente;

    mostrarTextoEnCaja("cedula", clienteSeleccionado.cedula);
    mostrarTextoEnCaja("nombre", clienteSeleccionado.nombre);
    mostrarTextoEnCaja("apellidos", clienteSeleccionado.apellido);
    mostrarTextoEnCaja("ingresos", clienteSeleccionado.ingresos);
    mostrarTextoEnCaja("egresos", clienteSeleccionado.egresos);
    mostrarTextoEnCaja("telefono", clienteSeleccionado.telefono);


}


function limpiar() {
    mostrarTextoEnCaja("cedula", "");
    mostrarTextoEnCaja("nombre", "");
    mostrarTextoEnCaja("apellidos", "");
    mostrarTextoEnCaja("ingresos", "");
    mostrarTextoEnCaja("egresos", "");
    mostrarTextoEnCaja("telefono", "");

}

function buscarClienteCredito() {
    // Paso 1: leer la cédula del input "buscarCedulaCredito"
    let cedula = recuperaraTexto("buscarCedulaCredito");

    // Paso 2: buscar el cliente con buscarCliente(...)
    let cliente = buscarCliente(cedula);

    // Paso 3: el if/else que decide qué hacer
    if (cliente === null) {
        document.getElementById("datosClienteCredito").innerHTML = "CLIENTE NO ENCONTRADO";
    } else {
        clienteCredito = cliente;
        let datos = "<h3>Datos del Cliente</h3>" +
            "<p><strong>Cédula:</strong>" + cliente.cedula + "</p>" +
            "<p><strong>Nombre:</strong>" + cliente.nombre + "</p>" +
            "<p><strong>Apellido:</strong>" + cliente.apellido + "</p>" +
            "<p><strong>Ingresos:</strong>" + cliente.ingresos + "</p>" +
            "<p><strong>Egresos:</strong>" + cliente.egresos + "</p>" +
            "<p><strong>Telefono:</strong>" + cliente.telefono + "</p>";

        // Insertar datos en el DOM
        document.getElementById("datosClienteCredito").innerHTML = datos;
    }
}

function calcularCredito() {
    // Paso 1: leer datos del formulario
    let monto = recuperarFloat("montoCredito");
    let plazo = recuperarFloat("plazoCredito");

    //agregamos monto maximo
    if (monto > montoMaximo) {
        document.getElementById("resultadoCredito").innerHTML = "El monto solicitado supera el máximo permitido de $" + montoMaximo;
        mostrarTextoEnCaja("montoCredito", "");
        return;
    }

    // Paso 2: obtener ingresos y egresos del cliente seleccionado
    let ingresos = clienteCredito.ingresos;
    let egresos = clienteCredito.egresos;

    // Paso 3: usar las funciones de cálculo
    let disponible = calcularDisponible(ingresos, egresos);
    let capacidad = calcularCapacidadDePago(disponible);
    let interes = calcularInteresSimple(monto, tasaConfigurada, plazo);
    let total = calcularTotalPagar(monto, interes);
    let cuota = calcularCuotaMensual(total, plazo);
    let aprobado = aprobarCredito(capacidad, cuota);

    // Paso 4: mostrar resultados en pantalla
    let resultado;
    if (aprobado === true) {
        resultado = "APROBADO";
        document.getElementById("resultadoCredito").className = "aprobado";
        let btnAsignar = document.getElementById("btnSolicitarCredito");
        btnAsignar.disabled = false;
    } else {
        resultado = "RECHAZADO";
        document.getElementById("resultadoCredito").className = "rechazado";
    }


    let salida = "Capacidad de pago: " + capacidad + "<br>" +
        "Total a Pagar: " + total + "<br>" +
        "Cuota Mensual: " + cuota + "<br>" +
        "Resultado: " + resultado + "<br>";

    // 4c. Insertar en el DOM
    document.getElementById("resultadoCredito").innerHTML = salida;
    // Guardar los valores en variables globales para usarlos en asignarCredito
    montoCalculado = monto;
    plazoCalculado = plazo;
    cuotaCalculada = cuota;
}

function asignarCredito() {
    let credito = {
        cedula: clienteCredito.cedula,
        nombre: clienteCredito.nombre,
        apellido: clienteCredito.apellido,
        monto: montoCalculado,
        tasa: tasaConfigurada,
        plazo: plazoCalculado,
        cuota: cuotaCalculada
    };

    creditos.push(credito);
}
function buscarCreditos(cedula) {
    let creditosEncontrados = [];
    for (let i = 0; i < creditos.length; i++) {
        let elementoCredito = creditos[i];
        if (elementoCredito.cedula == cedula) {
            creditosEncontrados.push(elementoCredito);
        }
    }

    return creditosEncontrados;

}

function creditosVIP() {
    let creditosFiltrados = [];

    for (let i = 0; i < creditos.length; i++) {
        let elementoCredito = creditos[i];

        if (elementoCredito.monto > 5000) {
            creditosFiltrados.push(elementoCredito);
        }
    }

    pintarCreditos(creditosFiltrados);
}

function pintarCreditos(creditos) {

    const TABLA = document.getElementById("tablaCreditos");
    let filas = "";
    for (let i = 0; i < creditos.length; i++) {
        let elementoCredito = creditos[i];

        filas = filas + "<tr>" +
            "<td>" + elementoCredito.cedula + "</td>" +
            "<td>" + elementoCredito.nombre + "</td>" +
            "<td>" + elementoCredito.apellido + "</td>" +
            "<td>" + elementoCredito.monto + "</td>" +
            "<td>" + elementoCredito.tasa + "</td>" +
            "<td>" + elementoCredito.plazo + "</td>" +
            "<td>" + elementoCredito.cuota + "</td>" +

            "</tr>";

    }
    TABLA.innerHTML = filas;


}
function buscarCreditosCliente() {
    // 1. Leer la cédula del input
    let cedula = recuperaraTexto("buscarCedulaListado");

    // 2. Buscar los créditos de ese cliente y capturar el resultado
    let creditosEncontrados = buscarCreditos(cedula);

    // 3. Pasarle el resultado a pintarCreditos
    pintarCreditos(creditosEncontrados);
}