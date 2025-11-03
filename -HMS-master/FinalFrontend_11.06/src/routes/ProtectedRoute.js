import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ allowedRoles, children }) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  // 🛠 Ensure consistent formatting for comparison
  const normalizedRole = role ? role.toUpperCase() : null;

  if (!token) {
    console.warn("No token found, redirecting to login...");
    return <Navigate to="/login" replace />;
  }

  if (!normalizedRole || !allowedRoles.includes(normalizedRole)) {
    console.warn("Unauthorized role:", normalizedRole);
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default ProtectedRoute;
