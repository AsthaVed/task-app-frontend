import { createContext, useContext, useState } from 'react'
import type { AuthProviderProps, AuthContextType } from '../types/auth';
import type { User } from '../types/user';

// create context
const AuthContext = createContext<AuthContextType | null>(null)

// provider component
export const AuthProvider = ({children}: AuthProviderProps) => {
    const [token, setToken] = useState<string | null>(localStorage.getItem("token") || null);
    const [user, setUser] = useState<User| null>(JSON.parse(localStorage.getItem("user") || "null"));

    // login function
    const loginAuth = (user: User, accessToken: string) => {
        localStorage.setItem("token", accessToken);
    localStorage.setItem("user", JSON.stringify(user));
        setUser(user);
        setToken(accessToken);
    }

    const logout = () => {
         localStorage.removeItem("token");
    localStorage.removeItem("user");
        setUser(null);
        setToken(null)
    }

    return(
        <AuthContext.Provider value={{user, token, loginAuth, logout}}>
            {children}
        </AuthContext.Provider>
    )
}

//custom hook
export const useAuth = () => {
    const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}