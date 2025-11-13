import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Header = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="header">
      <span className="header-user">
        Welcome, {user ? user.username : 'Admin'}
      </span>
            <button onClick={handleLogout} className="header-logout">
                Logout
            </button>
        </header>
    );
};

export default Header;