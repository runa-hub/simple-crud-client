import React, { use } from "react";
import { AuthContext } from "../../Auth/AuthContext";
import { Navigate, useLocation } from "react-router";

const PrivateRoutes = ({ children }) => {
  const { user } = use(AuthContext);
  const location=useLocation()
  if (user) {
    return children;
  }
  return <Navigate to="/auth/login" state={location.pathname}replace></Navigate>;
};

export default PrivateRoutes;
