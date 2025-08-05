import { AGREGAR_PRODUCTO, EDITAR_PRODUCTO, ELIMINAR_PRODUCTO, OBTENER_PRODUCTOS, PRODUCTO_ERROR, PRODUCTO_OK, PRODUCTOS_ERROR, PRODUCTOS_OK } from "../types/productsTypes";

const initialState = {
    productos:[],
    loading:false,
    error:false
}

export const productsReducer = (state = initialState, action) => {
    switch(action.type) {
        case OBTENER_PRODUCTOS:
            return {
                ...state,
                loading:true,
                error:false
            }
        case AGREGAR_PRODUCTO:
            return {
                ...state,
                productos:action.payload,
                loading:false,
                error:false
            }
        case EDITAR_PRODUCTO:
            return {
                ...state,
                productos:action.payload,
                loading:false,
                error:false
            }
        case ELIMINAR_PRODUCTO:
            return {
                ...state,
                productos:action.payload,
                loading:false,
                error:false
            }
        case PRODUCTOS_OK:
            return {
                ...state,
                productos:action.payload,
                loading:false,
                error:false
            }
        case PRODUCTOS_ERROR:
            return {
                ...state,
                loading:false,
                error:action.payload
            }
        case PRODUCTO_OK:
            console.log(action.payload);
            
            return {
                ...state,
                productos:[...state.productos, action.payload],
                loading:false,
                error:false
            }
        case PRODUCTO_ERROR:
            return {
                ...state,
                loading:false,
                error:action.payload
            }
        default:
            return state;
    }
}