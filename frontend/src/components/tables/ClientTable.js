import React from 'react';

const ClientTable = ({ clients, onEdit }) => {
    return (
        <table className="main-table">
            <thead>
            <tr>
                <th>Client Code</th>
                <th>Company Name</th>
                <th>Contact Person</th>
                <th>Email</th>
                <th>Status</th>
                <th>Actions</th>
            </tr>
            </thead>
            <tbody>
            {clients.length === 0 ? (
                <tr>
                    <td colSpan="6" style={{ textAlign: 'center' }}>No clients found.</td>
                </tr>
            ) : (
                clients.map((client) => (
                    <tr key={client.id}>
                        <td>{client.clientCode}</td>
                        <td>{client.companyName}</td>
                        <td>{client.fullName}</td>
                        <td>{client.email}</td>
                        <td>
                <span className={`status-${client.status.toLowerCase()}`}>
                  {client.status}
                </span>
                        </td>
                        <td>
                            <button
                                onClick={() => onEdit(client)}
                                className="action-button"
                            >
                                Edit
                            </button>
                        </td>
                    </tr>
                ))
            )}
            </tbody>
        </table>
    );
};

export default ClientTable;