import React, { useState, useEffect } from 'react';

const ClientModal = ({ show, onClose, onSave, client }) => {
    const [formData, setFormData] = useState({
        fullName: '',
        companyName: '',
        email: '',
        status: 'ACTIVE',
    });

    // Check if we are in "Edit" mode (client prop is provided)
    const isEditMode = !!client;

    // When the 'client' prop changes, update the form data
    useEffect(() => {
        if (client) {
            setFormData({
                fullName: client.fullName,
                companyName: client.companyName,
                email: client.email,
                status: client.status,
            });
        } else {
            // Reset to default for "Add" mode
            setFormData({
                fullName: '',
                companyName: '',
                email: '',
                status: 'ACTIVE',
            });
        }
    }, [client]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    if (!show) {
        return null;
    }

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h3>{isEditMode ? 'Edit Client' : 'Add New Client'}</h3>
                    <button onClick={onClose} className="modal-close-button">&times;</button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="modal-body">

                        <div className="form-group">
                            <label>Company Name</label>
                            <input
                                type="text"
                                name="companyName"
                                value={formData.companyName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Contact Person (Full Name)</label>
                            <input
                                type="text"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Status</label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                            >
                                <option value="ACTIVE">Active</option>
                                <option value="SUSPENDED">Suspended</option>
                            </select>
                        </div>

                    </div>
                    <div className="modal-footer">
                        <button type="button" onClick={onClose} className="secondary-button">
                            Cancel
                        </button>
                        <button type="submit" className="primary-button">
                            Save Client
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ClientModal;