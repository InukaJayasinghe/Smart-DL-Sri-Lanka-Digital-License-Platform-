import React from 'react';
import { Routes, Route } from 'react-router-dom';
import PoliceDashboard from '../pages/police/PoliceDashboard';
import VerifyLicense from '../pages/police/VerifyLicense';
import PoliceProfile from '../pages/police/PoliceProfile';
import PoliceFines from '../pages/police/PoliceFines';
import PoliceAppreciation from '../pages/police/PoliceAppreciation';
import PoliceAnalytics from '../pages/police/PoliceAnalytics';
import PoliceHeader from './PoliceHeader';
import { AuthUser } from '../App';

interface PoliceAppProps {
  user: AuthUser;
  onLogout: () => void;
}

const PoliceApp: React.FC<PoliceAppProps> = ({ user, onLogout }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <PoliceHeader user={user} onLogout={onLogout} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route path="/" element={<PoliceDashboard />} />
          <Route path="/verify" element={<VerifyLicense />} />
          <Route path="/profile" element={<PoliceProfile />} />
          <Route path="/fines" element={<PoliceFines />} />
          <Route path="/appreciation" element={<PoliceAppreciation />} />
          <Route path="/analytics" element={<PoliceAnalytics />} />
        </Routes>
      </main>
    </div>
  );
};

export default PoliceApp;