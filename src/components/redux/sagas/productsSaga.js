import { call, put, takeEvery } from 'redux-saga/effects'
import { PRODUCTO_ERROR_ACTION, PRODUCTO_OK_ACTION, PRODUCTOS_ERROR_ACTION, PRODUCTOS_OK_ACTION } from "../actions/productsActions"
import { AGREGAR_PRODUCTO, EDITAR_PRODUCTO, ELIMINAR_PRODUCTO, OBTENER_PRODUCTOS } from "../types/productsTypes";
import mockAPI from "../../mockAPI"

function* obtenerProductos() {
    try {
        const response = yield call(mockAPI.get, "/productos");
        yield put(PRODUCTOS_OK_ACTION(response.data));
    } catch (error) {
        yield put(PRODUCTOS_ERROR_ACTION(error));
    }
}

function* agregarProducto(action) {
    try {        
        const response = yield call(mockAPI.post, "/productos", action.payload);        
        yield put(PRODUCTO_OK_ACTION(response.data));
    } catch (error) {
        yield put(PRODUCTO_ERROR_ACTION(error));
    }
}

function* editarProducto(action) {    
    try {
        const response = yield call(mockAPI.put, "/productos/" + action.payload.id, action.payload.item);
        yield put(PRODUCTO_OK_ACTION(response.data));
    } catch (error) {
        yield put(PRODUCTO_ERROR_ACTION(error));
    }
}

function* eliminarProducto(action) {    
    try {
        const response = yield call(mockAPI.delete, "/productos/" + action.payload)
        yield put(PRODUCTOS_OK_ACTION(response.data));
    } catch (error) {
        yield put(PRODUCTOS_ERROR_ACTION(error));
    }
}

export function* watchObtenerProductos() {
    yield takeEvery(OBTENER_PRODUCTOS, obtenerProductos)
}

export function* watchAgregarProducto() {
    yield takeEvery(AGREGAR_PRODUCTO, agregarProducto)
}

export function* watchEditarProducto() {
    yield takeEvery(EDITAR_PRODUCTO, editarProducto)
}

export function* watchEliminarProducto() {
    yield takeEvery(ELIMINAR_PRODUCTO, eliminarProducto)
}