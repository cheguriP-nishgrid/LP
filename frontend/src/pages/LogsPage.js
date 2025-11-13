import React, { useState, useEffect } from 'react';
import api from '../services/api';
import LogsTable from '../components/tables/LogsTable';

const LogsPage = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchLogs();
    }, []);

    const fetchLogs = async () => {
        setLoading(true);
        setError('');
        try {
            // Call the new admin-protected endpoint
            const response = await api.get('/logs');
            setLogs(response.data);
        } catch (err) {
            setError('Failed to fetch validation logs.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="page-header">
                <h2>License Validation Logs</h2>
                <button onClick={fetchLogs} className="secondary-button">
                    Refresh Logs
                </button>
            </div>

            {loading && <p>Loading logs...</p>}
            {error && <p className="error-message">{error}</p>}

            {!loading && !error && (
                <LogsTable logs={logs} />
            )}
        </>
    );
};

export default LogsPage;