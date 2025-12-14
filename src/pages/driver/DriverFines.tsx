import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AuthUser } from '../../App';
import { mockOffenses } from '../../utils/mockData';
import { CreditCard, Calendar, MapPin, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

interface DriverFinesProps {
  user: AuthUser;
  darkMode: boolean;
}

const DriverFines: React.FC<DriverFinesProps> = ({ user, darkMode }) => {
  const [selectedOffense, setSelectedOffense] = useState<string | null>(null);
  const userOffenses = mockOffenses.filter(offense => offense.userId === user.id);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'pending': return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'overdue': return <AlertTriangle className="h-4 w-4 text-red-500" />;
      default: return null;
    }
  };

  const handlePayment = (offenseId: string) => {
    setSelectedOffense(offenseId);
    setTimeout(() => {
      alert('Payment successful! Points will be restored.');
      setSelectedOffense(null);
    }, 2000);
  };

  const totalFines = userOffenses.reduce((sum, offense) => sum + offense.fineAmount, 0);
  const pendingFines = userOffenses
    .filter(offense => offense.status === 'pending')
    .reduce((sum, offense) => sum + offense.fineAmount, 0);

  return (
    <div className="p-4 space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-2xl ${
            darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
          } shadow-lg`}
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg">
              <CreditCard className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Rs. {totalFines.toLocaleString()}
              </p>
              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Total Fines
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
            <div className="p-2 bg-gradient-to-r from-red-500 to-red-600 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Rs. {pendingFines.toLocaleString()}
              </p>
              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Pending
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Fines List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Fine Details
        </h3>
        
        {userOffenses.map((offense) => (
          <div 
            key={offense.id} 
            className={`p-4 rounded-2xl border ${
              darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            } shadow-lg`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  {getStatusIcon(offense.status)}
                  <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {offense.type}
                  </h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    offense.status === 'paid' ? 'bg-green-100 text-green-800' :
                    offense.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {offense.status.toUpperCase()}
                  </span>
                </div>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-3`}>
                  {offense.description}
                </p>
                <div className="grid grid-cols-1 gap-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <Calendar className={`h-4 w-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      {offense.date} at {offense.time}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className={`h-4 w-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      {offense.location}
                    </span>
                  </div>
                </div>
                {offense.evidence && (
                  <div className="mt-2 text-sm text-blue-600">
                    Evidence: {offense.evidence}
                  </div>
                )}
              </div>
              <div className="text-right ml-4">
                <p className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Rs. {offense.fineAmount.toLocaleString()}
                </p>
                <p className="text-sm text-red-600">-{offense.pointsDeducted} points</p>
                {offense.status === 'pending' && (
                  <button
                    onClick={() => handlePayment(offense.id)}
                    disabled={selectedOffense === offense.id}
                    className={`mt-2 px-4 py-2 rounded-lg text-sm font-medium ${
                      selectedOffense === offense.id
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-blue-500 text-white hover:bg-blue-600'
                    } transition-colors`}
                  >
                    {selectedOffense === offense.id ? 'Processing...' : 'Pay Now'}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Payment Methods */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className={`p-6 rounded-2xl ${
          darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
        } shadow-lg`}
      >
        <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Payment Methods
        </h3>
        <div className="grid grid-cols-1 gap-3">
          {[
            { name: 'Credit/Debit Card', description: 'Visa, Mastercard, American Express', icon: '💳' },
            { name: 'Digital Wallet', description: 'PayPal, Apple Pay, Google Pay', icon: '📱' },
            { name: 'Bank Transfer', description: 'Online banking, Direct transfer', icon: '🏦' }
          ].map((method, index) => (
            <div 
              key={index} 
              className={`p-4 border rounded-lg ${
                darkMode ? 'border-gray-600 hover:border-blue-400' : 'border-gray-200 hover:border-blue-300'
              } transition-colors`}
            >
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{method.icon}</div>
                <div>
                  <h4 className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {method.name}
                  </h4>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {method.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default DriverFines;