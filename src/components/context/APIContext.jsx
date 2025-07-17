import { createContext, useEffect, useState } from "react";
import mockAPI from "../mockAPI";

export const APIContext = createContext();

const APIContextProvider = ({children}) => {
    const [productos, setProductos] = useState([]);
    const [carrito, setCarrito] = useState([]);
    const [actualizar, setActualizar] = useState(true);

    useEffect(() => {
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
            console.log("Se agregó el Producto: #" + id);
        }
    }

    const editarProducto = async (id, item) => {        
        const response = await mockAPI.put("/productos/" + id, item);              

        if (response.status == 200) {
            setActualizar(true);
            console.log("Se actualizó el Producto: #" + id);
        }
    }

    const eliminarProducto = async (id) => {
        const response = await mockAPI.delete("/productos/" + id);              

        if (response.status == 200) {
            setActualizar(true);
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

        console.log("Se agregó al Carrito, el Producto: #" + id);
    }

    const eliminarProductoCarrito = (id) => {
        const carritoActualizado = carrito.filter(item => item.id != id);
        setCarrito([...carritoActualizado]);
        console.log("Se eliminó del Carrito, el Producto: #" + id);
    }

    const vaciarCarrito = () => {
        setCarrito([]);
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
        console.log("Se incrementó la cantidad del Producto: #" + id);
    }

    const decrementarItem = (id) => {
        const producto = carrito.find(item => item.id == id);

        if (producto.cantidad > 1) {
            producto.cantidad--;
            setCarrito([...carrito]);
            console.log("Se decrementó la cantidad del Producto: #" + id);
        } else {
            eliminarProductoCarrito(id);
        }
    }

    return <APIContext.Provider value={{productos, carrito, agregarProducto, editarProducto, eliminarProducto, agregarProductoCarrito, eliminarProductoCarrito, vaciarCarrito, cantidadProductosCarrito, sumaProductosCarrito, incrementarItem, decrementarItem}}>
        {children}
    </APIContext.Provider>
}

export default APIContextProvider