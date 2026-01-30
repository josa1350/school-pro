import React from 'react';
import { Users, UserCheck, DollarSign, Award } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Dashboard = ({ stats }) => {
  const statCards = [
    { label: 'Total Students', value: stats.totalStudents || 0, icon: Users, color: '#3b82f6' },
    { label: 'Attendance Today', value: `${stats.attendanceRate || 0}%`, icon: UserCheck, color: '#10b981' },
    { label: 'Fees Collected', value: `$${stats.feesCollected || 0}`, icon: DollarSign, color: '#f59e0b' },
    { label: 'Top Performance', value: stats.topPerformance || 'N/A', icon: Award, color: '#ef4444' },
  ];

  const barData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Revenue ($)',
        data: [1200, 1900, 3000, 5000, 2000, 3000],
        backgroundColor: '#0056d2',
      },
    ],
  };

  const pieData = {
    labels: ['Paid', 'Pending', 'Overdue'],
    datasets: [
      {
        data: [65, 25, 10],
        backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
      },
    ],
  };

  return (
    <div className="animate-fade-in">
      <div className="stats-grid">
        {statCards.map((card, index) => (
          <div key={index} className="stat-card">
            <div className="stat-content">
              <h4>{card.label}</h4>
              <p>{card.value}</p>
            </div>
            <div className="stat-icon" style={{ backgroundColor: card.color }}>
              <card.icon size={24} />
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div className="glass-card p-8">
          <h3 className="mb-6 font-bold text-sm" style={{ color: 'var(--color-secondary-text)', textTransform: 'uppercase' }}>Revenue Overview</h3>
          <div style={{ height: '300px' }}>
            <Bar data={barData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>
        <div className="glass-card p-8">
          <h3 className="mb-6 font-bold text-sm" style={{ color: 'var(--color-secondary-text)', textTransform: 'uppercase' }}>Fee Status Distribution</h3>
          <div style={{ height: '300px', display: 'flex', justifyContent: 'center' }}>
            <Pie data={pieData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
