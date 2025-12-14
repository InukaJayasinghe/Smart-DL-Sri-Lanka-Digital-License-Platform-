import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import DriverDashboard from '../pages/driver/DriverDashboard';
import DriverProfile from '../pages/driver/DriverProfile';
import DriverFines from '../pages/driver/DriverFines';
import DriverAlerts from '../pages/driver/DriverAlerts';
import DriverHeader from './DriverHeader';
import DriverBottomNav from './DriverBottomNav';
import { AuthUser } from '../App';

interface DriverAppProps {
  user: AuthUser;
  onLogout: () => void;
}

const DriverApp: React.FC<DriverAppProps> = ({ user, onLogout }) => {
  const [darkMode, setDarkMode] = useState(user.darkMode || false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'} transition-colors`}>
      <DriverHeader 
        user={user} 
        darkMode={darkMode} 
        onToggleDarkMode={toggleDarkMode}
        onLogout={onLogout}
      />
      
      <main className="pb-20">
        <Routes>
          <Route path="/" element={<DriverDashboard user={user} darkMode={darkMode} />} />
          <Route path="/profile" element={<DriverProfile user={user} darkMode={darkMode} />} />
          <Route path="/fines" element={<DriverFines user={user} darkMode={darkMode} />} />
          <Route path="/alerts" element={<DriverAlerts user={user} darkMode={darkMode} />} />
        </Routes>
      </main>

      <DriverBottomNav darkMode={darkMode} />
    </div>
  );
};

export default DriverApp;