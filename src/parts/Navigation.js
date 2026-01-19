import { Link, useLocation } from "react-router-dom";

function Navigation() {
    const { pathname } = useLocation();

    return (
        <nav className="nav nav-tabs px-3 mt-3">
            <Link className={`nav-link ${pathname === "/" ? "active" : ""}`} to="/">
                Home
            </Link>
            <Link className={`nav-link ${pathname === "/expenses" ? "active" : ""}`} to="/expenses">
                Expenses
            </Link>
        </nav>
    );
}

export default Navigation;
