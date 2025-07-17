import { useContext } from "react";
import { APIContext } from "./context/APIContext";

const Card = ({item}) => {
    const {agregarProductoCarrito} = useContext(APIContext);

    return (
        <div className="col-md-4">
            <div className="card border-0 mb-3">
                <img src={item.foto} className="card-img-top" alt={item.nombre} />
                <div className="card-body">
                    <h5 className="card-title">{item.nombre}</h5>
                    <p className="card-text text-secondary">{item.detalles}</p>
                    <p className="card-text fw-bold">${item.precio}</p>
                    <p><button className="btn btn-dark rounded-pill fw-bold px-5" onClick={() => {agregarProductoCarrito(item.id)}}>Agregar al Carrito</button></p>
                </div>
            </div>
        </div>
    )
}

export default Card