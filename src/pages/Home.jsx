import ThemeContext from "../context/ThemeContext";
import { useContext } from "react";
import "./Home.css"

function Home() {
    const { theme } = useContext(ThemeContext);

    return (
        <div className={`home ${theme}`}>
            <h1>current theme is {theme}</h1>
            <h1>Welcome to the Home Page</h1>

            <p>Discover different clubs and activities!</p>
        </div>
    )
}

export default Home;