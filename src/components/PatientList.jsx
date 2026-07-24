import React from 'react';
import { Search, MoreHorizontal } from 'lucide-react';
import './PatientList.css';

const PatientList = ({ patients, activePatient }) => {
  return (
    <aside className="patient-list-container">
      <div className="patient-list-header">
        <h2>Patients</h2>
        <Search size={20} className="search-icon" />
      </div>
      <div className="patients-scroll-area">
        {patients.map((patient, index) => (
          <div 
            key={index} 
            className={`patient-card ${patient.name === activePatient ? 'active' : ''}`}
          >
            <div className="patient-basic-info">
              <img src={patient.profile_picture} alt={patient.name} className="patient-thumb" />
              <div className="patient-meta">
                <span className="patient-name">{patient.name}</span>
                <span className="patient-sub">{patient.gender}, {patient.age}</span>
              </div>
            </div>
            <MoreHorizontal size={20} className="more-icon" />
          </div>
        ))}
      </div>
    </aside>
  );
};

export default PatientList;
