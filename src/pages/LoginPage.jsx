import React, { useState } from 'react'
import { NavBar } from '../components/NavBar'
import { Login } from '../components/Login'


export const LoginPage = () => {

    const [user, setUser] = useState("")
    const handleLogin = (username) => {
    setUser(username)
    } 
  return (
    <>
    <NavBar onLogout={handleLogin} />
    {user ? <h1>¡Hola de nuevo {user}! </h1> : <h1>¡Hola de nuevo! </h1>}
      
    <div>
     <Login onLogin={handleLogin}/>
    </div>
    </>
  )
}
