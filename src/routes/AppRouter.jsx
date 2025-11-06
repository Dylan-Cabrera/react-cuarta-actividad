import { Navigate, Route, Routes } from 'react-router-dom'
import {HomePage} from "../pages/HomePage"
import { LoginPage } from '../pages/LoginPage'
import { RegisterPage } from '../pages/RegisterPage'
import { PublicRoutes } from './PublicRoutes'
import { PrivateRoutes } from './PrivateRoutes'


export const AppRouter = () => {
  return (
    <Routes>
      <Route element={<PublicRoutes/>}>
        <Route path='/login' element={<LoginPage/>}/>
        <Route path='/register' element={<RegisterPage/>}/>
      </Route>
      <Route element={<PrivateRoutes/>}>
        <Route path='/home' element={<HomePage/>}/>
              {/* para cualquier otro path */}
            <Route path='*' element={<Navigate to="/home" />}/>
      </Route>

        </Routes>
  )
}
