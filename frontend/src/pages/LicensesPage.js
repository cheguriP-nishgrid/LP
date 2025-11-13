import React, { useState, useEffect } from 'react';
import api from '../services/api';
import LicenseTable from '../components/tables/LicenseTable';
import GenerateLicenseModal from '../components/modals/GenerateLicenseModal';

const LicensesPage = () => {
    const [licenses, setLicenses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [clients, setClients] = useState([]);

    useEffect(() => {
        fetchLicenses();
        fetchClients();
    }, []);

    const fetchLicenses = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await api.get('/licenses');
            setLicenses(response.data);
        } catch (err) {
            setError('Failed to fetch licenses.');
        } finally {
            setLoading(false);
        }
    };

    const fetchClients = async () => {
        try {
            const response = await api.get('/clients');
            setClients(response.data);
        } catch (err) {
            console.error("Failed to fetch clients for modal:", err);
        }
    };

    const handleOpenModal = () => setIsModalOpen(true);
    const handleCloseModal = () => setIsModalOpen(false);

    const handleGenerateLicense = async (licenseData) => {
        try {
            await api.post('/licenses/generate', licenseData);
            fetchLicenses();
            handleCloseModal();
        } catch (err) {
            console.error('Failed to generate license:', err);
        }
    };

    const handleToggleBlock = async (license) => {
        const action = license.status === 'BLOCKED' ? 'unblock' : 'block';
        try {
            await api.put(`/licenses/${license.id}/${action}`);
            fetchLicenses();
        } catch (err) {
            console.error(`Failed to ${action} license:`, err);
        }
    };

    return (
        <>
            <div className="page-header">
                <h2>License Management</h2>
                <button onClick={handleOpenModal} className="primary-button">
                    Generate New License
                </button>
            </div>

            {loading && <p>Loading licenses...</p>}
            {error && <p className="error-message">{error}</p>}

            {!loading && !error && (
                <LicenseTable
                    licenses={licenses}
                    onToggleBlock={handleToggleBlock}
                />
            )}

            {isModalOpen && (
                <GenerateLicenseModal
                    show={isModalOpen}
                    onClose={handleCloseModal}
                    onSave={handleGenerateLicense}
                    clients={clients}
                />
            )}
        </>
    );
};

export default LicensesPage;