import { useState } from "react";
import { createBrowserRouter, Link, RouterProvider } from "react-router-dom";
import Home from "./home/Home";
import Register from "./register/Register";
import Layout from "./Layout";
import { Toaster } from "react-hot-toast";
import "./App.css";
import { CounterContextProvider } from "./context/CounterContext";
import Login from "./login/Login";
import Profile from "./profile/Profile";
import { UserContextProvider } from "./context/UserContext";
import EditProfile from "./profile/EditProfile";
import ProdectRouting from "./prodectRouting/ProdectRouting";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      errorElement: (
        <div className="container">
          <h1>404 Not Fount </h1>
          <Link to="/">Back To Home</Link>
        </div>
      ),
      children: [
        { index: true, element: <Home /> },
        // { path: "/", element: <Home /> },
        {
          path: "home",
          element: (
            <ProdectRouting>
              <Home />
            </ProdectRouting>
          ),
        },
        {
          path: "profile",
          element: (
            <ProdectRouting>
              <Profile />
            </ProdectRouting>
          ),
        },
        {
          path: "editProfile",
          element: (
            <ProdectRouting>
              <EditProfile />
            </ProdectRouting>
          ),
        },
        { path: "login", element: <Login /> },
        { path: "register", element: <Register /> },
      ],
    },
  ]);

  return (
    <>
      <UserContextProvider>
        <CounterContextProvider>
          <RouterProvider router={router} />
          <Toaster />
        </CounterContextProvider>
      </UserContextProvider>
    </>
  );
}

export default App;
