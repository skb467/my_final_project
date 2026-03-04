import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

function ProtectedRoutes() {
    const isAuthtoken = window.sessionStorage.length     
  return isAuthtoken>1 ? <Outlet/> : <Navigate to="/login"/>
}

export default ProtectedRoutes