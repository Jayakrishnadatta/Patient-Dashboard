import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { ArrowUp, ArrowDown } from 'lucide-react';
import './DiagnosisHistory.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const DiagnosisHistory = ({ history }) => {
  // Take last 6 months
  const lastSixMonths = [...history].slice(0, 6).reverse();
  
  const data = {
    labels: lastSixMonths.map(h => `${h.month.substring(0, 3)}, ${h.year}`),
    datasets: [
      {
        label: 'Systolic',
        data: lastSixMonths.map(h => h.blood_pressure.systolic.value),
        borderColor: '#E66FD2',
        backgroundColor: '#E66FD2',
        tension: 0.4,
        pointRadius: 6,
        pointBackgroundColor: '#E66FD2',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
      },
      {
        label: 'Diastolic',
        data: lastSixMonths.map(h => h.blood_pressure.diastolic.value),
        borderColor: '#8C6FE6',
        backgroundColor: '#8C6FE6',
        tension: 0.4,
        pointRadius: 6,
        pointBackgroundColor: '#8C6FE6',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
      }
    },
    scales: {
      y: {
        min: 60,
        max: 180,
        ticks: {
          stepSize: 20,
          color: '#072635',
          font: {
            family: 'Manrope',
            size: 12
          }
        },
        grid: {
          color: '#CBCBCB',
          drawBorder: false,
        }
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#072635',
          font: {
            family: 'Manrope',
            size: 12
          }
        }
      }
    }
  };

  const latest = history[0].blood_pressure;

  return (
    <div className="diagnosis-history-card">
      <div className="chart-container-wrapper">
        <div className="chart-header">
          <span className="chart-title">Blood Pressure</span>
          <select className="chart-select">
            <option>Last 6 months</option>
          </select>
        </div>
        <div className="chart-area">
          <Line data={data} options={options} />
        </div>
      </div>

      <div className="chart-stats">
        <div className="stat-item systolic-stat">
          <div className="stat-label">
            <div className="dot systolic-dot"></div>
            <span>Systolic</span>
          </div>
          <div className="stat-value">{latest.systolic.value}</div>
          <div className="stat-trend">
            {latest.systolic.levels.toLowerCase().includes('higher') ? <ArrowUp size={14} fill="#072635" /> : <ArrowDown size={14} fill="#072635" />}
            <span>{latest.systolic.levels}</span>
          </div>
        </div>
        
        <div className="divider"></div>

        <div className="stat-item diastolic-stat">
          <div className="stat-label">
            <div className="dot diastolic-dot"></div>
            <span>Diastolic</span>
          </div>
          <div className="stat-value">{latest.diastolic.value}</div>
          <div className="stat-trend">
            {latest.diastolic.levels.toLowerCase().includes('lower') ? <ArrowDown size={14} fill="#072635" /> : <ArrowUp size={14} fill="#072635" />}
            <span>{latest.diastolic.levels}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiagnosisHistory;
