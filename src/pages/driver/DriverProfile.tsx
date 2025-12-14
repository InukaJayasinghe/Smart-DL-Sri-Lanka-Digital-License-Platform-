import React from 'react';
import { motion } from 'framer-motion';
import { AuthUser } from '../../App';
import { Calendar, MapPin, Award, TrendingUp, Shield, Star } from 'lucide-react';

interface DriverProfileProps {
  user: AuthUser;
  darkMode: boolean;
}

const DriverProfile: React.FC<DriverProfileProps> = ({ user, darkMode }) => {
  return (
    <div className="p-4 space-y-6">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`p-6 rounded-2xl ${
          darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
        } shadow-lg`}
      >
        <div className="flex items-center space-x-4 mb-6">
          <img
            src={user.profileImage}
            alt={user.name}
            className="w-20 h-20 rounded-full object-cover border-4 border-blue-500"
          />
          <div className="flex-1">
            <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {user.name}
            </h2>
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {user.licenseNumber}
            </p>
            <div className="flex items-center space-x-2 mt-2">
              <div className="px-3 py-1 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full">
                <span className="text-white text-sm font-medium">{user.badge}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 text-yellow-500" />
                <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Rank #{user.rank}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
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
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`p-4 rounded-2xl ${
            darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
          } shadow-lg`}
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {user.points}
              </p>
              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Points
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={`p-4 rounded-2xl ${
            darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
          } shadow-lg`}
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {user.safetyStreak}
              </p>
              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Safe Days
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={`p-4 rounded-2xl ${
            darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
          } shadow-lg`}
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg">
              <Award className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {user.monthlyScore}
              </p>
              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Score
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className={`p-4 rounded-2xl ${
            darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
          } shadow-lg`}
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg">
              <Star className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {user.achievements.length}
              </p>
              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Badges
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className={`p-6 rounded-2xl ${
          darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
        } shadow-lg`}
      >
        <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Achievements
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {user.achievements.map((achievement, index) => (
            <div
              key={index}
              className={`p-3 rounded-lg ${
                darkMode ? 'bg-gray-700' : 'bg-gray-50'
              } flex items-center space-x-2`}
            >
              <Award className="h-4 w-4 text-yellow-500" />
              <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                {achievement}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Personal Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className={`p-6 rounded-2xl ${
          darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
        } shadow-lg`}
      >
        <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Personal Information
        </h3>
        <div className="space-y-3">
          <div>
            <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>NIC</p>
            <p className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              {user.nic}
            </p>
          </div>
          <div>
            <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>Email</p>
            <p className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              {user.email}
            </p>
          </div>
          <div>
            <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>Phone</p>
            <p className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              {user.phone}
            </p>
          </div>
          <div>
            <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>Address</p>
            <p className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              {user.address}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default DriverProfile;