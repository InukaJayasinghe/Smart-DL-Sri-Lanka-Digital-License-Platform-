import React from 'react';
import { motion } from 'framer-motion';
import { AuthUser } from '../../App';
import DigitalLicense from '../../components/DigitalLicense';
import { CreditCard, AlertTriangle, Award, History, TrendingUp, MapPin } from 'lucide-react';

interface DriverDashboardProps {
  user: AuthUser;
  darkMode: boolean;
}

const DriverDashboard: React.FC<DriverDashboardProps> = ({ user, darkMode }) => {
  const quickActions = [
    { icon: CreditCard, label: 'Pay Fines', color: 'from-blue-500 to-blue-600', count: 2 },
    { icon: AlertTriangle, label: 'Violations', color: 'from-red-500 to-red-600', count: 3 },
    { icon: Award, label: 'Achievements', color: 'from-yellow-500 to-yellow-600', count: 5 },
    { icon: History, label: 'History', color: 'from-purple-500 to-purple-600' },
  ];

  const recentActivity = [
    { type: 'achievement', title: 'Safe Driver Badge Earned', time: '2 hours ago', icon: Award },
    { type: 'violation', title: 'Speed Violation Detected', time: '1 day ago', icon: AlertTriangle },
    { type: 'payment', title: 'Fine Payment Successful', time: '3 days ago', icon: CreditCard },
  ];

  return (
    <div className="p-4 space-y-6">
      {/* Digital License */}
      <DigitalLicense user={user} darkMode={darkMode} />
      
      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-2xl ${
            darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
          } shadow-lg`}
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {user.safetyStreak}
              </p>
              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Safety Days
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`p-4 rounded-2xl ${
            darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
          } shadow-lg`}
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg">
              <Award className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                #{user.rank}
              </p>
              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                National Rank
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {quickActions.map((action, index) => (
            <motion.button
              key={action.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-2xl bg-gradient-to-r ${action.color} text-white shadow-lg relative overflow-hidden`}
            >
              <div className="flex items-center space-x-3">
                <action.icon className="h-6 w-6" />
                <div className="text-left">
                  <p className="font-medium">{action.label}</p>
                  {action.count && (
                    <p className="text-sm opacity-90">{action.count} pending</p>
                  )}
                </div>
              </div>
              {action.count && (
                <div className="absolute top-2 right-2 bg-white/20 rounded-full w-6 h-6 flex items-center justify-center">
                  <span className="text-xs font-bold">{action.count}</span>
                </div>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Recent Activity
        </h3>
        <div className="space-y-3">
          {recentActivity.map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-2xl ${
                darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
              } shadow-lg`}
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-full ${
                  activity.type === 'achievement' ? 'bg-green-100' :
                  activity.type === 'violation' ? 'bg-red-100' : 'bg-blue-100'
                }`}>
                  <activity.icon className={`h-4 w-4 ${
                    activity.type === 'achievement' ? 'text-green-600' :
                    activity.type === 'violation' ? 'text-red-600' : 'text-blue-600'
                  }`} />
                </div>
                <div className="flex-1">
                  <p className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {activity.title}
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {activity.time}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DriverDashboard;