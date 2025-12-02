import type { User } from "./user";

export interface LoginForm{
    email: string,
    password: string
  }
export interface LoginResponse{
    message: string,
    success: boolean,
    accesstoken: string,
    user: User
  }
