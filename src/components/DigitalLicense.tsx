import React from 'react';
import { motion } from 'framer-motion';
import QRCode from 'react-qr-code';
import { User } from '../types';
import { Shield, Star, Calendar, MapPin } from 'lucide-react';

interface DigitalLicenseProps {
  user: User;
  darkMode?: boolean;
}

const DigitalLicense: React.FC<DigitalLicenseProps> = ({ user, darkMode = false }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'from-green-400 to-emerald-500';
      case 'warning': return 'from-yellow-400 to-orange-500';
      case 'suspended': return 'from-red-400 to-red-600';
      case 'expired': return 'from-gray-400 to-gray-600';
      default: return 'from-blue-400 to-blue-600';
    }
  };

  const getBadgeColor = (badge: string) => {
    switch (badge.toLowerCase()) {
      case 'gold driver': return 'from-yellow-400 to-yellow-600';
      case 'silver driver': return 'from-gray-300 to-gray-500';
      case 'bronze driver': return 'from-orange-400 to-orange-600';
      default: return 'from-blue-400 to-blue-600';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative overflow-hidden rounded-3xl p-6 ${
        darkMode 
          ? 'bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700' 
          : 'bg-gradient-to-br from-blue-50 to-indigo-100 border border-blue-200'
      } shadow-2xl`}
    >
      {/* Holographic Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full animate-pulse" />
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <Shield className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Smart DL
            </h3>
            <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Sri Lanka Digital License
            </p>
          </div>
        </div>
        
        <div className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getStatusColor(user.licenseStatus)}`}>
          <span className="text-white">{user.licenseStatus.toUpperCase()}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex items-start space-x-4 mb-6">
        <div className="relative">
          <img
            src={user.profileImage}
            alt={user.name}
            className="w-20 h-20 rounded-2xl object-cover border-4 border-white shadow-lg"
          />
          <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full" />
          </div>
        </div>
        
        <div className="flex-1">
          <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            {user.name}
          </h2>
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {user.licenseNumber}
          </p>
          <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'} mt-1`}>
            NIC: {user.nic}
          </p>
          
          <div className="flex items-center space-x-2 mt-2">
            <div className={`px-2 py-1 rounded-lg text-xs font-medium bg-gradient-to-r ${getBadgeColor(user.badge)}`}>
              <span className="text-white">{user.badge}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Star className="h-3 w-3 text-yellow-500" />
              <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Rank #{user.rank}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Points Display */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            Driving Points
          </span>
          <span className={`text-lg font-bold ${
            user.points >= 80 ? 'text-green-500' : 
            user.points >= 50 ? 'text-yellow-500' : 'text-red-500'
          }`}>
            {user.points}/{user.maxPoints}
          </span>
        </div>
        <div className={`w-full h-3 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(user.points / user.maxPoints) * 100}%` }}
            transition={{ duration: 1, delay: 0.5 }}
            className={`h-3 rounded-full bg-gradient-to-r ${
              user.points >= 80 ? 'from-green-400 to-green-600' : 
              user.points >= 50 ? 'from-yellow-400 to-yellow-600' : 'from-red-400 to-red-600'
            }`}
          />
        </div>
      </div>

      {/* License Details */}
      <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
        <div className="flex items-center space-x-2">
          <Calendar className={`h-4 w-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
          <div>
            <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>Expires</p>
            <p className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              {user.licenseExpiry}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <MapPin className={`h-4 w-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
          <div>
            <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>Categories</p>
            <p className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              {user.category.join(', ')}
            </p>
          </div>
        </div>
      </div>

      {/* QR Code */}
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'} mb-1`}>
            Safety Streak
          </p>
          <p className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            {user.safetyStreak} days
          </p>
        </div>
        
        <div className="bg-white p-2 rounded-xl">
          <QRCode
            value={`smartdl://verify/${user.licenseNumber}`}
            size={60}
            level="M"
          />
        </div>
      </div>
    </motion.div>
  );
};

export default DigitalLicense;