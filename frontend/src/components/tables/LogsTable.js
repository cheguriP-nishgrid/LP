import React from 'react';

// Helper to format the timestamp
const formatTimestamp = (timestamp) => {
    const options = {
        year: 'numeric', month: 'short', day: 'numeric',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
    };
    return new Date(timestamp).toLocaleString(undefined, options);
};

const LogsTable = ({ logs }) => {
    return (
        <table className="main-table">
            <thead>
            <tr>
                <th>Status</th>
                <th>License Key</th>
                <th>Message</th>
                <th>Client IP</th>
                <th>Timestamp</th>
            </tr>
            </thead>
            <tbody>
            {logs.length === 0 ? (
                <tr>
                    <td colSpan="5" style={{ textAlign: 'center' }}>No logs found.</td>
                </tr>
            ) : (
                logs.map((log) => (
                    <tr key={log.id}>
                        <td>
                <span className={`status-log-${log.validationStatus.toLowerCase()}`}>
                  {log.validationStatus}
                </span>
                        </td>
                        <td>{log.licenseKey}</td>
                        <td>{log.message}</td>
                        <td>{log.clientIp}</td>
                        <td>{formatTimestamp(log.timestamp)}</td>
                    </tr>
                ))
            )}
            </tbody>
        </table>
    );
};

export default LogsTable;