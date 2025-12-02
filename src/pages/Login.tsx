import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import type { LoginForm, LoginResponse } from "../types/login";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

function Login() {
  const { darkMode } = useTheme();
  const { loginAuth } = useAuth(); //useContext use
  const [login, setLogin] = useState<LoginForm>({ email: "", password: "" });
  const [hideShow, setHideShow] = useState<boolean>(false);
  const navigate = useNavigate();

  const API_URL = import.meta.env.VITE_REACT_APP_API_URL;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      let res = await axios.post<LoginResponse>(`${API_URL}/auth/login`, login);
      // alert(res.data);
      if (res.data.success) {
        loginAuth(res.data.user, res.data.accesstoken);
        // document.cookie = "token= " + res.data.accesstoken;
        // localStorage.setItem("login", login.email);
        navigate("/");
        toast.success(res.data.message);
      } else {
        toast.error(res.data.message);
      }
    } catch (error: any) {
      console.log(error.message);
      toast.error(error.message);
    }
  };

  return (
    <>
      <div
        className={`min-h-screen pt-16 ${darkMode ? "bg-black" : "bg-gray-100"}`}
      >
      <div
        className={`max-w-xl m-auto mt-16 shadow-lg rounded-2xl p-8 ${darkMode ? "bg-gray-900 text-white  placeholder-gray-400 border-gray-700" : "bg-white text-black placeholder-gray-500 border-gray-300"}`}
      >
        <form onSubmit={handleSubmit}>
          <div className="space-y-5">
            <div className="flex justify-center">
              <h1 className="font-bold text-2xl">Login</h1>
            </div>
            <div>
              <label htmlFor="email" className="text-sm mb-2">
                Email
              </label>
              <input
                type="email"
                className="w-full border p-3 focus:ring-2 focus:ring-blue-500 outline-none rounded-lg"
                placeholder="Enter your email"
                value={login.email}
                onChange={(e) => setLogin({ ...login, email: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="password" className="text-sm mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={hideShow ? "text" : "password"}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Enter your password"
                  value={login.password}
                  onChange={(e) =>
                    setLogin({ ...login, password: e.target.value })
                  }
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-1/2"
                  onClick={() => setHideShow(!hideShow)}
                >
                  {hideShow ? "hide" : "show"}
                </button>
              </div>
            </div>
            <div className="flex justify-center">
              <button
                className="px-6 py-3 text-xl bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                type="submit"
              >
                Login
              </button>
            </div>
          </div>
        </form>
      </div>
      </div>
    </>
  );
}

export default Login;
