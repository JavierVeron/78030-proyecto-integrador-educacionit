import { Link } from "react-router-dom"
import { useSelector } from "react-redux"
import CampoBusqueda from "./CampoBusqueda";

const NavBar = () => {
    const total = useSelector(state => state.carrito.total);

    return (
        <ul className="nav justify-content-center">
            <li className="nav-item">
                <Link to={"/productos"} className="nav-link text-dark fw-bold">Todos</Link>
            </li>
            <li className="nav-item">
                <Link to={"/productos/basquet"} className="nav-link text-dark fw-bold">Basquet</Link>
            </li>
            <li className="nav-item">
                <Link to={"/productos/moda"} className="nav-link text-dark fw-bold">Moda</Link>
            </li>
            <li className="nav-item">
                <Link to={"/alta"} className="nav-link text-dark fw-bold">Alta</Link>
            </li>
            <li className="nav-item">
                <Link to={"/carrito"} className="nav-link text-dark fw-bold">Carrito ({total}) <i className="bi bi-cart"></i></Link>
            </li>
            <CampoBusqueda />
        </ul>
    )
}

export default NavBar