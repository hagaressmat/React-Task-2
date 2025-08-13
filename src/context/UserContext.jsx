import axios from "axios";
import { createContext, useEffect, useState } from "react";

export let UserContext = createContext();

export function UserContextProvider(props) {
  let [user, setUser] = useState(null);

  async function getUserData() {
    let response = await axios.get(
      `https://linked-posts.routemisr.com/users/profile-data`,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );

    if (response.data.message == "success") {
      setUser(response.data.user);
    }
  }

  useEffect(() => {
    if (localStorage.getItem("token")) {
      getUserData();
    }
  }, []);

  return (
    <UserContext.Provider value={{ getUserData, user, setUser }}>
      {props.children}
    </UserContext.Provider>
  );
}
