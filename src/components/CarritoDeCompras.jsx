import { useContext } from "react";
import { APIContext } from "./context/APIContext"

const CarritoDeCompras = () => {
    const {carrito, eliminarProductoCarrito, vaciarCarrito, cantidadProductosCarrito, sumaProductosCarrito, incrementarItem, decrementarItem} = useContext(APIContext);

    if (cantidadProductosCarrito() == 0) {
        return (
            <div className="container my-5">
                <div className="row">
                    <div className="col text-center">
                        <h2 className="text-danger">Carrito de Compras vacío!</h2>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <h1 className="display-6 text-center">Carrito de Compras</h1>
                    <table className="table">
                        <tbody>
                            <tr>
                                <td colSpan={6} className="text-end">
                                    <span onClick={vaciarCarrito}>Vaciar <i className="bi bi-trash"></i></span>
                                </td>
                            </tr>
                            {
                                carrito.map(item => (
                                    <tr key={item.id}>
                                        <td><img src={item.foto} alt={item.nombre} width={80} /></td>
                                        <td className="align-middle">{item.nombre}</td>
                                        <td className="align-middle">${item.precio}</td>
                                        <td className="align-middle">
                                            <div className="btn-group" role="group">
                                                <button type="button" className="btn btn-outline-dark rounded-start-circle" onClick={() => {decrementarItem(item.id)}}>-</button>
                                                <button type="button" className="btn btn-outline-dark">{item.cantidad}</button>
                                                <button type="button" className="btn btn-outline-dark rounded-end-circle" onClick={() => {incrementarItem(item.id)}}>+</button>
                                            </div>
                                        </td>
                                        <td className="align-middle">${item.cantidad * item.precio}</td>
                                        <td className="align-middle text-end">
                                            <span onClick={() => {eliminarProductoCarrito(item.id)}}><i className="bi bi-trash"></i></span>
                                        </td>
                                    </tr>
                                ))
                            }
                            <tr>
                                <td colSpan={4} className="text-center"><b>Total a Pagar</b></td>
                                <td><b>${sumaProductosCarrito()}</b></td>
                                <td>&nbsp;</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default CarritoDeCompras