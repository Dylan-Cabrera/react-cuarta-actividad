import { Link } from "react-router-dom";
import "../assets/css/Navbar.css"

export const NavBar = ({onLogout}) => {
  return (
    <div id="navbar">

    <ul>
        <li>
            <Link to="/register"> Register </Link>
        </li>
        <li>
            <Link to="/login"> Login </Link>
        </li>
        <li>
            <Link to="/Home"> Home </Link>
        </li>
        <li>
            <button className="logout" onClick={() => {onLogout("")}}> Logout </button>
        </li>
    </ul>
    </div>
  )
}
