import React from 'react';
import { motion } from 'framer-motion';
import { AuthUser } from '../../App';
import { mockAccidentAlerts } from '../../utils/mockData';
import { MapPin, Clock, AlertTriangle, Navigation, Car } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface DriverAlertsProps {
  user: AuthUser;
  darkMode: boolean;
}

const DriverAlerts: React.FC<DriverAlertsProps> = ({ user, darkMode }) => {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'from-red-500 to-red-700';
      case 'major': return 'from-orange-500 to-red-500';
      case 'minor': return 'from-yellow-500 to-orange-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getTrafficImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'text-red-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="p-4 space-y-6">
      <div>
        <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Traffic Alerts
        </h2>
        <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Real-time accident and traffic updates
        </p>
      </div>

      {mockAccidentAlerts.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-6 rounded-2xl ${
            darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
          } text-center shadow-lg`}
        >
          <Navigation className={`h-12 w-12 mx-auto mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-400'}`} />
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            No accidents reported on your route
          </p>
        </motion.div>
      ) : (
        <div className="space-y-4">
          {mockAccidentAlerts.map((alert, index) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-2xl border ${
                darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
              } shadow-lg`}
            >
              <div className="flex items-start space-x-3">
                <div className={`p-2 rounded-full bg-gradient-to-r ${getSeverityColor(alert.severity)}`}>
                  <AlertTriangle className="h-4 w-4 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1)} Accident
                      </h3>
                      <div className="flex items-center space-x-2 mt-1">
                        <MapPin className={`h-3 w-3 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                        <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                          {alert.location}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {alert.distance.toFixed(1)} km
                      </span>
                      <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        away
                      </p>
                    </div>
                  </div>
                  
                  <p className={`text-sm mt-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {alert.description}
                  </p>
                  
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center space-x-2">
                      <Clock className={`h-3 w-3 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                      <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {formatDistanceToNow(new Date(alert.timestamp), { addSuffix: true })}
                      </span>
                    </div>
                    <span className={`text-xs font-medium ${getTrafficImpactColor(alert.trafficImpact)}`}>
                      {alert.trafficImpact.toUpperCase()} IMPACT
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Safety Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className={`p-6 rounded-2xl ${
          darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
        } shadow-lg`}
      >
        <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Safety Tips
        </h3>
        <div className="space-y-3">
          {[
            'Maintain safe following distance',
            'Use indicators when changing lanes',
            'Observe speed limits at all times',
            'Stay alert for emergency vehicles',
            'Check weather conditions before travel'
          ].map((tip, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                {tip}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default DriverAlerts;