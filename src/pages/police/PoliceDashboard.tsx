import React from 'react';
import { motion } from 'framer-motion';
import StatsCard from '../../components/StatsCard';
import { mockDashboardStats } from '../../utils/mockData';
import { 
  Users, 
  Shield, 
  AlertTriangle, 
  DollarSign, 
  TrendingUp, 
  Camera, 
  MapPin,
  Activity
} from 'lucide-react';

const PoliceDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Police Dashboard</h1>
          <p className="text-gray-600">Real-time monitoring and analytics</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-600">Live</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Users"
          value={mockDashboardStats.totalUsers}
          icon={Users}
          color="bg-blue-500"
          trend={5.2}
        />
        <StatsCard
          title="Active Licenses"
          value={mockDashboardStats.activeLicenses}
          icon={Shield}
          color="bg-green-500"
          trend={2.1}
        />
        <StatsCard
          title="Suspended Licenses"
          value={mockDashboardStats.suspendedLicenses}
          icon={AlertTriangle}
          color="bg-red-500"
          trend={-1.5}
        />
        <StatsCard
          title="AI Detections"
          value={mockDashboardStats.aiDetections}
          icon={Camera}
          color="bg-purple-500"
          trend={12.3}
          subtitle="This month"
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Fines"
          value={`Rs. ${(mockDashboardStats.totalFines / 1000).toFixed(0)}K`}
          icon={DollarSign}
          color="bg-yellow-500"
          trend={3.7}
        />
        <StatsCard
          title="Collected Fines"
          value={`Rs. ${(mockDashboardStats.collectedFines / 1000).toFixed(0)}K`}
          icon={TrendingUp}
          color="bg-teal-500"
          trend={4.2}
        />
        <StatsCard
          title="Monthly Offenses"
          value={mockDashboardStats.monthlyOffenses}
          icon={AlertTriangle}
          color="bg-orange-500"
          trend={-2.8}
        />
        <StatsCard
          title="System Health"
          value="99.9%"
          icon={Activity}
          color="bg-green-600"
          subtitle="Uptime"
        />
      </div>

      {/* AI Detection Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Real-time AI Detections</h3>
          <div className="space-y-4">
            {[
              { type: 'Speed Violation', location: 'Kandy Road, Colombo', time: '2 mins ago', severity: 'high' },
              { type: 'Lane Violation', location: 'Galle Road, Colombo', time: '5 mins ago', severity: 'medium' },
              { type: 'Parking Violation', location: 'Peradeniya Road, Kandy', time: '8 mins ago', severity: 'low' },
              { type: 'Signal Violation', location: 'Negombo Road, Gampaha', time: '12 mins ago', severity: 'high' }
            ].map((detection, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${
                    detection.severity === 'high' ? 'bg-red-500' : 
                    detection.severity === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                  }`}></div>
                  <div>
                    <p className="font-medium text-gray-900">{detection.type}</p>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <MapPin className="h-3 w-3" />
                      <span>{detection.location}</span>
                    </div>
                  </div>
                </div>
                <span className="text-sm text-gray-500">{detection.time}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">System Status</h3>
          <div className="space-y-4">
            {[
              { name: 'AI Detection Engine', status: 'Online', uptime: '99.9%' },
              { name: 'Facial Recognition', status: 'Online', uptime: '99.7%' },
              { name: 'Payment Gateway', status: 'Online', uptime: '99.8%' },
              { name: 'Database', status: 'Online', uptime: '100%' }
            ].map((system, index) => (
              <div key={index} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">{system.name}</p>
                  <p className="text-xs text-gray-500">Uptime: {system.uptime}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-xs text-green-600">{system.status}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PoliceDashboard;