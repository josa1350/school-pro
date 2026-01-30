import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Students from './components/Students';
import Teachers from './components/Teachers';
import { useLocalStorage } from './hooks/useLocalStorage';

function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // LocalStorage Data
  const [students, setStudents] = useLocalStorage('alhuda_students', []);
  const [teachers, setTeachers] = useLocalStorage('alhuda_teachers', []);
  
  // Derived Stats for Dashboard
  const stats = {
    totalStudents: students.length,
    attendanceRate: 94, // Placeholder for now
    feesCollected: 1250, // Placeholder
    topPerformance: 'Grade 10 - A'
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard stats={stats} />;
      case 'students':
        return <Students students={students} setStudents={setStudents} />;
      case 'teachers':
        return <Teachers teachers={teachers} setTeachers={setTeachers} />;
      default:
        return (
          <div className="glass-card p-8" style={{ textAlign: 'center' }}>
            <h2 className="text-2xl font-bold mb-4">Coming Soon</h2>
            <p style={{ color: 'var(--color-secondary-text)' }}>
              The {activeView} module is currently under development as part of the template improvements.
            </p>
          </div>
        );
    }
  };

  return (
    <Layout 
      activeView={activeView} 
      setActiveView={setActiveView}
      isSidebarOpen={isSidebarOpen}
      setIsSidebarOpen={setIsSidebarOpen}
    >
      {renderView()}
    </Layout>
  );
}

export default App;