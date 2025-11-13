import React, { useState, useEffect } from 'react';
import api from '../services/api';
import ClientTable from '../components/tables/ClientTable';
import ClientModal from '../components/modals/ClientModal';

const ClientsPage = () => {
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedClient, setSelectedClient] = useState(null);

    // Fetch all clients when the component loads
    useEffect(() => {
        fetchClients();
    }, []);

    const fetchClients = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await api.get('/clients');
            setClients(response.data);
        } catch (err) {
            setError('Failed to fetch clients. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // --- Modal Handlers ---

    const handleOpenAddModal = () => {
        setSelectedClient(null); // Clear any selected client
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (client) => {
        setSelectedClient(client); // Set the client to edit
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedClient(null);
    };

    // --- Data Handlers ---

    const handleSaveClient = async (clientData) => {
        try {
            if (selectedClient) {
                // Update existing client
                await api.put(`/clients/${selectedClient.id}`, clientData);
            } else {
                // Add new client
                await api.post('/clients', clientData);
            }
            fetchClients(); // Refresh the client list
            handleCloseModal(); // Close the modal on success
        } catch (err) {
            console.error('Failed to save client:', err);
            // You could set a specific modal error here
        }
    };

    return (
        <>
            <div className="page-header">
                <h2>Clients Management</h2>
                <button onClick={handleOpenAddModal} className="primary-button">
                    Add New Client
                </button>
            </div>

            {loading && <p>Loading clients...</p>}
            {error && <p className="error-message">{error}</p>}

            {!loading && !error && (
                <ClientTable
                    clients={clients}
                    onEdit={handleOpenEditModal}
                />
            )}

            {isModalOpen && (
                <ClientModal
                    show={isModalOpen}
                    onClose={handleCloseModal}
                    onSave={handleSaveClient}
                    client={selectedClient} // Pass the selected client (or null)
                />
            )}
        </>
    );
};

export default ClientsPage;