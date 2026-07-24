import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import PatientList from './components/PatientList';
import MainDashboard from './components/MainDashboard';
import PatientProfile from './components/PatientProfile';
import LabResults from './components/LabResults';
import './index.css';

const App = () => {
  const [patients, setPatients] = useState([]);
  const [jessicaData, setJessicaData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await axios.get('https://fedskillstest.coalitiontechnologies.workers.dev', {
          headers: {
            Authorization: 'Basic Y29hbGl0aW9uOnNraWxscy10ZXN0'
          }
        });
        setPatients(response.data);
        const jessica = response.data.find(p => p.name === 'Jessica Taylor');
        setJessicaData(jessica);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Failed to load patient data.');
        setLoading(false);
      }
    };

    fetchPatients();
  }, []);

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontBold: '700' }}>Loading...</div>;
  if (error) return <div style={{ color: 'red', textAlign: 'center', marginTop: '50px' }}>{error}</div>;

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-layout">
        <PatientList patients={patients} activePatient="Jessica Taylor" />
        <MainDashboard patient={jessicaData} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', overflowY: 'auto' }}>
          <PatientProfile patient={jessicaData} />
          <LabResults results={jessicaData?.lab_results} />
        </div>
      </div>
    </div>
  );
};

export default App;
