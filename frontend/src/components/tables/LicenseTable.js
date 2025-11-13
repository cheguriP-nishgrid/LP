import React from 'react';

const LicenseTable = ({ licenses, onToggleBlock }) => {
    return (
        <table className="main-table">
            <thead>
            <tr>
                <th>License Key</th>
                <th>Client</th>
                <th>Status</th>
                <th>Payment</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Actions</th>
            </tr>
            </thead>
            <tbody>
            {licenses.length === 0 ? (
                <tr>
                    <td colSpan="7" style={{ textAlign: 'center' }}>No licenses found.</td>
                </tr>
            ) : (
                licenses.map((license) => {
                    const isBlocked = license.status === 'BLOCKED';
                    return (
                        <tr key={license.id}>
                            <td>{license.licenseKey}</td>
                            <td>{license.clientCompanyName}</td>
                            <td>
                                <span className={`status-${license.status.toLowerCase()}`}>
                                  {license.status}
                                </span>
                            </td>
                            <td>
                                {license.paymentStatus} ({license.paidPercentage}%)
                            </td>
                            <td>{new Date(license.startDate).toLocaleDateString()}</td>
                            <td>{new Date(license.endDate).toLocaleDateString()}</td>
                            <td>
                                <button
                                    onClick={() => onToggleBlock(license)}
                                    className={`action-button ${isBlocked ? 'action-unblock' : 'action-block'}`}
                                >
                                    {isBlocked ? 'Unblock' : 'Block'}
                                </button>
                            </td>
                        </tr>
                    );
                })
            )}
            </tbody>
        </table>
    );
};

export default LicenseTable;