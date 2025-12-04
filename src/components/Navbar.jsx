import { Link } from "react-router-dom";

// Prima cosa da fare da terminale installare react-router-dom con il comando:
// npm install react-router-dom

function Navbar() {
    return (
        <ul className="flex gap-10 mb-10">
            <li>
                <Link to="/">Home</Link>    
            </li>
            <li>
                <Link to="/about">About</Link>    
            </li>
            <li>    
                <Link to="/contatti">Contatti</Link>
            </li>
            <li>
                <Link to="/cards">Cards versione 1</Link>
            </li>
            <li>
                <Link to="/cards-children">Cards versione 2</Link>
            </li>   
        </ul>
    );
}
export default Navbar;