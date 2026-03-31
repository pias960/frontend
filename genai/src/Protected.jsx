import { Navigate } from "react-router-dom";
import { useContext } from "react";
import AuthContext from "./features/auth/services/auth.context";

const Protected = ({ children }) => {

    const { user, loading } = useContext(AuthContext);

    if (loading) return <div>Loading...</div>;

    if (!user) return <Navigate to="/login" replace />;

    return children;
};

export default Protected;