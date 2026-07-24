import React from 'react';
import { ArrowUp, ArrowDown, Wind, Thermometer, HeartPulse } from 'lucide-react';
import './VitalCards.css';

const VitalCards = ({ history }) => {
  const latest = history[0];

  const vitals = [
    {
      title: 'Respiratory Rate',
      value: `${latest.respiratory_rate.value} bpm`,
      status: latest.respiratory_rate.levels,
      icon: <div className="vital-icon-wrapper" style={{ backgroundColor: '#fff', color: '#10b981' }}><Wind size={48} /></div>,
      bgColor: 'var(--respiratory-bg)'
    },
    {
      title: 'Temperature',
      value: `${latest.temperature.value}°F`,
      status: latest.temperature.levels,
      icon: <div className="vital-icon-wrapper" style={{ backgroundColor: '#fff', color: '#ef4444' }}><Thermometer size={48} /></div>,
      bgColor: 'var(--temp-bg)'
    },
    {
      title: 'Heart Rate',
      value: `${latest.heart_rate.value} bpm`,
      status: latest.heart_rate.levels,
      icon: <div className="vital-icon-wrapper" style={{ backgroundColor: '#fff', color: '#ec4899' }}><HeartPulse size={48} /></div>,
      bgColor: 'var(--heart-bg)'
    }
  ];

  return (
    <div className="vital-cards-container">
      {vitals.map((vital, index) => (
        <div key={index} className="vital-card" style={{ backgroundColor: vital.bgColor }}>
          {vital.icon}
          <div className="vital-info">
            <span className="vital-title">{vital.title}</span>
            <span className="vital-value">{vital.value}</span>
            <div className="vital-status">
              {vital.status.toLowerCase().includes('lower') && <ArrowDown size={14} />}
              {vital.status.toLowerCase().includes('higher') && <ArrowUp size={14} />}
              <span>{vital.status}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default VitalCards;
