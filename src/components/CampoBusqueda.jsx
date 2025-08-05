import { useState } from "react"
import { replace, useLocation, useNavigate } from "react-router-dom";

const CampoBusqueda = () => {
    const paginas = ["/", "/productos", "/alta"];
    const [texto, setTexto] = useState("");
    const location = useLocation();
    const navigate = useNavigate();
    
    if (!paginas.some(item => item == location.pathname)) {
        return (<></>)
    }

    const buscar = () => {
        texto == "" ? navigate("/productos", {replace:true}) : navigate("/productos?buscar=" + texto, {replace:true});
        setTexto("");
    }

    return (
        <form className="d-flex" role="search">
            <input className="form-control me-2" type="text" value={texto} onInput={(e) => {setTexto(e.target.value)}} />
            <button className="btn btn-outline-dark" type="button" onClick={buscar}>Buscar</button>
        </form>
    )
}

export default CampoBusqueda