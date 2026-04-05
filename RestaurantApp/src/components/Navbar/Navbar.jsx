import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-inner">
                {/* LEFT LOGO */}
                <div className="nav-logo">
                    <img src="/Logo.png" alt="Kraft Kitchen Logo" />
                </div>

                {/* RIGHT MENU */}
                <div className="nav-links">
                    <Link to="/veg">Veg</Link>
                    <Link to="/nonveg">Non-Veg</Link>
                    <Link to="/desserts">Desserts</Link>
                    <Link to="/beverages">Beverages</Link>
                    <Link to="/allitems">AllItems</Link>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;