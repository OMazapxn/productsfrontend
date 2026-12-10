import { Navigate, Outlet } from 'react-router';
import { useAuth } from './context/UseAuthContext';

function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth();

  if(isLoading)
    return (<h1>Cargando...</h1>)

  if (!isAuthenticated && !isLoading)
    return <Navigate to="/login" replace />
  return ( <Outlet />)
}

export default ProtectedRoute
