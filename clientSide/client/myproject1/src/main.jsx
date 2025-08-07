import React from "react";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "flowbite-react";
import Login from "./components/login.jsx";
import { ToastContainer } from "react-toastify";

createRoot(document.getElementById("root")).render(
  <>
    <ToastContainer autoClose={3000} />

    <React.StrictMode>
      <Login />
    </React.StrictMode>
  </>
);
