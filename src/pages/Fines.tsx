import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { mockOffenses } from '../utils/mockData';
import { CreditCard, Calendar, MapPin, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

const Fines: React.FC = () => {
  const [selectedOffense, setSelectedOffense] = useState<string | null>(null);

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
    // Simulate payment processing
    setTimeout(() => {
      alert('Payment successful! Points will be restored.');
      setSelectedOffense(null);
    }, 2000);
  };

  const totalFines = mockOffenses.reduce((sum, offense) => sum + offense.fineAmount, 0);
  const pendingFines = mockOffenses
    .filter(offense => offense.status === 'pending')
    .reduce((sum, offense) => sum + offense.fineAmount, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Fines & Payments</h1>
        <p className="text-gray-600">Manage your traffic fines and restore points</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Fines</p>
              <p className="text-2xl font-bold text-gray-900">Rs. {totalFines.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <CreditCard className="h-6 w-6 text-blue-600" />
            </div>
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
              <p className="text-sm font-medium text-gray-600">Pending Fines</p>
              <p className="text-2xl font-bold text-red-600">Rs. {pendingFines.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-red-100 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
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
              <p className="text-sm font-medium text-gray-600">Points at Risk</p>
              <p className="text-2xl font-bold text-yellow-600">8</p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Fines List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Fine Details</h3>
        
        <div className="space-y-4">
          {mockOffenses.map((offense) => (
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
                  {offense.evidence && (
                    <div className="mt-2 text-sm text-blue-600">
                      Evidence: {offense.evidence}
                    </div>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-gray-900">Rs. {offense.fineAmount.toLocaleString()}</p>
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
        </div>
      </motion.div>

      {/* Payment Methods */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Methods</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { name: 'Credit/Debit Card', description: 'Visa, Mastercard, American Express', icon: '💳' },
            { name: 'Digital Wallet', description: 'PayPal, Apple Pay, Google Pay', icon: '📱' },
            { name: 'Bank Transfer', description: 'Online banking, Direct transfer', icon: '🏦' }
          ].map((method, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
              <div className="text-2xl mb-2">{method.icon}</div>
              <h4 className="font-medium text-gray-900">{method.name}</h4>
              <p className="text-sm text-gray-600">{method.description}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Fines;