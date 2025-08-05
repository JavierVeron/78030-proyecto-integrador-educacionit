import { AGREGAR_PRODUCTO, EDITAR_PRODUCTO, ELIMINAR_PRODUCTO, OBTENER_PRODUCTOS, PRODUCTOS_ERROR, PRODUCTOS_OK } from "../types/productsTypes";

export const OBTENER_PRODUCTOS_ACTION = () => ({type:OBTENER_PRODUCTOS});
export const AGREGAR_PRODUCTO_ACTION = (item) => ({type:AGREGAR_PRODUCTO, payload:item});
export const EDITAR_PRODUCTO_ACTION = (id, item) => ({type:EDITAR_PRODUCTO, payload:{id, item}});
export const ELIMINAR_PRODUCTO_ACTION = (id) => ({type:ELIMINAR_PRODUCTO, payload:id});
export const PRODUCTOS_OK_ACTION = (items) => ({type:PRODUCTOS_OK, payload:items});
export const PRODUCTOS_ERROR_ACTION = (error) => ({type:PRODUCTOS_ERROR, payload:error});
export const PRODUCTO_OK_ACTION = (item) => ({type:PRODUCTOS_OK, payload:item});
export const PRODUCTO_ERROR_ACTION = (error) => ({type:PRODUCTOS_ERROR, payload:error});