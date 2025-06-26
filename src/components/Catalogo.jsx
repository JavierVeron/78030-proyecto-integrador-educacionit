import { useEffect, useState } from "react"
import productos from "../assets/productos.json"
import Card from "./Card"

const Catalogo = () => {
    const [items, setItems] = useState([])

    useEffect(() => {        
        setItems(productos)
    }, [productos])

    if (items.length == 0) {
        return (
            <div className="container">
                <div className="row">
                    <div className="col text-center">
                        <h1 className="fw-bold">No hay Productos!</h1>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="container my-5">
            <div className="row">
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