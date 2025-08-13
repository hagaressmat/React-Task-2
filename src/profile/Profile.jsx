import React, { useContext } from "react";
import { CounterContext } from "../context/CounterContext";
import EditProfile from "./EditProfile";

export default function Profile() {
  let { setCount, count } = useContext(CounterContext);

  return (
    <div>
      <EditProfile />
    </div>
  );
}
