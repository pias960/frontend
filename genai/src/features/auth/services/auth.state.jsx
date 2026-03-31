import { useState, useEffect } from 'react';
import AuthContext from './auth.context';
import { currentUser } from "../api/auth.api";

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        const setCurrentUser = async () => {

            try {
                const data = await currentUser();
                setUser(data.user);
            } 
            catch (err) {
                console.error("fetchCurrentUser error", err?.response?.data || err);
                setError(err?.response?.data?.message || err.message);
            } 
            finally {
                setLoading(false);
            }

        }

        setCurrentUser();

    }, []);

    return (
        <AuthContext.Provider
            value={{ user, setUser, loading, setLoading, error, setError }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;