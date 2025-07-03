import { useEffect, useState } from "react"
import productos from "../assets/productos.json"

const Alta = () => {
    const [nombre, setNombre] = useState("Air Jordan 1 Low SE");
    const [precio, setPrecio] = useState("172499");
    const [stock, setStock] = useState(20);
    const [marca, setMarca] = useState("Nike");
    const [categoria, setCategoria] = useState("basquet");
    const [detalles, setDetalles] = useState("Suaves. Elegantes. Sólidos. Los AJ1 Low ofrecen un look clásico e impecable que resulta familiar y moderno.");
    const [foto, setFoto] = useState("https://nikearprod.vtexassets.com/arquivos/ids/1066689-1200-1200?width=1200&height=1200&aspect=true");
    const [envio, setEnvio] = useState(true);
    const [items, setItems] = useState(productos);
    const [deshabilitarEnvio, setDeshabilitarEnvio] = useState(true);
    const [edicion, setEdicion] = useState(false);
    const [idProducto, setIdProducto] = useState(0);

    useEffect(() => {
        if (nombre && precio && stock && marca && categoria && detalles && foto) {
            setDeshabilitarEnvio(false);
        }
    })

    const cancelarEdicion = () => {
        limpiarCampos();
        setEdicion(false);
        setIdProducto(0);
    }

    const actualizar = (id) => {
        setEdicion(true);
        setIdProducto(id);
        const producto = items.find(item => item.id == id);
        setNombre(producto.nombre);
        setPrecio(producto.precio);
        setStock(producto.stock);
        setMarca(producto.marca);
        setDetalles(producto.detalles);
        setFoto(producto.foto);
        setEnvio(producto.envio);
    }

    const actualizarProducto = () => {
        const producto = items.find(item => item.id == idProducto);
        producto.nombre = nombre;
        producto.precio = precio;
        producto.stock = stock;
        producto.marca = marca;
        producto.detalles = detalles;
        producto.foto = foto;
        producto.envio = envio ? true : false;
        setItems(items);
        console.log("Se actualizó el Producto: #" + idProducto);
        limpiarCampos();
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

    const guardarProducto = () => {
        const id = items.length + 1;
        const producto = {id, nombre, precio, stock, marca, categoria, detalles, foto, envio};
        setItems([...items, producto]);
        limpiarCampos();
        console.log("Se guardó el Producto: #" + id);
    }

    const eliminarProducto = (id) => {
        const producto = items.find(item => item.id == id);
        const pregunta = confirm("Esta seguro que desea eliminar el Producto: " + id);
        
        if (pregunta) { 
            const arrayActualizado = items.filter(item => item.id != id);
            setItems([...arrayActualizado]);
        }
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
                        <button type="button" className="btn btn-dark" onClick={edicion ? actualizarProducto : guardarProducto}>{edicion ? "Actualizar" : "Guardar"}</button> {edicion && <button type="button" className="btn btn-dark" onClick={cancelarEdicion}>Cancelar</button>}
                    </form>
                </div>
            </div>
            <div className="row my-3">
                <div className="col">
                    {items.length == 0 ? <h2 className="text-danger text-center">No hay Productos!</h2> :
                    <table className="table">
                        <tbody>
                            {
                                items.map(item => (
                                    <tr key={item.id} className={item.id == idProducto ? "table-active" : ""}>
                                        <td><img src={item.foto} alt={item.nombre} width={80} /></td>
                                        <td className="align-middle">{item.nombre}</td>
                                        <td className="align-middle">{item.precio}</td>
                                        <td className="align-middle">{item.marca}</td>
                                        <td className="align-middle">{item.categoria}</td>
                                        <td className="align-middle">{item.envio ? <b>Envío Gratis</b> : ""}</td>
                                        <td className="align-middle text-end"><button className="btn btn-dark" onClick={(e) => {actualizar(item.id)}}>Editar</button><button className="btn btn-dark ms-1" disabled={edicion ? "disabled" : ""} onClick={(e) => {eliminarProducto(item.id)}}>Eliminar</button></td>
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