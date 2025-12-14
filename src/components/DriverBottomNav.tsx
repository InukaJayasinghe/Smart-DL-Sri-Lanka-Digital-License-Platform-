import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, User, CreditCard, AlertTriangle } from 'lucide-react';

interface DriverBottomNavProps {
  darkMode: boolean;
}

const DriverBottomNav: React.FC<DriverBottomNavProps> = ({ darkMode }) => {
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/profile', label: 'Profile', icon: User },
    { path: '/fines', label: 'Fines', icon: CreditCard },
    { path: '/alerts', label: 'Alerts', icon: AlertTriangle },
  ];

  return (
    <nav className={`fixed bottom-0 left-0 right-0 ${
      darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
    } border-t z-30`}>
      <div className="flex">
        {navItems.map(({ path, label, icon: Icon }) => {
          const isActive = location.pathname === path;
          
          return (
            <Link
              key={path}
              to={path}
              className={`flex-1 flex flex-col items-center justify-center py-3 ${
                isActive 
                  ? 'text-blue-500' 
                  : darkMode ? 'text-gray-400' : 'text-gray-600'
              } transition-colors`}
            >
              <Icon className="h-5 w-5 mb-1" />
              <span className="text-xs font-medium">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default DriverBottomNav;