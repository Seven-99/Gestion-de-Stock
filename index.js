import Producto from "./classes/producto.js";

const notebook = Producto.crear("Notebook", 1500, 10);

const nombreDOM = document.getElementById("nombre");
const stockDOM = document.getElementById("stock");
const inputCantidad = document.getElementById("cantidad")
const botonComprar = document.getElementById("botonComprar");

nombreDOM.textContent = `Producto: ${notebook.nombre}`;
stockDOM.textContent = `Stock disponible ${notebook.stock}`;

botonComprar.addEventListener("click", () => {const cantidad = Number(inputCantidad.value)

const resultado = notebook.vender(cantidad);

if (resultado){
    alert("Compra exitosa!");
    stockDOM.textContent = `Stock disponible ${notebook.stock}`;
}else{
    alert("Stock insuficiente.");
};
});

