import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [user, setUser] = useState(null); // <-- NEW: Store user profile
    const [isAuthenticated, setIsAuthenticated] = useState(!!token);
    const [isAdminRegistered, setIsAdminRegistered] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const initializeAuth = async () => {
            try {
                setLoading(true);
                // 1. Check admin registration status
                const checkResponse = await api.get('/admin/check');
                setIsAdminRegistered(checkResponse.data.exists);

                // 2. If token exists, fetch user profile
                if (token) {
                    const profileResponse = await api.get('/admin/profile');
                    setUser(profileResponse.data);
                    setIsAuthenticated(true);
                }
            } catch (error) {
                // If profile fetch fails (e.g., bad token), log out
                console.error('Error initializing auth:', error);
                localStorage.removeItem('token');
                setToken(null);
                setIsAuthenticated(false);
            } finally {
                setLoading(false);
            }
        };
        initializeAuth();
    }, [token]); // <-- Run only when token changes or on load

    const login = async (username, password) => {
        // 1. Log in
        const response = await api.post('/admin/login', { username, password });
        const { token } = response.data;
        localStorage.setItem('token', token);
        setToken(token); // <-- This will trigger the useEffect to fetch profile

        // 2. Fetch profile immediately (optional, but good for UX)
        const profileResponse = await api.get('/admin/profile');
        setUser(profileResponse.data);
        setIsAuthenticated(true);
    };

    const register = async (username, email, password) => {
        await api.post('/admin/register', { username, email, password });
        setIsAdminRegistered(true);
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null); // <-- NEW: Clear user on logout
        setIsAuthenticated(false);
    };

    const value = {
        token,
        user, // <-- NEW: Expose user
        isAuthenticated,
        isAdminRegistered,
        loading,
        login,
        register,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    return useContext(AuthContext);
};