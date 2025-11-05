import { useState } from "react";
import { Login } from "../components/Login";
import {Register} from "../components/Register"
import { NavBar } from "../components/NavBar";
import "../assets/css/form.css";

export const RegisterPage = () => {
 
  return ( 
    <>
      
      <div>
      <Register/>
      </div>
      
    </>
  );
}
