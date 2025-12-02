
import type { User } from "./user";
import type { ReactNode } from "react";
// <></> -> reactNode
// interface User {
//   _id: string;        // MongoDB se aata hai
//   name: string;       // user name
//   email: string;      // login / display ke liye
// }
export interface AuthContextType {
  user: User | null;
  token: string | null;
  loginAuth: (user: User, token: string) => void;
  logout: () => void;
}

// => void → function kuch return nahi karta

// ✅ children ka proper type
export interface AuthProviderProps {
  children: ReactNode;
}