import { AGREGAR_PRODUCTO, EDITAR_PRODUCTO, ELIMINAR_PRODUCTO } from "../types/productsTypes";

export const AGREGAR_PRODUCTO_ACTION = (item) => ({type:AGREGAR_PRODUCTO, payload:item});
export const EDITAR_PRODUCTO_ACTION = (id, item) => ({type:EDITAR_PRODUCTO, payload:{id, item}});
export const ELIMINAR_PRODUCTO_ACTION = (id) => ({type:ELIMINAR_PRODUCTO, payload:id});