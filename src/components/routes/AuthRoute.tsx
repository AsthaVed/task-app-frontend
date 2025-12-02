import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

interface AuthRouteProprs{
    children: ReactNode
}
export default function AuthRoute({children}: AuthRouteProprs){
    const {token} = useAuth();
    console.log("auth token", token)
    if(token){
        return <Navigate to="/" replace />
    }
    return children
}