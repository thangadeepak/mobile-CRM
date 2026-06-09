import React, { createContext, useState, useEffect, useContext } from "react";
import apiCall from "../utils/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyUser = async () => {
      const token = localStorage.getItem("crm_token");
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const userData = await apiCall("/auth/me");
        setUser(userData);
      } catch (error) {
        console.error("Token verification failed", error);
        localStorage.removeItem("crm_token");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    verifyUser();
  }, []);

  const login = async (email, password) => {
    try {
      const data = await apiCall("/auth/login", {
        method: "POST",
        body: { email, password },
      });
      
      localStorage.setItem("crm_token", data.token);
      setUser({
        _id: data._id,
        username: data.username,
        email: data.email,
      });
      return data;
    } catch (error) {
      throw error;
    }
  };

  const register = async (username, email, password) => {
    try {
      const data = await apiCall("/auth/register", {
        method: "POST",
        body: { username, email, password },
      });

      localStorage.setItem("crm_token", data.token);
      setUser({
        _id: data._id,
        username: data.username,
        email: data.email,
      });
      return data;
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem("crm_token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
