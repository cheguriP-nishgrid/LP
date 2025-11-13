import React, { useState } from 'react';

const getTodayString = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
};

const GenerateLicenseModal = ({ show, onClose, onSave, clients }) => {
    const [clientId, setClientId] = useState('');
    const [startDate, setStartDate] = useState(getTodayString());
    const [endDate, setEndDate] = useState('');
    const [paymentStatus, setPaymentStatus] = useState('UNPAID');
    const [autoSuspend, setAutoSuspend] = useState(true);
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!clientId) {
            setError('You must select a client.');
            return;
        }

        if (new Date(endDate) <= new Date(startDate)) {
            setError('End Date must be after Start Date.');
            return;
        }

        onSave({
            clientId: Number(clientId),
            startDate,
            endDate,
            paymentStatus,
            autoSuspend,
        });
    };

    if (!show) {
        return null;
    }

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h3>Generate New License</h3>
                    <button onClick={onClose} className="modal-close-button">&times;</button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="modal-body">

                        <div className="form-group">
                            <label>Assign to Client</label>
                            <select
                                value={clientId}
                                onChange={(e) => setClientId(e.target.value)}
                                required
                            >
                                <option value="" disabled>-- Select a client --</option>
                                {clients.map((client) => (
                                    <option key={client.id} value={client.id}>
                                        {client.companyName} (Code: {client.clientCode})
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Start Date</label>
                            <input
                                type="date"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                                min={getTodayString()}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>End Date</label>
                            <input
                                type="date"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                                min={startDate || getTodayString()}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Initial Payment Status</label>
                            <select
                                value={paymentStatus}
                                onChange={(e) => setPaymentStatus(e.target.value)}
                            >
                                <option value="UNPAID">Unpaid</option>
                                <option value="PARTIAL">Partial</option>
                                <option value="PAID">Paid</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Auto-Suspend on Non-Payment (after 30 days)?</label>
                            <input
                                type="checkbox"
                                checked={autoSuspend}
                                onChange={(e) => setAutoSuspend(e.target.checked)}
                                style={{ width: 'auto', height: 'auto' }}
                            />
                        </div>

                        {error && <p className="error-message">{error}</p>}

                    </div>
                    <div className="modal-footer">
                        <button type="button" onClick={onClose} className="secondary-button">
                            Cancel
                        </button>
                        <button type="submit" className="primary-button">
                            Generate License
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default GenerateLicenseModal;