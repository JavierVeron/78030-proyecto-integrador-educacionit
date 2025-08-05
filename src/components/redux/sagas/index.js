import { all } from "redux-saga/effects";
import { watchAgregarProducto, watchEditarProducto, watchEliminarProducto, watchObtenerProductos } from "./productsSaga";

export default function* rootSaga() {
    yield all([
        watchObtenerProductos(),
        watchAgregarProducto(),
        watchEditarProducto(),
        watchEliminarProducto()
    ])
}