import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "../../context/AuthContext";

 interface ProtectedProps{
        children: ReactNode
    }

export default function Protected({children}: ProtectedProps){
   
    const {token} = useAuth();
    console.log("token", token);

    if(!token){
        return <Navigate to='/login' replace />
    }
    return children

}