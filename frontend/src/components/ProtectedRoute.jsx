import React from "react";
import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function ProtectedRoute({ allowedRole, children }) {
  const user_token = localStorage.getItem("user-token");
  if (!user_token) {
    return <Navigate to="/login" />;
  }
  let decoded = jwtDecode(user_token);
  if (decoded.role !== allowedRole) {
    return <Navigate to="/login" />;
  }

  return children;
}

export default ProtectedRoute;
