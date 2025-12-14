import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, AlertTriangle, DollarSign, BarChart3, PieChart } from 'lucide-react';

const PoliceAnalytics: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Analytics & Insights</h1>
        <p className="text-gray-600">Comprehensive traffic and enforcement analytics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Violation Trend</p>
              <p className="text-2xl font-bold text-green-600">-12.5%</p>
              <p className="text-xs text-gray-500">vs last month</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-600" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Drivers</p>
              <p className="text-2xl font-bold text-blue-600">118,234</p>
              <p className="text-xs text-gray-500">+2.1% growth</p>
            </div>
            <Users className="h-8 w-8 text-blue-600" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">AI Detection Rate</p>
              <p className="text-2xl font-bold text-purple-600">94.7%</p>
              <p className="text-xs text-gray-500">accuracy</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-purple-600" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Collection Rate</p>
              <p className="text-2xl font-bold text-yellow-600">83.7%</p>
              <p className="text-xs text-gray-500">of total fines</p>
            </div>
            <DollarSign className="h-8 w-8 text-yellow-600" />
          </div>
        </motion.div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <div className="flex items-center space-x-2 mb-4">
            <BarChart3 className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Violation Types</h3>
          </div>
          <div className="space-y-4">
            {[
              { type: 'Speed Violations', count: 1247, percentage: 45 },
              { type: 'Lane Violations', count: 892, percentage: 32 },
              { type: 'Signal Violations', count: 456, percentage: 16 },
              { type: 'Parking Violations', count: 234, percentage: 8 }
            ].map((violation, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-700">{violation.type}</span>
                  <span className="font-medium">{violation.count}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${violation.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <div className="flex items-center space-x-2 mb-4">
            <PieChart className="h-5 w-5 text-green-600" />
            <h3 className="text-lg font-semibold text-gray-900">Regional Distribution</h3>
          </div>
          <div className="space-y-4">
            {[
              { region: 'Colombo', violations: 2847, color: 'bg-blue-500' },
              { region: 'Kandy', violations: 1923, color: 'bg-green-500' },
              { region: 'Gampaha', violations: 1456, color: 'bg-yellow-500' },
              { region: 'Kalutara', violations: 892, color: 'bg-purple-500' },
              { region: 'Others', violations: 1234, color: 'bg-gray-500' }
            ].map((region, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${region.color}`}></div>
                  <span className="text-gray-700">{region.region}</span>
                </div>
                <span className="font-medium">{region.violations}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Time-based Analytics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Peak Hours Analysis</h3>
        <div className="grid grid-cols-12 gap-2">
          {Array.from({ length: 24 }, (_, i) => {
            const hour = i;
            const violations = Math.floor(Math.random() * 100) + 20;
            const height = (violations / 120) * 100;
            
            return (
              <div key={i} className="flex flex-col items-center">
                <div 
                  className="bg-blue-500 rounded-t w-full transition-all duration-1000"
                  style={{ height: `${height}px` }}
                ></div>
                <span className="text-xs text-gray-500 mt-1">
                  {hour.toString().padStart(2, '0')}
                </span>
              </div>
            );
          })}
        </div>
        <p className="text-sm text-gray-600 mt-4">
          Peak violation hours: 8-10 AM and 5-7 PM (Rush hours)
        </p>
      </motion.div>
    </div>
  );
};

export default PoliceAnalytics;