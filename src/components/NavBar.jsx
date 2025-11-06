import { Link, useNavigate } from "react-router-dom";


export const NavBar = () => {
const navigate = useNavigate()

const handleLogout = () => {
    localStorage.removeItem("isLogged"); 
    navigate("/login")
}

  return (
    <div id="navbar" className="list-none flex justify-center items-center gap-8 m-0 p-4 bg-[#84868b] border-b-2 border-[#61dafb]">

    <ul>
        <li>
            <Link to="/register" className="no-underline text-white font-medium text-[1.1rem] transition-all duration-300 ease-in-out hover:text-[#61dafb] hover:scale-105"> Register </Link>
        </li>
        <li>
            <Link to="/login" className="no-underline text-white font-medium text-[1.1rem] transition-all duration-300 ease-in-out hover:text-[#61dafb] hover:scale-105"> Login </Link>
        </li>
        <li>
            <Link to="/home" className="no-underline text-white font-medium text-[1.1rem] transition-all duration-300 ease-in-out hover:text-[#61dafb] hover:scale-105"> Home </Link>
        </li>
        <li>
            <button className="logout block mx-auto my-5 bg-[#a0522d] text-[#fffaf0] border-2 border-[#5a3e36] rounded-lg px-6 py-2.5 cursor-pointer font-[Courier_New,Courier,monospace] shadow-[2px_2px_6px_rgba(0,0,0,0.3)] transition-all duration-200 hover:bg-[#5a3e36] hover:scale-[1.03]" onClick={handleLogout} > Logout </button>
        </li>
    </ul>
    </div>
  )
}
