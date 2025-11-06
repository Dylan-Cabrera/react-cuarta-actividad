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
    {user ? <h1 className='font-[Courier_New,Courier,monospace] text-[#a0522d] text-center mb-5 text-2xl font-bold drop-shadow-[1px_1px_0_rgba(0,0,0,0.2)] tracking-[1px]'>¡Hola de nuevo {user}! </h1> : <h1 className='font-[Courier_New,Courier,monospace] text-[#a0522d] text-center mb-5 text-2xl font-bold drop-shadow-[1px_1px_0_rgba(0,0,0,0.2)] tracking-[1px]'>¡Hola de nuevo! </h1>}
      
    <div>
     <Login onLogin={handleLogin}/>
    </div>
    </>
  )
}
