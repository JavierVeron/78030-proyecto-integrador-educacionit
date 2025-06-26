import Logo from "./Logo"
import NavBar from "./NavBar"

const Header = () => {
    return (
        <div className="container-fluid my-3">
            <div className="row">
                <div className="col-md-1">
                    <Logo />
                </div>
                <div className="col-md-10">
                    <NavBar />
                </div>
                <div className="col-md-1">
                    
                </div>
            </div>
        </div>
    )
}

export default Header