import { NavBar } from '../components/NavBar';
import { Navigate, Outlet } from 'react-router-dom';

export const PublicRoutes = () => {
    const isLogged = localStorage.getItem("isLogged");

  return isLogged  ? (
    <Navigate to="home"/>
    
  ) : (
    <>
     <NavBar/>
     <Outlet/>
    </>
  )
}
