import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import type {SignupForm, SignupResponse} from "../types/register"
import { useTheme } from "../context/ThemeContext";

function Register() {
  const {darkMode} = useTheme();
  const [signup, setSignup] = useState<SignupForm>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [hideShow, setHideShow] = useState<boolean>(false);
  const [confirmHideShow, setConfirmHideShow] = useState<boolean>(false);
  const navigate = useNavigate();

  const API_URL = import.meta.env.VITE_REACT_APP_API_URL;
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await axios.post<SignupResponse>(
        `${API_URL}/auth/signup`,
        signup
      );
      console.log(res.data);
      if (res.data.success) {
        navigate("/login");
        toast.success(res.data.message);
      } else {
        toast.error(res.data.message);
      }
    } catch (error: any) {
      toast.error(error.message);
    }
  };
  return (
    <div
        className={`min-h-screen pt-16 ${darkMode ? "bg-black" : "bg-gray-100"}`}
      >
    <div className={`max-w-xl m-auto mt-16 shadow-lg p-8 rounded-2xl ${darkMode ? "bg-gray-900 text-white  placeholder-gray-400 border-gray-700" : "bg-white text-black placeholder-gray-500 border-gray-300"}`}>
      <form onSubmit={handleSubmit}>
        <div className="space-y-5">
          <div className="flex justify-center text-2xl font-bold">
            <h1>Signup</h1>
          </div>
          <div>
            <label htmlFor="name" className="mb-2 text-sm">
              Name
            </label>
            <input
              type="name"
              id="name"
              name="name"
              value={signup.name}
              onChange={(e) => setSignup({ ...signup, name: e.target.value })}
              className="w-full border rounded-lg focus:ring-2 focus:ring-blue-500 p-3 outline-none"
              placeholder="Enter your name"
            />
          </div>
          <div>
            <label htmlFor="email" className="text-sm mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={signup.email}
              onChange={(e) => setSignup({ ...signup, email: e.target.value })}
              className="w-full border rounded-lg focus:ring-2 focus:ring-blue-500 p-3 outline-none"
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label htmlFor="password" className="text-sm mb-2">
              Password
            </label>
            <div className="relative">
                <input
              type={hideShow? "text": "password"}
              name="passowrd"
              id="passowrd"
              value={signup.password}
              onChange={(e) =>
                setSignup({ ...signup, password: e.target.value })
              }
              className="w-full border rounded-lg focus:ring-2 focus:ring-blue-500 p-3 outline-none"
              placeholder="Enter your password"
            />
            <button className="absolute right-3 top-1/2 -translate-1/2" type="button" onClick={() => setHideShow(!hideShow)}>{hideShow? "hide": "show"}</button>
            </div>
          </div>
          <div>
            <label htmlFor="confirmPassword" className="text-sm mb-2">
              Confirm Password
            </label>
            <div className="relative">
                <input
              type={confirmHideShow? "text": "password"}
              id="confirmPassword"
              name="confirmPassword"
              value={signup.confirmPassword}
              onChange={(e) =>
                setSignup({ ...signup, confirmPassword: e.target.value })
              }
              className="w-full border rounded-lg focus:ring-2 focus:ring-blue-500 p-3 outline-none"
              placeholder="Enter your confirm password"
            />
            <button className="absolute right-3 top-1/2 -translate-1/2" type="button" onClick={() => setConfirmHideShow(!confirmHideShow)}>
                {confirmHideShow? "hide" : "show"}
            </button>
            </div>
          </div>
          <div className="flex justify-center">
            <button
              type="submit"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-xl text-white rounded-lg"
            >
              Signup
            </button>
          </div>
        </div>
      </form>
    </div>
    </div>
  );
}

export default Register;
