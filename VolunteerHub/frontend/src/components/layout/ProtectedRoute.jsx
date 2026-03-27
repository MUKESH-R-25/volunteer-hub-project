import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const ProtectedRoute = ({ allowedRoles }) => {
    const { user, loading } = useAuth();

    if (loading) return <div>Loading...</div>;

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !user.roles.some(role => allowedRoles.includes(role))) {
        const primaryRole = user.roles[0]?.replace('ROLE_', '').toLowerCase();
        return <Navigate to={`/${primaryRole}/dashboard`} replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;
