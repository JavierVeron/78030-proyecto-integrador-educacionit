import { useEffect, useState } from "react"
import productos from "../assets/productos.json"

const CarritoDeCompras = () => {
    const [carrito, setCarrito] = useState([]);

    useEffect(() => {
        const prod1 = productos.find(item => item.id == 1);
        const prod2 = productos.find(item => item.id == 3);
        setCarrito([prod1, prod2]);
    }, [])

    if (carrito.length == 0) {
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
                            {
                                carrito.map(item => (
                                    <tr key={item.id}>
                                        <td><img src={item.foto} alt={item.nombre} width={80} /></td>
                                        <td className="align-middle">{item.nombre}</td>
                                        <td className="align-middle">${item.precio}</td>
                                        <td className="align-middle">x1</td>
                                        <td className="align-middle">${item.precio}</td>
                                        <td className="align-middle text-end"><button className="btn btn-dark btn-sm">Borrar</button></td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default CarritoDeCompras