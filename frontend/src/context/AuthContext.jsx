import { createContext, useState } from "react";
import API from "../services/api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("userInfo"))
  );

  const login = async (credentials) => {
    const { data } = await API.post(
      "/auth/login",
      credentials
    );

    localStorage.setItem(
      "userInfo",
      JSON.stringify(data)
    );

    setUser(data);

    return data;
  };

  const register = async (userData) => {
    const { data } = await API.post(
      "/auth/register",
      userData
    );

    localStorage.setItem(
      "userInfo",
      JSON.stringify(data)
    );

    setUser(data);

    return data;
  };

  const logout = () => {
    localStorage.removeItem("userInfo");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};