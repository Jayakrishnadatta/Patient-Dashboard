import React from 'react';
import DiagnosisHistory from './DiagnosisHistory';
import VitalCards from './VitalCards';
import DiagnosticList from './DiagnosticList';
import './MainDashboard.css';

const MainDashboard = ({ patient }) => {
  if (!patient) return null;

  return (
    <main className="main-dashboard">
      <div className="section-container diagnosis-history-section">
        <h2>Diagnosis History</h2>
        <DiagnosisHistory history={patient.diagnosis_history} />
        <VitalCards history={patient.diagnosis_history} />
      </div>

      <div className="section-container diagnostic-list-section">
        <h2>Diagnostic List</h2>
        <DiagnosticList list={patient.diagnostic_list} />
      </div>
    </main>
  );
};

export default MainDashboard;
