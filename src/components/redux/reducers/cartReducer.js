import { AGREGAR_PRODUCTO_CARRITO, DECREMENTAR_ITEM, ELIMINAR_PRODUCTO_CARRITO, INCREMETAR_ITEM, VACIAR_CARRITO } from "../types/cartTypes";
import productosJSON from "../../../assets/productos.json";

const cargarCarritoLS = () => {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    const initialState = {
        carrito:carrito,
        total:carrito.reduce((acum, item) => acum += item.cantidad, 0),
        suma:carrito.reduce((acum, item) => acum += item.cantidad * item.precio, 0)
    }

    return initialState;
}

const guardarCarritoLS = (state) => {
    localStorage.setItem("carrito", JSON.stringify(state));
}

export const cartReducer = (state = cargarCarritoLS(), action) => {
    let producto;

    switch(action.type) {
        case AGREGAR_PRODUCTO_CARRITO:
            producto = state.carrito.find(item => item.id == action.payload);

            if (producto) {
                producto.cantidad++;
            } else {
                producto = productosJSON.find(item => item.id == action.payload);
                producto.cantidad = 1;
                state.carrito.push(producto);
            }

            guardarCarritoLS(state.carrito);

            return {
                carrito:state.carrito,
                total:state.carrito.reduce((acum, item) => acum += item.cantidad, 0),
                suma:state.carrito.reduce((acum, item) => acum += item.cantidad * item.precio, 0)
            }
        case ELIMINAR_PRODUCTO_CARRITO:
            const carritoActualizado = state.carrito.filter(item => item.id != action.payload);
            guardarCarritoLS(carritoActualizado);

            return {
                carrito:carritoActualizado,
                total:carritoActualizado.reduce((acum, item) => acum += item.cantidad, 0),
                suma:carritoActualizado.reduce((acum, item) => acum += item.cantidad * item.precio, 0)
            }
        case VACIAR_CARRITO:
            const initialState = {carrito:[], total:0, suma:0}
            guardarCarritoLS([]);

            return {
                ...initialState
            }
        case INCREMETAR_ITEM:
            producto = state.carrito.find(item => item.id == action.payload);

            if (producto.cantidad < producto.stock) {
                producto.cantidad++;
            }

            guardarCarritoLS(state.carrito);

            return {
                carrito:state.carrito,
                total:state.carrito.reduce((acum, item) => acum += item.cantidad, 0),
                suma:state.carrito.reduce((acum, item) => acum += item.cantidad * item.precio, 0)
            }
        case DECREMENTAR_ITEM:
            producto = state.carrito.find(item => item.id == action.payload);

            if (producto.cantidad > 1) {
                producto.cantidad--;
            }

            guardarCarritoLS(state.carrito);

            return {
                carrito:state.carrito,
                total:state.carrito.reduce((acum, item) => acum += item.cantidad, 0),
                suma:state.carrito.reduce((acum, item) => acum += item.cantidad * item.precio, 0)
            }
        default:
            return state;
    }
}