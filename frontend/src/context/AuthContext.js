
import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true); // ✅ CRITICAL
    const navigate = useNavigate();

    // ✅ Load auth from localStorage on mount
    useEffect(() => {
        console.log('🔄 AuthContext initializing...');

        const storedToken = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');

        console.log('📦 Found in localStorage:', {
            hasToken: !!storedToken,
            hasUser: !!storedUser
        });

        if (storedToken && storedUser) {
            try {
                const parsedUser = JSON.parse(storedUser);
                setToken(storedToken);
                setUser(parsedUser);
                console.log('✅ Auth restored for:', parsedUser.username);
            } catch (error) {
                console.error('❌ Failed to parse user data:', error);
                localStorage.removeItem('token');
                localStorage.removeItem('user');
            }
        } else {
            console.log('⚠️ No auth data in localStorage');
        }

        setLoading(false); // ✅ CRITICAL - Must be after checking localStorage
        console.log('✅ AuthContext ready');
    }, []);

    const login = (userData, authToken) => {
        console.log('💾 Saving auth for:', userData.username);

        // Save to state
        setUser(userData);
        setToken(authToken);

        // Save to localStorage
        localStorage.setItem('token', authToken);
        localStorage.setItem('user', JSON.stringify(userData));

        console.log('✅ Auth saved successfully');
    };
    // ✅ Add this below your login() function
    const register = (userData, authToken) => {
        console.log('📝 Registering user:', userData.username);

        // Save user and token to state
        setUser(userData);
        setToken(authToken);

        // Save to localStorage
        localStorage.setItem('token', authToken);
        localStorage.setItem('user', JSON.stringify(userData));

        console.log('✅ Registration data saved');
    };

    const logout = () => {
        console.log('🚪 Logging out');
        setUser(null);
        setToken(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const value = {
        user,
        token,
        login,
        logout,
        loading,
        register,
        isAuthenticated: () => !!user && !!token
    };

    // ✅ Show loading screen while checking auth
    if (loading) {
        return (
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100vh',
                fontSize: '20px',
                color: '#666'
            }}>
                🔄 Loading...
            </div>
        );
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

export default AuthContext;

