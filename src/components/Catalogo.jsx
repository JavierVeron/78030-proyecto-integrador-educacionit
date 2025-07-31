import { useContext, useEffect, useState } from "react"
import { useSelector } from "react-redux"
import Card from "./Card"
import { useParams } from "react-router-dom";
import { APIContext } from "./context/APIContext";

const Catalogo = () => {
    //const {productos} = useContext(APIContext);
    const productos = useSelector(state => state.productos)
    const [items, setItems] = useState([]);
    const {id} = useParams();

    useEffect(() => {        
        setItems(id ? productos.filter(item => item.categoria == id) : productos);
    }, [id, productos]);

    if (items.length == 0) {
        return (
            <div className="container my-5">
                <div className="row">
                    <div className="col text-center">
                        <h2 className="text-danger">No hay Productos!</h2>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="container my-5">
            <div className="row">
                <h1 className="display-6 text-center">Listado de Productos</h1>
                {
                    items.map(item => (
                        <Card key={item.id} item={item} />
                    ))
                }
            </div>
        </div>
    )
}

export default Catalogo