import React, { useState, useEffect } from 'react';
import api from '../services/api';
import AddPaymentModal from '../components/modals/AddPaymentModal';

const PaymentsTable = ({ payments }) => (
  <table className="main-table">
    <thead>
      <tr>
        <th>Client</th>
        <th>License Key</th>
        <th>Amount Paid</th>
        <th>Total Amount</th>
        <th>Mode</th>
        <th>Date</th>
      </tr>
    </thead>
    <tbody>
      {payments.length === 0 ? (
        <tr><td colSpan="6" style={{textAlign: 'center'}}>No payments found.</td></tr>
      ) : (
        payments.map(p => (
          <tr key={p.id}>
            <td>{p.clientCompanyName}</td>
            <td>{p.licenseKey}</td>
            <td>{p.amountPaid}</td>
            <td>{p.totalAmount}</td>
            <td>{p.paymentMode}</td>
            <td>{new Date(p.paymentDate).toLocaleString()}</td>
          </tr>
        ))
      )}
    </tbody>
  </table>
);

const PaymentsPage = () => {
  const [payments, setPayments] = useState([]);
  const [licenses, setLicenses] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchPayments();
    fetchClients();
    fetchLicenses();
  }, []);

  const fetchPayments = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/payments');
      setPayments(response.data);
    } catch (err) {
      setError('Failed to fetch payments.');
    } finally {
      setLoading(false);
    }
  };

  const fetchClients = async () => {
    try {
      const response = await api.get('/clients');
      setClients(response.data);
    } catch (err) {
      console.error("Failed to fetch clients:", err);
    }
  };

  const fetchLicenses = async () => {
    try {
      const response = await api.get('/licenses');
      setLicenses(response.data);
    } catch (err) {
      console.error("Failed to fetch licenses:", err);
    }
  };

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const handleSavePayment = async (paymentData) => {
    try {
      await api.post('/payments', paymentData);
      fetchPayments();
      handleCloseModal();
    } catch (err) {
      console.error('Failed to save payment:', err);
    }
  };

  return (
    <>
      <div className="page-header">
        <h2>Payment Tracking</h2>
        <button onClick={handleOpenModal} className="primary-button">
          Add Payment
        </button>
      </div>

      {loading && <p>Loading payments...</p>}
      {error && <p className="error-message">{error}</p>}

      {!loading && !error && (
        <PaymentsTable payments={payments} />
      )}

      {isModalOpen && (
        <AddPaymentModal
          show={isModalOpen}
          onClose={handleCloseModal}
          onSave={handleSavePayment}
          clients={clients}
          licenses={licenses}
        />
      )}
    </>
  );
};

export default PaymentsPage;