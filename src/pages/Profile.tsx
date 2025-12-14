import React from 'react';
import { motion } from 'framer-motion';
import LicenseCard from '../components/LicenseCard';
import { mockUsers, mockOffenses } from '../utils/mockData';
import { Calendar, MapPin, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

const Profile: React.FC = () => {
  const user = mockUsers[0];
  const userOffenses = mockOffenses.filter(offense => offense.userId === user.id);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'pending': return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'overdue': return <AlertTriangle className="h-4 w-4 text-red-500" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Driver Profile</h1>
        <p className="text-gray-600">Personal information and driving history</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* License Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2"
        >
          <LicenseCard user={user} showFull={true} />
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Total Offenses</span>
              <span className="font-semibold">{userOffenses.length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Points Lost</span>
              <span className="font-semibold text-red-600">-15</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Clean Months</span>
              <span className="font-semibold text-green-600">8</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Rank</span>
              <span className="font-semibold text-blue-600">#1,247</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Offense History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Offense History</h3>
        
        {userOffenses.length > 0 ? (
          <div className="space-y-4">
            {userOffenses.map((offense) => (
              <div key={offense.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      {getStatusIcon(offense.status)}
                      <h4 className="font-semibold text-gray-900">{offense.type}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        offense.status === 'paid' ? 'bg-green-100 text-green-800' :
                        offense.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {offense.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-3">{offense.description}</p>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-gray-500" />
                        <span className="text-gray-600">{offense.date}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4 text-gray-500" />
                        <span className="text-gray-600">{offense.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">Rs. {offense.fineAmount.toLocaleString()}</p>
                    <p className="text-sm text-red-600">-{offense.pointsDeducted} points</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <CheckCircle className="h-12 w-12 mx-auto mb-4 text-green-300" />
            <p>No offenses recorded</p>
            <p className="text-sm text-gray-400 mt-1">Keep up the good driving!</p>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Profile;