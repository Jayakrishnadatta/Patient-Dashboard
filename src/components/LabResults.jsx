import React from 'react';
import { Download } from 'lucide-react';
import './LabResults.css';

const LabResults = ({ results }) => {
  if (!results) return null;

  return (
    <div className="lab-results-card">
      <h2>Lab Results</h2>
      <div className="results-list">
        {results.map((result, index) => (
          <div key={index} className="result-item">
            <span>{result}</span>
            <Download size={20} className="download-icon" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LabResults;
