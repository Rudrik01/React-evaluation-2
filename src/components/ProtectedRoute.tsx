import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { Outlet } from "react-router-dom";
export default function ProtectedRoute() {
  const auth = useContext(AuthContext);
  return auth?.isAuthenticated ? (
    <>
      <Outlet />
    </>
  ) : (
    <Navigate to="/login" />
  );
}
