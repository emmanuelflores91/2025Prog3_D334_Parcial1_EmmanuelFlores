const frutasTienda = [
    {id: 1, nombre: "arandano", precio: 5000, ruta_img: "img/arandano.jpg"},
    {id: 2, nombre: "banana", precio: 1000, ruta_img: "img/banana.jpg"},
    {id: 3, nombre: "frambuesa", precio: 4000, ruta_img: "img/frambuesa.png"},
    {id: 4, nombre: "frutilla", precio: 3000, ruta_img: "img/frutilla.jpg"},
    {id: 5, nombre: "kiwi", precio: 2000, ruta_img: "img/kiwi.jpg"},
    {id: 6, nombre: "mandarina", precio: 800, ruta_img: "img/mandarina.jpg"},
    {id: 7, nombre: "manzana", precio: 1500, ruta_img: "img/manzana.jpg"},
    {id: 8, nombre: "naranja", precio: 9000, ruta_img: "img/naranja.jpg"},
    {id: 9, nombre: "pera", precio: 2500, ruta_img: "img/pera.jpg"},
    {id: 10, nombre: "anana", precio: 3000, ruta_img: "img/anana.jpg"},
    {id: 11, nombre: "pomelo-amarillo", precio: 2000, ruta_img: "img/pomelo-amarillo.jpg"},
    {id: 12, nombre: "pomelo-rojo", precio: 2000, ruta_img: "img/pomelo-rojo.jpg"},
    {id: 13, nombre: "sandia", precio: 5000, ruta_img: "img/sandia.jpg"}
];

const alumno = {
    dni: "36.154.167",
    nombre: "Emmanuel",
    apellido: "Flores"
};


/*---------------------
VARIABLES DEL DOM
-----------------------*/
let carrito = [];
let htmlCarrito = "";
let totalCompra = 0;
let acumuladorProductos = 0;

/*---------------------
VARIABLES DEL DOM
-----------------------*/
const barraBusqueda = document.getElementById("barra-busqueda");

const contenedorProductos = document.getElementById("contenedor-productos");

const contenedorCarrito = document.getElementById("contenedor-carrito");

const botonVaciarCarrito = document.getElementById("vaciar-carrito");

const navFruteria = document.getElementById("nav-fruteria");

const cantidadProductos = document.getElementById("cantidad-productos");



/*---------------------
ESCUCHADORES DE EVENTOS
-----------------------*/

barraBusqueda.addEventListener("input", filtrarProducto)



function mostrarLista(array){

    let htmlProductos = "";
    array.forEach(fruta=>{ 
        htmlProductos += `
        <div class="card-producto">
            <img src="${fruta.ruta_img}" alt="${fruta.nombre}">
            <h3>${fruta.nombre}</h3>
            <p>${fruta.precio}$</p>
            <button id="boton-agregar" onclick="agregarACarrito(${fruta.id})">Agregar al carrito</button>
        </div>
        `
    })
    contenedorProductos.innerHTML = htmlProductos;
    actualizarCantidadProductos();
}

function filtrarProducto()
{
    let valorBusqueda = barraBusqueda.value.toLowerCase();
    let productosFiltrados = frutasTienda.filter(fruta => {
        return fruta.nombre.toLowerCase().includes(valorBusqueda)
    })



    mostrarLista(productosFiltrados);
}

function agregarACarrito(idfruta){
    
    let frutaBuscada = carrito.find( fruta => fruta.id == idfruta)
    let frutaOriginal = frutasTienda.find(fruta => fruta.id == idfruta);
    if (frutaBuscada)
    {
        frutaBuscada.cantidad ++;
        actualizarTotal(frutaBuscada.precio, '+')
    }
    else
    {
        frutaOriginal.cantidad = 1;
        carrito.push(frutaOriginal);
    
    }
    if (frutaBuscada)
    {
     actualizarTotal(frutaBuscada.precio, '+')   
    }
    else
    {
        actualizarTotal(frutaOriginal.precio, '+')    
    }
    guardarLocalStorage()
    mostrarCarrito();
    
}

// Muestra los productos que hay en el carrito en pantalla
function mostrarCarrito(){
    
    htmlCarrito = `<ul><h2 id"titulo-carrito">Carrito</h2>`;
    console.log(carrito);
    carrito.forEach((fruta, indicefruta) => 
    {
        htmlCarrito += 
        `
        <li class="bloque-item">
        <p class="nombre-item">${fruta.nombre} - ${fruta.precio}</p>
        <p id="cant-frutas">Cantidad: ${fruta.cantidad} </p>
        <button class="boton-eliminar" onclick="eliminarDelCarrito(${indicefruta})">Eliminar</button>
        <button class="boton-mas" onclick="sumarfruta(${fruta.id})">+</button>
        <button class="boton-menos" onclick="restarfruta(${fruta.id})">-</button>
        </li>   
        `;
    })
    htmlCarrito += 
    `
        </ul>
        <div id=footer-carrito> 
            <button id="vaciar-carrito" onclick="vaciarCarrito()">Vaciar carrito</button>
            <p id="total-compra"> Total: ${totalCompra}</p>
        </div>
    `;

    actualizarCantidadProductos();
    contenedorCarrito.innerHTML = htmlCarrito;
}

// Saca una fruta del carito según su posición
function eliminarDelCarrito(indicefruta)
{
    if (carrito.length == 1)
    {
        totalCompra = 0;
        acumuladorProductos = 0;
        localStorage.removeItem("carrito");

    }
    carrito.splice(indicefruta,1)
    mostrarCarrito()
}

// Vacía todo el carrito y borra lo guardado
function vaciarCarrito(){
    carrito = [];
    totalCompra = 0;
    acumuladorProductos = 0;
    localStorage.removeItem("carrito");
    mostrarCarrito();
}

// Suma uno a la fruta al carrito
function sumarfruta(idfruta)
{
    let indicefruta =  carrito.findIndex(fruta => fruta.id == idfruta)
    carrito[indicefruta].cantidad ++
    actualizarTotal(carrito[indicefruta].precio)
    mostrarCarrito()
}

// Resta uno a la fruta y si queda en cero la elimina
function restarfruta (idfruta)
{
   let indicefruta = carrito.findIndex(fruta => fruta.id == idfruta);
    if (indicefruta !== -1) 
        {
            if (carrito[indicefruta].cantidad > 1) 
            {
                carrito[indicefruta].cantidad--;
                actualizarTotal(carrito[indicefruta].precio, '-');
            } else 
            {
                actualizarTotal(carrito[indicefruta].precio, '-');
                carrito.splice(indicefruta, 1); // elimina la fruta del carrito
            }
        mostrarCarrito();
        actualizarCantidadProductos();
        guardarLocalStorage();
    }
    
}

// Guarda el carrito en el localStorage para que no se pierda al recargar
function guardarLocalStorage() 
{
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Si hay algo guardado en localStorage lo recupera y lo pone en el carrito
function tratarLocalStorage()
{
    let carritoLocalStorage = localStorage.getItem("carrito");
     
    if (carritoLocalStorage)
    {
        carrito = JSON.parse(carritoLocalStorage);

        totalCompra = 0;
        for (let i = 0; i < carrito.length; i++) {
            totalCompra += carrito[i].precio * carrito[i].cantidad;
        }
    }
      
}

// Actualiza el total de la compra sumando o restando 
function actualizarTotal(monto, operacion)
{
    if (operacion === '+') 
    {
        totalCompra += monto; 
    }
    else
    {
        totalCompra -= monto;
    }
} 

// Muestra los datos del alumno
function imprimirDatosAlumno()
{
    navFruteria.textContent += `${alumno.nombre} ${alumno.apellido}`;
    console.log(alumno)
}

// Actualiza cantidad productos
function actualizarCantidadProductos()
{   
    let total = 0;
    for (let i = 0; i < carrito.length; i++) {
        total += carrito[i].cantidad;
    }
    cantidadProductos.textContent = `Cantidad: ${total}`;
}

// Ordena las frutas por precio de menor a mayor 
function ordenePorPrecio() {
    let frutasOrdenadas = frutasTienda.slice();
    frutasOrdenadas.sort((a, b) => a.precio - b.precio);
    mostrarLista(frutasOrdenadas);
}

// Ordena las frutas por nombre alfabéticamente 
function ordenarPorNombre() {
    let frutasOrdenadas = frutasTienda.slice();
    frutasOrdenadas.sort((a, b) => a.nombre.localeCompare(b.nombre));
    mostrarLista(frutasOrdenadas);
}
// función inicial
function init (){
    mostrarLista(frutasTienda);
    tratarLocalStorage();
    mostrarCarrito();
    imprimirDatosAlumno();
}

init()
