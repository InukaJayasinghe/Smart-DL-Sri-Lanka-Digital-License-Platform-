import React from 'react';
import { User } from '../types';
import { Calendar, MapPin, Award, AlertCircle } from 'lucide-react';

interface LicenseCardProps {
  user: User;
  showFull?: boolean;
}

const LicenseCard: React.FC<LicenseCardProps> = ({ user, showFull = false }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'suspended': return 'bg-red-100 text-red-800';
      case 'expired': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPointsColor = (points: number) => {
    if (points >= 80) return 'text-green-600';
    if (points >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl p-6 shadow-lg border border-blue-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <img
            src={user.profileImage}
            alt={user.name}
            className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-md"
          />
          <div>
            <h3 className="text-xl font-bold text-gray-800">{user.name}</h3>
            <p className="text-sm text-gray-600">{user.licenseNumber}</p>
            <div className="flex items-center space-x-2 mt-1">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(user.licenseStatus)}`}>
                {user.licenseStatus.toUpperCase()}
              </span>
              <span className="text-xs text-gray-500">NIC: {user.nic}</span>
            </div>
          </div>
        </div>
        
        <div className="text-right">
          <div className="flex items-center space-x-1">
            <Award className={`h-4 w-4 ${getPointsColor(user.points)}`} />
            <span className={`text-2xl font-bold ${getPointsColor(user.points)}`}>{user.points}</span>
          </div>
          <p className="text-xs text-gray-500">Points</p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="flex items-center space-x-2">
          <Calendar className="h-4 w-4 text-gray-500" />
          <span className="text-gray-600">Expires: {user.licenseExpiry}</span>
        </div>
        <div className="flex items-center space-x-2">
          <MapPin className="h-4 w-4 text-gray-500" />
          <span className="text-gray-600">Categories: {user.category.join(', ')}</span>
        </div>
      </div>
      
      {showFull && (
        <>
          <div className="mt-4 pt-4 border-t border-blue-200">
            <h4 className="font-semibold text-gray-800 mb-2">Contact Information</h4>
            <div className="space-y-1 text-sm text-gray-600">
              <p>Email: {user.email}</p>
              <p>Phone: {user.phone}</p>
              <p>Address: {user.address}</p>
            </div>
          </div>
          
          {user.points < 50 && (
            <div className="mt-4 p-3 bg-red-50 rounded-lg border border-red-200">
              <div className="flex items-center space-x-2">
                <AlertCircle className="h-4 w-4 text-red-500" />
                <span className="text-sm font-medium text-red-800">Low Points Warning</span>
              </div>
              <p className="text-xs text-red-600 mt-1">
                License will be suspended if points fall below 20. Consider safe driving practices.
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default LicenseCard;