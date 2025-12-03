export default class Producto {

    nombre;
    precio;
    #stock;

    constructor(nombre, precio, stock){
        this.nombre = nombre;
        this.precio = precio;
        this.#stock = stock;
    };

    static crear (nombre, precio, stock){
        return new Producto(nombre, precio, stock);
    };

    set precio(nuevoPrecio){
        if (nuevoPrecio > 0){
            this.precio = nuevoPrecio;
        }else{
            console.error("El precio debe ser mayor a 0.");
        }
    };

    get stock (){
        return this.#stock;
    }

    vender(cantidad){
        if (cantidad <= 0){
            return false;
        }            
        if(this.#stock >= cantidad){
                this.#stock -= cantidad;
            return true;
        }else{
            return false;
        }
    }

};