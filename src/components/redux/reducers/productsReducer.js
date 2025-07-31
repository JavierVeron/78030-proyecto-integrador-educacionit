import { AGREGAR_PRODUCTO, EDITAR_PRODUCTO, ELIMINAR_PRODUCTO } from "../types/productsTypes";
import productosJSON from "../../../assets/productos.json";

export const productsReducer = (state = productosJSON, action) => {
    let producto;

    switch(action.type) {
        case AGREGAR_PRODUCTO:
            const id = state.length + 1;
            producto = {id, ...action.payload};

            return [
                ...state,
                producto
            ]
        case EDITAR_PRODUCTO:
            producto = state.find(item => item.id == action.payload.id);
            producto.nombre = action.payload.item.nombre;
            producto.precio = action.payload.item.precio;
            producto.stock = action.payload.item.stock;
            producto.marca = action.payload.item.marca;
            producto.categoria = action.payload.item.categoria;
            producto.detalles = action.payload.item.detalles;
            producto.foto = action.payload.item.foto;
            producto.envio = action.payload.item.envio;

            return [
                ...state
            ]
        case ELIMINAR_PRODUCTO:
            let catalogoActualizado = state.filter(item => item.id != action.payload);

            return [
                ...catalogoActualizado
            ]
        default:
            return state;
    }
}