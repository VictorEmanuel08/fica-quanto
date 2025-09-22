// src/components/PrivateRoute.jsx
import { Navigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

export const PrivateRoute = ({ children }) => {
  const { user, isLoading } = useUser();

  if (isLoading) {
    return <div>Carregando...</div>; // Melhorar o Loading
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  return children;
};
