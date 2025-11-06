import React from 'react'
import { useForm } from '../hooks/useForm'

export const Login = ({onLogin}) => {
  const initialForm = {
    username: "",
    password: ""
  }

  const [ form, handleChange, handleSubmit] = useForm(initialForm)

  return (
    <>
    <form onSubmit={(event) => handleSubmit(event, onLogin)} className='bg-[#fdf5e6] border-2 border-[#d2b48c] rounded-xl p-8 mx-auto my-8 max-w-[380px] shadow-[5px_5px_15px_rgba(0,0,0,0.2)] font-[Courier_New,Courier,monospace] text-[#5a3e36] text-left relative'>

    <label htmlFor="username" className='block mt-4 font-bold text-[0.95rem] tracking-[0.5px]'> username </label>
    <input type="text" name='username' value={form.username}  onChange={handleChange} className='w-[95%] px-3 py-2 mt-1 border-2 border-[#d2b48c] rounded-md bg-[#fffaf0] font-[Courier_New,Courier,monospace] text-[0.95rem] outline-none shadow-[inset_2px_2px_5px_rgba(0,0,0,0.1)] transition-all duration-200 focus:border-[#a0522d] focus:shadow-[inset_1px_1px_5px_rgba(0,0,0,0.3)]'/>
    <label htmlFor="password" className='block mt-4 font-bold text-[0.95rem] tracking-[0.5px]'> Password </label>
    <input type="password" name='password' value={form.password}  onChange={handleChange} className='w-[95%] px-3 py-2 mt-1 border-2 border-[#d2b48c] rounded-md bg-[#fffaf0] font-[Courier_New,Courier,monospace] text-[0.95rem] outline-none shadow-[inset_2px_2px_5px_rgba(0,0,0,0.1)] transition-all duration-200 focus:border-[#a0522d] focus:shadow-[inset_1px_1px_5px_rgba(0,0,0,0.3)]'/>
    <button type="submit" className='block w-full mt-5 bg-[#d2b48c] text-[#fffaf0] font-bold border-2 border-[#a0522d] rounded-lg py-2.5 cursor-pointer font-[Courier_New,Courier,monospace] text-[1rem] shadow-[2px_2px_6px_rgba(0,0,0,0.3)] transition-all duration-200 hover:bg-[#a0522d] hover:scale-[1.03]'> Submit </button>
    </form>
    </>
  )
}
