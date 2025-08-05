import { useContext, useEffect, useState } from "react"
import { APIContext } from "./context/APIContext";
import { useDispatch, useSelector } from "react-redux";
import { AGREGAR_PRODUCTO_ACTION, EDITAR_PRODUCTO_ACTION, OBTENER_PRODUCTOS_ACTION } from "./redux/actions/productsActions";

const Alta = () => {
    const [nombre, setNombre] = useState("Air Jordan 1 Low SE");
    const [precio, setPrecio] = useState("172499");
    const [stock, setStock] = useState(20);
    const [marca, setMarca] = useState("Nike");
    const [categoria, setCategoria] = useState("basquet");
    const [detalles, setDetalles] = useState("Suaves. Elegantes. Sólidos. Los AJ1 Low ofrecen un look clásico e impecable que resulta familiar y moderno.");
    const [foto, setFoto] = useState("https://nikearprod.vtexassets.com/arquivos/ids/1066689-1200-1200?width=1200&height=1200&aspect=true");
    const [envio, setEnvio] = useState(true);
    const {mostrarToast, mostrarModal} = useContext(APIContext);
    const {productos, loading, error} = useSelector(state => state.productos);
    const [items, setItems] = useState([]);
    const dispatch = useDispatch();
    const [deshabilitarEnvio, setDeshabilitarEnvio] = useState(true);
    const [edicion, setEdicion] = useState(false);
    const [idProducto, setIdProducto] = useState(0);

    useEffect(() => {
        dispatch(OBTENER_PRODUCTOS_ACTION());        
    }, [dispatch]);

    useEffect(() => {
        if (nombre && precio && stock && marca && categoria && detalles && foto) {
            setDeshabilitarEnvio(false);
        }
    })

    if (loading) {
        return (
            <div className="container my-5">
                <div className="row">
                    <div className="col text-center">
                        <h2 className="text-warning">Cargando...</h2>
                    </div>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="container my-5">
                <div className="row">
                    <div className="col text-center">
                        <h2 className="text-danger">Error en la Conexión con la API!</h2>
                    </div>
                </div>
            </div>
        )
    }

    const cancelarEdicion = () => {
        limpiarCampos();
        setEdicion(false);
        setIdProducto(0);
    }

    const actualizar = (id) => {
        setEdicion(true);
        setIdProducto(id);
        const producto = productos.find(item => item.id == id);
        setNombre(producto.nombre);
        setPrecio(producto.precio);
        setStock(producto.stock);
        setMarca(producto.marca);
        setDetalles(producto.detalles);
        setFoto(producto.foto);
        setEnvio(producto.envio);
    }

    const limpiarCampos = () => {
        setNombre("");
        setPrecio("");
        setStock("");
        setMarca("");
        setDetalles("");
        setFoto("");
        setEnvio("");
    }

    const addProduct = () => {
        const producto = {nombre, precio, stock, marca, categoria, detalles, foto, envio};
        dispatch(AGREGAR_PRODUCTO_ACTION(producto));
        mostrarToast("Se agregó el Producto!", "ok");
        limpiarCampos();
    }

    const editProduct = () => {
        const producto = {nombre, precio, stock, marca, categoria, detalles, foto, envio};
        dispatch(EDITAR_PRODUCTO_ACTION(idProducto, producto));
        mostrarToast("Se actualizó el Producto!", "warning");
        limpiarCampos();
    }

    const deleteProduct = (id) => {
        let messsage = "Esta seguro que desea eliminar el Producto: #" + id + "?";
        mostrarModal(id, messsage);
    }

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-6 offset-md-3">
                    <h1 className="display-6 text-center">ABM de Producto</h1>
                    <form>
                        <div className="mb-3">
                            <label className="form-label">Nombre</label>
                            <input type="text" className="form-control" value={nombre} onInput={(e) => {setNombre(e.target.value)}} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Precio</label>
                            <input type="text" className="form-control" value={precio} onInput={(e) => {setPrecio(e.target.value)}} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Stock</label>
                            <input type="text" className="form-control" value={stock} onInput={(e) => {setStock(e.target.value)}} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Marca</label>
                            <input type="text" className="form-control" value={marca} onInput={(e) => {setMarca(e.target.value)}} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Categoría</label>
                            <input type="text" className="form-control" value={categoria} onInput={(e) => {setCategoria(e.target.value)}} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Detalles</label>
                            <input type="text" className="form-control" value={detalles} onInput={(e) => {setDetalles(e.target.value)}} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Foto</label>
                            <input type="text" className="form-control" value={foto} onInput={(e) => {setFoto(e.target.value)}} />
                        </div>
                        <div className="mb-3 form-check">
                            <input type="checkbox" className="form-check-input" value={envio ? true : false} checked={envio ? "checked" : ""} disabled={deshabilitarEnvio ? "disabled" : ""} onChange={(e) => setEnvio(e.target.value)} />
                            <label className="form-check-label">Envío Gratis</label>
                        </div>
                        <button type="button" className="btn btn-dark" onClick={edicion ? editProduct : addProduct}>{edicion ? "Actualizar" : "Guardar"}</button> {edicion && <button type="button" className="btn btn-dark" onClick={cancelarEdicion}>Cancelar</button>}
                    </form>
                </div>
            </div>
            <div className="row my-3">
                <div className="col">
                    {productos.length == 0 ? <h2 className="text-danger text-center">No hay Productos!</h2> :
                    <table className="table">
                        <tbody>
                            {
                                productos.map(item => (
                                    <tr key={item.id} className={item.id == idProducto ? "table-active" : ""}>
                                        <td><img src={item.foto} alt={item.nombre} width={80} /></td>
                                        <td className="align-middle">{item.nombre}</td>
                                        <td className="align-middle">${item.precio}</td>
                                        <td className="align-middle">{item.marca}</td>
                                        <td className="align-middle">{item.categoria}</td>
                                        <td className="align-middle">{item.envio ? <b>Envío Gratis</b> : ""}</td>
                                        <td className="align-middle text-end"><button className="btn btn-dark" onClick={() => {actualizar(item.id)}}>Editar</button><button className="btn btn-dark ms-1" disabled={edicion ? "disabled" : ""} data-bs-toggle="modal" data-bs-target="#nikeModal" onClick={() => {deleteProduct(item.id)}}>Eliminar</button></td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>}
                </div>
            </div>
        </div>
    )
}

export default Alta