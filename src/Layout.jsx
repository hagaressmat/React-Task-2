import React from "react";
import Navbar from "./navbar/Navbar";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="bg-gray-200 min-h-screen">
      <Navbar />
      <div className="w-3/4 mx-auto my-18">
        <Outlet />
      </div>
    </div>
  );
}
