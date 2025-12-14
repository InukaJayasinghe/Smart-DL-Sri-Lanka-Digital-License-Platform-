import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, User, BarChart3, CreditCard, Award } from 'lucide-react';

const Header: React.FC = () => {
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: 'Dashboard', icon: BarChart3 },
    { path: '/verify', label: 'Verify License', icon: Shield },
    { path: '/profile', label: 'Profile', icon: User },
    { path: '/fines', label: 'Fines', icon: CreditCard },
    { path: '/appreciation', label: 'Recognition', icon: Award }
  ];

  return (
    <header className="bg-gradient-to-r from-blue-900 via-blue-800 to-teal-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3">
            <Shield className="h-8 w-8 text-white" />
            <div>
              <h1 className="text-xl font-bold text-white">Smart DL</h1>
              <p className="text-xs text-blue-200">Sri Lanka Digital License</p>
            </div>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-white/20 text-white' 
                      : 'text-blue-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>
          
          <div className="flex items-center space-x-4">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-white">Officer Silva</p>
              <p className="text-xs text-blue-200">Traffic Police</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <User className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;