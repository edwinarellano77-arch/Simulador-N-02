

  let clientes = [];
  let creditos = [];

  let tasaInteres = 15;
  let clienteSeleccionado = null;
  let cuotaCalculada = 0;
  let montoCalculado = 0;
  let plazoCalculado = 0;
  let creditoAprobado = false;

  
//Para recuperar o mostrar información usar los métodos de la clase utilitarios, puede agregar métodos adicionales en utilitarios

function ocultarSecciones(){
let componente= document.getElementById("parametros");
let listaClass = componente.classList;
listaClass.remove("activa"); 

let componente2 = document.getElementById("clientes");
let listaClass2 = componente2.classList;
listaClass2.remove("activa");

}



function mostrarSeccion(id){
ocultarSecciones();

let componente= document.getElementById(id);
let listaClass = componente.classList;
listaClass.add("activa"); //activa

}

function guardarTasa(){
    let tasa = recuperarFloat("tasaInteres");
    
    if(tasa >= 10 && tasa <= 20){
        mostrarTexto("mensajeTasa", "Tasa configurada correctamente: " + tasa + "%");
    } else {
        mostrarTexto("mensajeTasa", "La tasa debe estar entre 10% y 20%");
    }
}

function guardarCliente(){
    // 1. Leer datos del formulario (esto ya está bien)
    let cedula = recuperaraTexto("cedula");
    let nombre = recuperaraTexto("nombre");
    let apellido = recuperaraTexto("apellidos");
    let ingresos = recuperarFloat("ingresos");
    let egresos = recuperarFloat("egresos");

    // 2. Buscar si ya existe
    let clienteExistente = buscarCliente(cedula);

    if(clienteExistente === null){
        // CASO 1: NO existe → crear objeto Y hacer push
        let cliente = {
        cedula: cedula,
        nombre: nombre,
        apellido: apellido,
        ingresos: ingresos,
        egresos: egresos
            // ... completa el objeto ...
        };
        clientes.push(cliente);
        
    } else {
        clienteExistente.nombre = nombre;
        clienteExistente.apellido = apellido;
        clienteExistente.ingresos = ingresos;
        clienteExistente.egresos = egresos;
        
        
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

function pintarClientes(){
    let filas = "";
    for(let i=0; i<clientes.length; i++){
        filas = filas + "<tr>"+
                  "<td>"+ clientes[i].cedula + "</td>"+
                  "<td>"+ clientes[i].nombre+ "</td>"+
                  "<td>"+ clientes[i].apellido+ "</td>"+
                  "<td>"+ clientes[i].ingresos+ "</td>"+
                  "<td>"+ clientes[i].egresos+ "</td>"+
                  "<td><button onclick=\"seleccionarCliente('" + clientes[i].cedula + "')\">Actualizar</button><button>Eliminar</button></td>"+
                  "</tr>";
    }

    let elemento = document.getElementById("tablaClientes");
        elemento.innerHTML = filas;
}

function buscarCliente(cedula){
    for(let i = 0; i < clientes.length; i++){
        if(cedula === clientes[i].cedula){
            return clientes[i];
            
        }
    }
    return null;
}


function seleccionarCliente(cedula){
    let cliente=buscarCliente(cedula);
    clienteSeleccionado = cliente;

    mostrarTextoEnCaja("cedula", clienteSeleccionado.cedula);
    mostrarTextoEnCaja("nombre", clienteSeleccionado.nombre);
    mostrarTextoEnCaja("apellidos", clienteSeleccionado.apellido);
    mostrarTextoEnCaja("ingresos", clienteSeleccionado.ingresos);
    mostrarTextoEnCaja("egresos", clienteSeleccionado.egresos);


}


function limpiar(){
    mostrarTextoEnCaja("cedula", "");
    mostrarTextoEnCaja("nombre", "");
    mostrarTextoEnCaja("apellidos", "");
    mostrarTextoEnCaja("ingresos", "");
    mostrarTextoEnCaja("egresos", "");

}