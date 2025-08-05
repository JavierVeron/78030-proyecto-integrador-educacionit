import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useParams, useSearchParams } from "react-router-dom";
import Card from "./Card"
import { OBTENER_PRODUCTOS_ACTION } from "./redux/actions/productsActions";

const Catalogo = () => {
    const {productos, loading, error} = useSelector(state => state.productos);
    const [items, setItems] = useState([]);
    const {id} = useParams();
    const [searchParams, setSearchParams] = useSearchParams();
    const dispatch = useDispatch();    
    
    useEffect(() => {
        dispatch(OBTENER_PRODUCTOS_ACTION());
    }, [dispatch]);

    useEffect(() => {
        if (id) {
            setItems(productos.filter(item => item.categoria == id));    
        } else if (searchParams.get("buscar")) {
            setItems(productos.filter(item => item.nombre.toUpperCase().includes(searchParams.get("buscar").toUpperCase())));
        } else {            
            setItems(productos);
        }
    }, [id, productos, searchParams]);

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