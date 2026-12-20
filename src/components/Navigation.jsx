import { Link } from "react-router-dom";
import { useContext } from "react";
import ThemeContext from "../context/ThemeContext";

function Navigation() {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <nav className="navigation">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/clubs">Clubs</Link>
            <button onClick={toggleTheme}>Change Theme</button>
        </nav>
    )
}

export default Navigation;