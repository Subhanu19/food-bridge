import React, { useContext } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { NotificationProvider } from './contexts/NotificationContext';
import Header from './components/layout/Header';
import RoleSelection from './components/auth/RoleSelection';
import DonorDashboard from './dashboards/DonorDashboard';
import NGODashboard from './dashboards/NGODashboard';
import VolunteerDashboard from './dashboards/VolunteerDashboard';
import AdminDashboard from './dashboards/AdminDashboard';
import { AuthContext } from './contexts/AuthContext';

const AppContent = () => {
  const { user, role } = useContext(AuthContext);

  if (!user || !role) {
    return <RoleSelection />;
  }

  const renderDashboard = () => {
    switch (role) {
      case 'donor':
        return <DonorDashboard />;
      case 'ngo':
        return <NGODashboard />;
      case 'volunteer':
        return <VolunteerDashboard />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <RoleSelection />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        {renderDashboard()}
      </main>
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <NotificationProvider>
        <AppContent />
      </NotificationProvider>
    </AuthProvider>
  );
};

export default App;