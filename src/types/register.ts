import type { User } from "./user";

 export interface SignupForm {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
  }
 export interface SignupResponse {
    message: string;
    success: boolean;
    user: User;
  }