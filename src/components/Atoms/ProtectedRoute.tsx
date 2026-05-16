import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useUserStore } from '../../store/userStore';
import ForbiddenAccess from '../Organism/ForbiddenAccess';

interface ProtectedRouteProps {
    allowedRoles?: string[];
    children?: JSX.Element;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRoles, children }) => {
    const user = useUserStore((state) => state.user);

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return (
            <ForbiddenAccess />
        );
    }

    // Si se envió children, se renderizan, caso contrario se utiliza Outlet para rutas anidadas
    return children ? children : <Outlet />;
};

export default ProtectedRoute;
