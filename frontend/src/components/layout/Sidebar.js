import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
    return (
        <nav className="sidebar">
            <div className="sidebar-brand">License Admin</div>
            <ul className="sidebar-nav">
                <li>
                    <NavLink to="/" end>Dashboard</NavLink>
                </li>
                <li>
                    <NavLink to="/clients">Clients</NavLink>
                </li>
                <li>
                    <NavLink to="/licenses">Licenses</NavLink>
                </li>
                <li>
                    <NavLink to="/payments">Payments</NavLink>
                </li>
                <li>
                    <NavLink to="/logs">Logs</NavLink>
                </li>
                <li>
                    <NavLink to="/reports">Reports</NavLink>
                </li>
            </ul>
        </nav>
    );
};

export default Sidebar;