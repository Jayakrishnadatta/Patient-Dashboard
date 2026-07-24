import React from 'react';
import { Calendar, Shield, Phone, Heart } from 'lucide-react';
import './PatientProfile.css';

const PatientProfile = ({ patient }) => {
  if (!patient) return null;

  return (
    <div className="patient-profile-card">
      <div className="profile-header">
        <img src={patient.profile_picture} alt={patient.name} className="profile-large-img" />
        <h2>{patient.name}</h2>
      </div>

      <div className="info-list">
        <div className="info-item">
          <div className="info-icon-wrapper">
            <Calendar size={20} />
          </div>
          <div className="info-text">
            <span className="info-label">Date Of Birth</span>
            <span className="info-value">{patient.date_of_birth}</span>
          </div>
        </div>

        <div className="info-item">
          <div className="info-icon-wrapper">
            {patient.gender === 'Female' ? <Heart size={20} /> : <Heart size={20} />}
          </div>
          <div className="info-text">
            <span className="info-label">Gender</span>
            <span className="info-value">{patient.gender}</span>
          </div>
        </div>

        <div className="info-item">
          <div className="info-icon-wrapper">
            <Phone size={20} />
          </div>
          <div className="info-text">
            <span className="info-label">Contact Info.</span>
            <span className="info-value">{patient.phone_number}</span>
          </div>
        </div>

        <div className="info-item">
          <div className="info-icon-wrapper">
            <Phone size={20} />
          </div>
          <div className="info-text">
            <span className="info-label">Emergency Contact</span>
            <span className="info-value">{patient.emergency_contact}</span>
          </div>
        </div>

        <div className="info-item">
          <div className="info-icon-wrapper">
            <Shield size={20} />
          </div>
          <div className="info-text">
            <span className="info-label">Insurance Provider</span>
            <span className="info-value">{patient.insurance_type}</span>
          </div>
        </div>
      </div>

      <button className="show-info-btn">Show All Information</button>
    </div>
  );
};

export default PatientProfile;
