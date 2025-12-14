import React from 'react';
import { motion } from 'framer-motion';
import { Badge, Shield, Award, Calendar } from 'lucide-react';

const PoliceProfile: React.FC = () => {
  const officer = {
    name: 'Officer Silva',
    badgeNumber: 'OFF-001',
    rank: 'Senior Constable',
    station: 'Colombo Central Police Station',
    joinDate: '2015-01-01',
    profileImage: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    achievements: ['Traffic Expert', 'AI System Certified', 'Community Service'],
    stats: {
      licensesVerified: 1247,
      finesIssued: 342,
      casesResolved: 89,
      commendations: 12
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Officer Profile</h1>
        <p className="text-gray-600">Personal information and service record</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6"
        >
          <div className="flex items-center space-x-4 mb-6">
            <img
              src={officer.profileImage}
              alt={officer.name}
              className="w-20 h-20 rounded-full object-cover border-4 border-blue-500"
            />
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900">{officer.name}</h2>
              <p className="text-gray-600">{officer.badgeNumber}</p>
              <div className="flex items-center space-x-2 mt-2">
                <Badge className="h-4 w-4 text-blue-600" />
                <span className="text-blue-600 font-medium">{officer.rank}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <p className="text-sm text-gray-500">Station</p>
              <p className="font-medium text-gray-900">{officer.station}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Service Since</p>
              <p className="font-medium text-gray-900">{officer.joinDate}</p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Achievements</h3>
            <div className="grid grid-cols-2 gap-3">
              {officer.achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="p-3 bg-blue-50 rounded-lg flex items-center space-x-2"
                >
                  <Award className="h-4 w-4 text-blue-600" />
                  <span className="text-sm text-blue-800">{achievement}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Stats Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Service Statistics</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Licenses Verified</span>
              <span className="font-semibold text-blue-600">{officer.stats.licensesVerified}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Fines Issued</span>
              <span className="font-semibold text-orange-600">{officer.stats.finesIssued}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Cases Resolved</span>
              <span className="font-semibold text-green-600">{officer.stats.casesResolved}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Commendations</span>
              <span className="font-semibold text-purple-600">{officer.stats.commendations}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {[
            { action: 'Verified license', target: 'DL-2024-001234', time: '2 hours ago' },
            { action: 'Issued fine', target: 'Speed violation', time: '4 hours ago' },
            { action: 'Completed training', target: 'AI Detection Systems', time: '1 day ago' },
            { action: 'Verified license', target: 'DL-2023-005678', time: '2 days ago' }
          ].map((activity, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Shield className="h-4 w-4 text-blue-600" />
                <div>
                  <p className="font-medium text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-600">{activity.target}</p>
                </div>
              </div>
              <span className="text-sm text-gray-500">{activity.time}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default PoliceProfile;