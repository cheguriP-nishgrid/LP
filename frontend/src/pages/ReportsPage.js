import React from 'react';

const ReportsPage = () => {
    return (
        <div>
            <div className="page-header">
                <h2>Reports</h2>
            </div>
            <button className="primary-button" style={{marginRight: '1rem'}}>Export Licenses (CSV)</button>
            <button className="primary-button">Export Payments (Excel)</button>
            <p style={{marginTop: '1rem'}}>Report gen</p>
        </div>
    );
};

export default ReportsPage;