// import { useState } from "react";
import "./App.css";
import Login from "./pages/Login";
import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import { Toaster } from "react-hot-toast";
import Header from "./components/layout/Header";
import Protected from "./components/routes/Protected";
import AuthRoute from "./components/routes/AuthRoute";

function App() {
  return (
    <>
      <Toaster position="top-right" />
      <Header />
        <Routes>
          <Route path="/login" element={<AuthRoute><Login /></AuthRoute>} />
          <Route path="/" element={ <Protected><Home /></Protected> } />
          <Route path="/signup" element={<AuthRoute><Register /></AuthRoute>} />
        </Routes>
    </>
  );
}

export default App;
