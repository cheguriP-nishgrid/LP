import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';


import Layout from './components/layout/Layout';
import PrivateRoute from './components/PrivateRoute';


import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import ClientsPage from './pages/ClientsPage';
import LicensesPage from './pages/LicensesPage';
import PaymentsPage from './pages/PaymentsPage';
import LogsPage from './pages/LogsPage';
import ReportsPage from './pages/ReportsPage';

function App() {
    const { loading } = useAuth();

    if (loading) {
        return <div>Loading application...</div>;
    }

    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* --- NEW Dashboard Routes --- */}
            <Route
                path="/"
                element={
                    <PrivateRoute>
                        <Layout />
                    </PrivateRoute>
                }
            >
                <Route index element={<DashboardPage />} />
                <Route path="clients" element={<ClientsPage />} />
                <Route path="licenses" element={<LicensesPage />} />
                <Route path="payments" element={<PaymentsPage />} />
                <Route path="logs" element={<LogsPage />} />
                <Route path="reports" element={<ReportsPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/" />} />
        </Routes>
    );
}

export default App;