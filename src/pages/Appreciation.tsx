import React from 'react';
import { motion } from 'framer-motion';
import { mockDriverScores } from '../utils/mockData';
import { Award, Trophy, Star, TrendingUp, Users, Calendar } from 'lucide-react';

const Appreciation: React.FC = () => {
  const topDrivers = mockDriverScores.slice(0, 10);

  const getBadgeColor = (badge: string) => {
    switch (badge.toLowerCase()) {
      case 'gold': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'silver': return 'bg-gray-100 text-gray-800 border-gray-300';
      case 'bronze': return 'bg-orange-100 text-orange-800 border-orange-300';
      default: return 'bg-blue-100 text-blue-800 border-blue-300';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Driver Recognition</h1>
        <p className="text-gray-600">Celebrating safe and responsible driving</p>
      </div>

      {/* Recognition Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl shadow-lg p-6 border border-yellow-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-yellow-800">Monthly Winners</p>
              <p className="text-2xl font-bold text-yellow-900">24</p>
            </div>
            <Trophy className="h-8 w-8 text-yellow-600" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-xl shadow-lg p-6 border border-blue-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-800">Top Scorers</p>
              <p className="text-2xl font-bold text-blue-900">1,247</p>
            </div>
            <Star className="h-8 w-8 text-blue-600" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl shadow-lg p-6 border border-green-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-800">Improvement Rate</p>
              <p className="text-2xl font-bold text-green-900">78%</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-600" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl shadow-lg p-6 border border-purple-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-800">Active Participants</p>
              <p className="text-2xl font-bold text-purple-900">98,547</p>
            </div>
            <Users className="h-8 w-8 text-purple-600" />
          </div>
        </motion.div>
      </div>

      {/* Top Drivers Leaderboard */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Top Drivers Leaderboard</h3>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Calendar className="h-4 w-4" />
            <span>January 2024</span>
          </div>
        </div>
        
        <div className="space-y-4">
          {topDrivers.map((driver, index) => (
            <div key={driver.userId} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  index === 0 ? 'bg-yellow-500 text-white' :
                  index === 1 ? 'bg-gray-400 text-white' :
                  index === 2 ? 'bg-orange-500 text-white' :
                  'bg-blue-500 text-white'
                }`}>
                  {index + 1}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Driver #{driver.userId}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getBadgeColor(driver.badge)}`}>
                      {driver.badge}
                    </span>
                    {driver.achievements.map((achievement, idx) => (
                      <span key={idx} className="text-xs text-gray-600">
                        {achievement}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-gray-900">{driver.score}</p>
                <div className="flex items-center space-x-1 mt-1">
                  <span className={`text-sm ${driver.improvement > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {driver.improvement > 0 ? '+' : ''}{driver.improvement}%
                  </span>
                  <TrendingUp className={`h-3 w-3 ${driver.improvement > 0 ? 'text-green-600' : 'text-red-600'}`} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Recognition Programs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Recognition Program</h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
              <Trophy className="h-8 w-8 text-yellow-600" />
              <div>
                <p className="font-medium text-gray-900">Driver of the Month</p>
                <p className="text-sm text-gray-600">Cash prize of Rs. 10,000</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
              <Award className="h-8 w-8 text-blue-600" />
              <div>
                <p className="font-medium text-gray-900">Safe Driver Award</p>
                <p className="text-sm text-gray-600">Certificate & bonus points</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
              <Star className="h-8 w-8 text-green-600" />
              <div>
                <p className="font-medium text-gray-900">Most Improved</p>
                <p className="text-sm text-gray-600">Recognition certificate</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Benefits & Rewards</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-gray-700">Insurance premium discounts</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-gray-700">Priority processing for renewals</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-gray-700">Public recognition certificates</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-gray-700">Bonus points for good behavior</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-gray-700">Special parking privileges</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Appreciation;