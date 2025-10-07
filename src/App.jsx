import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LoginPage from "./page/LoginPage";
import RegisterPage from "./page/RegisterPage";
import { ToastContainer } from "react-toastify";
import ChatPage from "./page/ChatPage";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <div>Home Page</div>,
    },
    {
      path: "/login",
      element: <LoginPage/>,
    },
    {
      path: "/register",
      element: <RegisterPage/>,
    },
    {
      path: "/chat-page",
      element: <ChatPage/>,
    },
  ]);

  return <>
    <RouterProvider router={router} />
    <ToastContainer />
  </> 
}

export default App;
