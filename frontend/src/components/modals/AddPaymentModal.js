import React, { useState, useEffect } from 'react';

const getNowString = () => new Date().toISOString().slice(0, 16);

const AddPaymentModal = ({ show, onClose, onSave, clients, licenses }) => {
  const [clientId, setClientId] = useState('');
  const [licenseId, setLicenseId] = useState('');
  const [amountPaid, setAmountPaid] = useState('');
  const [totalAmount, setTotalAmount] = useState('');
  const [paymentMode, setPaymentMode] = useState('UPI');
  const [paymentDate, setPaymentDate] = useState(getNowString());
  const [remarks, setRemarks] = useState('');

  const [filteredLicenses, setFilteredLicenses] = useState([]);

  useEffect(() => {
    if (clientId) {
      setFilteredLicenses(licenses.filter(l => l.clientId == clientId));
      setLicenseId('');
    } else {
      setFilteredLicenses([]);
      setLicenseId('');
    }
  }, [clientId, licenses]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      clientId: Number(clientId),
      licenseId: Number(licenseId),
      amountPaid: parseFloat(amountPaid),
      totalAmount: parseFloat(totalAmount),
      paymentMode,
      paymentDate: new Date(paymentDate).toISOString(),
      remarks,
    });
  };

  if (!show) {
    return null;
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Add New Payment</h3>
          <button onClick={onClose} className="modal-close-button">&times;</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">

            <div className="form-group">
              <label>Client</label>
              <select value={clientId} onChange={(e) => setClientId(e.target.value)} required>
                <option value="" disabled>-- Select Client --</option>
                {clients.map(c => (
                  <option key={c.id} value={c.id}>{c.companyName}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>License</label>
              <select value={licenseId} onChange={(e) => setLicenseId(e.target.value)} required disabled={!clientId}>
                <option value="" disabled>-- Select License --</option>
                {filteredLicenses.map(l => (
                  <option key={l.id} value={l.id}>{l.licenseKey}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Amount Paid</label>
              <input type="number" step="0.01" value={amountPaid}
                onChange={(e) => setAmountPaid(e.target.value)} required
              />
            </div>

            <div className="form-group">
              <label>License Total Amount</label>
              <input type="number" step="0.01" value={totalAmount}
                onChange={(e) => setTotalAmount(e.target.value)} required
              />
            </div>

            <div className="form-group">
              <label>Payment Mode</label>
              <select value={paymentMode} onChange={(e) => setPaymentMode(e.target.value)}>
                <option value="BANK">Bank Transfer</option>
                <option value="UPI">UPI</option>
                <option value="CASH">Cash</option>
                <option value="ONLINE">Online</option>
              </select>
            </div>

            <div className="form-group">
              <label>Payment Date</label>
              <input type="datetime-local" value={paymentDate}
                onChange={(e) => setPaymentDate(e.target.value)} required
              />
            </div>

            <div className="form-group">
              <label>Remarks</label>
              <textarea value={remarks} onChange={(e) => setRemarks(e.target.value)} />
            </div>

          </div>
          <div className="modal-footer">
            <button type="button" onClick={onClose} className="secondary-button">
              Cancel
            </button>
            <button type="submit" className="primary-button">
              Save Payment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPaymentModal;