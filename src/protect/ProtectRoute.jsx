import { useContext, useState } from "react"
import { AuthContext } from "../context/ContextAuth"
import { Navigate, replace, useNavigate } from "react-router-dom";

const ProtectRoute = ({children}) =>{
    const {isHover , setHover} = useContext(AuthContext);
    const navigate = useNavigate()
    if(!isHover) {
        return <Navigate to={'/'} replace/>
    }
    return children;
}
export default ProtectRoute;