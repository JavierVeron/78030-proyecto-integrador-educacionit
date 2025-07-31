import { createContext, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { ELIMINAR_PRODUCTO_ACTION } from "../redux/actions/productsActions";
//import mockAPI from "../mockAPI";

export const APIContext = createContext();

const APIContextProvider = ({children}) => {
    /* const [productos, setProductos] = useState([]);
    const [carrito, setCarrito] = useState([]);
    const [actualizar, setActualizar] = useState(true); */
    const [mensaje, setMensaje] = useState("");
    const [tipoMensaje, setTipoMensaje] = useState("");
    const [idProducto, setIdProducto] = useState(0);
    const dispatch = useDispatch();

    /* useEffect(() => {
        (async () => {
            const response = await mockAPI.get("/productos");
            setProductos(response.data);
            setActualizar(false);
        })();
    }, [actualizar])

    const agregarProducto = async (item) => {
        const response = await mockAPI.post("/productos", item);        

        if (response.status == 201) {            
            setActualizar(true);
            mostrarToast("Se agregó el Producto: #" + response.data.id, "ok");
            console.log("Se agregó el Producto: #" + response.data.id);
        }
    }

    const editarProducto = async (id, item) => {        
        const response = await mockAPI.put("/productos/" + id, item);              

        if (response.status == 200) {
            setActualizar(true);
            mostrarToast("Se actualizó el Producto: #" + id, "warning");
            console.log("Se actualizó el Producto: #" + id);
        }
    }

    const eliminarProducto = async (id) => {
        const response = await mockAPI.delete("/productos/" + id);              

        if (response.status == 200) {
            setActualizar(true);
            mostrarToast("Se eliminó el Producto: #" + id, "error");
            console.log("Se eliminó el Producto: #" + id);
        }
    }

    const agregarProductoCarrito = (id) => {
        let producto = carrito.find(item => item.id == id);

        if (producto) {
            producto.cantidad++;
            setCarrito([...carrito]);
        } else {
            producto = productos.find(item => item.id == id);
            producto.cantidad = 1;
            setCarrito([...carrito, producto]);
        }

        mostrarToast("Se agregó al Carrito, el Producto: #" + id, "ok");
        console.log("Se agregó al Carrito, el Producto: #" + id);
    }

    const eliminarProductoCarrito = (id) => {
        const carritoActualizado = carrito.filter(item => item.id != id);
        setCarrito([...carritoActualizado]);
        mostrarToast("Se eliminó del Carrito, el Producto: #" + id, "error");
        console.log("Se eliminó del Carrito, el Producto: #" + id);
    }

    const vaciarCarrito = () => {
        setCarrito([]);
        mostrarToast("Se vació el Carrito!", "error");
        console.log("Se vació el Carrito!");
    }

    const cantidadProductosCarrito = () => {
        return carrito.reduce((acum, item) => acum += item.cantidad, 0);
    }

    const sumaProductosCarrito = () => {
        return carrito.reduce((acum, item) => acum += item.cantidad * item.precio, 0);
    }

    const incrementarItem = (id) => {
        const producto = carrito.find(item => item.id == id);
        setCarrito([...carrito]);
        producto.cantidad++;
        mostrarToast("Se incrementó la cantidad del Producto: #" + id, "warning");
        console.log("Se incrementó la cantidad del Producto: #" + id);
    }

    const decrementarItem = (id) => {
        const producto = carrito.find(item => item.id == id);

        if (producto.cantidad > 1) {
            producto.cantidad--;
            setCarrito([...carrito]);
            mostrarToast("Se decrementó la cantidad del Producto: #" + id, "warning");
            console.log("Se decrementó la cantidad del Producto: #" + id);
        } else {
            eliminarProductoCarrito(id);
        }
    } */

    const eliminarProducto = async (id) => {
        dispatch(ELIMINAR_PRODUCTO_ACTION(id));
        mostrarToast("Se eliminó el Producto:!", "error");
    }

    const mostrarToast = (message, type) => {        
        setMensaje(message);
        setTipoMensaje(type == "error" ? "bg-danger" : type == "warning" ? "bg-warning" : "bg-success");
        const nikeToast = document.getElementById("nikeToast");
        const toastBootstrap = bootstrap.Toast.getOrCreateInstance(nikeToast);        
        toastBootstrap.show();
    }

    const mostrarModal = (id, message) => {
        setMensaje(message);
        setIdProducto(id);
    }

    /* return <APIContext.Provider value={{productos, carrito, agregarProducto, editarProducto, eliminarProducto, agregarProductoCarrito, eliminarProductoCarrito, vaciarCarrito, cantidadProductosCarrito, sumaProductosCarrito, incrementarItem, decrementarItem, mostrarToast, mostrarModal}}> */
    return <APIContext.Provider value={{mostrarToast, mostrarModal}}>
        <div className="toast-container position-fixed top-0 end-0 p-3">
            <div id="nikeToast" className="toast" role="alert" aria-live="assertive" aria-atomic="true">
                <div className={`toast-header text-white ${tipoMensaje}`}>
                    <img src="https://nikearprod.vteximg.com.br/arquivos/favicon-32x32.png" alt="Nike Argentina" width={16} />
                    <strong className="me-auto mx-1">Nike Argentina</strong>
                    <small>ahora</small>
                    <button type="button" className="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
                </div>
                <div className="toast-body">
                    {mensaje}
                </div>
            </div>
        </div>

        <div className="modal fade" id="nikeModal" tabIndex="-1" aria-labelledby="nikeModal" aria-hidden="true">
            <div className="modal-dialog">
                <div className="modal-content">
                <div className="modal-header">
                    <h1 className="modal-title fs-5">Nike Argentina</h1>
                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div className="modal-body">
                    {mensaje}
                </div>
                <div className="modal-footer">
                    <button type="button" className="btn btn-primary" data-bs-dismiss="modal" onClick={() => {eliminarProducto(idProducto)}}>Aceptar</button>
                    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
                </div>
                </div>
            </div>
        </div>

        {children}
    </APIContext.Provider>
}

export default APIContextProvider