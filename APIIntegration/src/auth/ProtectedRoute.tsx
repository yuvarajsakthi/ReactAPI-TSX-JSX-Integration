import { Navigate, Outlet } from "react-router-dom";
import { tokenstore } from "./tokenstore";

type ProtectedRouteProps = {
  roles?: string[];
  redirectto?: string;
};

export default function ProtectedRoute({
  roles,
  redirectto = "/login",
}: ProtectedRouteProps) {
  const token = tokenstore.getToken();

  if (!token) return <Navigate to={redirectto} replace />;

  if (roles && roles.length > 0) {
    const userRole = tokenstore.getRole();

    if (!userRole || !roles.includes(userRole)) {
      return <Navigate to="/forbidden" replace />;
    }
  }

  return (
    <>
      <Outlet />
    </>
  );
}
