import React from "react";
import Login from "../login/Login";
import { Navigate } from "react-router-dom";

export default function ProdectRouting(props) {
  if (localStorage.getItem("token")) {
    return props.children;
  } else {
    return <Navigate to="/login" />;
  }
}
